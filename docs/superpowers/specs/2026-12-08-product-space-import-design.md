# Product Space import → tappable product details — design

Date: 2026-12-08 · Status: draft for owner approval

## 1. Intent

The owner has a curated, multilingual product guide (the "Multilingual Product Recommendation"
Space, export v32, 58 products) as a Markdown export. They want that content **in the app's
database**, linked to the app's existing **main products**, so that staff at the counter can tap
a product's ⓘ button and show the customer its details in their language.

Success: for every one of the 58 export products, tapping ⓘ on the matching app product (search
results and product list) opens a card with the export's content in English, 简体中文, 繁體中文 and
日本語, offline too.

## 2. Decisions made with the owner

| Topic | Decision |
|---|---|
| Card content | **Expand the card** to the export's own sections and add 繁體中文 + 日本語. Nothing customer-facing from the export is dropped. |
| Go live | **Publish immediately**, except supplement text that hits the app's banned-claims list (`findBlockedClaims`) — those rows are imported as **drafts** and land in the existing admin review queue. |
| Unmatched products | **Create new products** (0 points) for export products with no app match. |
| Staff notes / ingredients | **Ingredients list ("Also in this product") only** is shown, to customers. Staff-only Japanese notes (`staffJa`) are **not** imported. |
| Approach | **A — extend the existing product-info system** (`product_customer_info`, card, offline cache, admin review), not a parallel table. |
| One main product, several export items | **Picker on the card**: when one app product carries several export items (e.g. #53 アルージェ → lip essence + skin-trouble liquid), ⓘ first shows a short list, then the chosen item's card. |
| Banned-claims check | **Skip caution sections** (limits, dose) — they hold safety warnings; check selling sections only; add 繁體 terms to the list. |
| Match table | `2026-12-08-product-space-match-table.md` as proposed, including the 6 "Needs a look" rows (owner confirmed). |

## 3. Goals / non-goals / anti-goals

Goals
- Import all 58 export products' customer text (4 languages) + "Also in this product" lists.
- Link each to the confirmed app product, creating the 8 new products the table lists.
- Card shows the new sections and 4 languages; picker for shared main products.
- Re-runnable import: running again updates in place, never duplicates.

Non-goals
- Product photos (the export references `assets/*.jpg` that are not in the export).
- Comparison cards, pre-purchase screening questions, phrase cards, recommendation helper data
  (sections 6–9 of the export). Possible later work.
- Staff-only Japanese notes.
- Prices / points: new products are created with 0 points; staff set points as usual.

Anti-goals (would be a failure even if it "works")
- Slowing down the sale-logging tap flow, or ⓘ interfering with tapping a product to log a sale.
- Effect-claim text on plain supplements going live without review.
- Overwriting text an admin edited by hand when the import is re-run.
- Breaking the existing Hermes draft → review → publish flow for the old 5-field cards.

## 4. Constraints found in the code

- `sugi.product_customer_info` has DB CHECK constraints on `language IN ('ja','en','zh-Hans')` and
  on `field_key` (7 old keys), and `UNIQUE (product_id, language, field_key)`. Table is **empty in
  production** today (0 rows), so changing it carries no data risk.
- Published rows must have `reviewed_by` and `reviewed_at` (CHECK).
- Japanese rows are treated as the *source*: cards exclude `language = 'ja'`, and approving a `ja`
  row marks the same field's translations `stale` (compared via `ja_source_hash`).
- A language only appears on a card when all `REQUIRED_FIELDS` are published in it.
- The offline cache (`lib/customer-info-cache.ts`, IndexedDB `sugi-customer-info` v1) syncs a
  bundle keyed by `content_version`; cards are keyed by product id.
- Only active, shared (`user_id IS NULL`) products can carry a card.
- Live DB is the Supabase project **saleApp**; all 330 active shared products have
  `product_type = 'other'` and `risk_class = NULL`.
- Next.js here is a newer version than usual (see AGENTS.md): read `node_modules/next/dist/docs/`
  before touching routes.

## 5. Approaches considered

- **A. Extend `product_customer_info` (chosen).** New languages, new field keys and an item
  dimension on the existing table; card, cache, API and review queue reused. More existing code
  touched, but one system, offline and review keep working, and "flag risky text" uses the
  existing queue unchanged.
- **B. New dedicated table** (one JSON row per product/language). Simpler import, but duplicates
  the card, cache and review queue; two systems for product info.
- **C. Static JSON in the repo.** Rejected: owner asked for the database, and admins couldn't edit.

## 6. Design

### 6.1 Data model (one migration)

`prisma/migrations/20261208_product_space_content/migration.sql`, plus `schema.prisma` and
`scripts/verify-prisma-schema.ts` / schema contract tests updated to match:

1. **Item dimension.** Add `item_key TEXT NOT NULL DEFAULT ''` to `product_customer_info`.
   `''` = the product's own (single) card — every existing code path keeps working.
   Replace the unique index with `UNIQUE (product_id, item_key, language, field_key)`.
   Check: `item_key ~ '^[a-z0-9-]{0,64}$'`. The import uses the export id (`arouge-lip`).
2. **Languages.** Widen the CHECK to `('ja','en','zh-Hans','zh-Hant')`.
3. **Field keys.** Widen the CHECK to the old 7 plus:
   `what` (What it does), `why` (Why it is good), `features` (Key features), `best_for`,
   `limits`, `dose`, `say` (Say to the customer), `supports` (Also in this product).
   `display_name` is reused for the export's `name`.
4. **Provenance.** No new column: imported rows use `generated_by = 'product-space-v32'`,
   `model_id = NULL`, `prompt_version = 'export-v32:<body hash>'` (see 6.8).
5. Grants unchanged (same table).

### 6.2 Domain rules (`domain/customer-info/customer-info.ts`)

- `CUSTOMER_LANGUAGES = ['en', 'zh-Hans', 'zh-Hant', 'ja']`; `CONTENT_LANGUAGES` gains `zh-Hant`.
  Toggle labels: EN / 简体 / 繁體 / 日本語.
- **Two card layouts**, decided per (product, item, language):
  - *Classic* (existing Hermes cards): unchanged required fields
    `display_name, unique_features, purpose, risks, ingredients`.
  - *Guide* (imported): required `display_name, what, limits`; optional
    `why, features, best_for, dose, supports, say`.
  A language is available when either layout's required set is fully published.
- Guide section order: what → why → features → best_for → limits → dose → supports → say.
  `features` and `supports` are stored as newline-separated lines and rendered as bullet lists.
  `say` is rendered as a quoted phrase block ("Say to the customer"), since staff read it aloud.
- **Japanese as a customer language.** `ja` stays the translation source for classic cards
  (staleness logic unchanged for classic fields). For guide fields every language is an
  independent, equally-authoritative text: guide rows get `ja_source_hash = NULL` and are
  **exempt from the stale cascade** (the import's 4 languages came pre-translated together).
  Cards include `ja` rows (remove the `language <> 'ja'` filter, keep it only for classic fields).
- Card type gains `item_key` and `item_label` (the item's `display_name` in that language).
- Copy (`CARD_COPY`) gains `zh-Hant` and `ja` entries and labels for the new sections in all 4.

### 6.3 Product type and badge

The import sets, **only where the product is still at defaults** (`product_type='other'`,
`risk_class IS NULL`):
- export `cat = medicine` → `product_type='medicine'`, `risk_class` from classification
  (第2類医薬品→`class2`, 指定第2類医薬品→`designated2`, 第3類医薬品→`class3`);
- `quasi = true` or classification 医薬部外品 → `risk_class='quasi_drug'`;
- `cat = supplement` → `product_type='supplement'`, `risk_class='food'`;
- everything else stays `other`.
This drives the existing badge and the supplement banned-claims rule.

### 6.4 Banned-claims rule (owner decision: skip cautions)

The export's supplement **Limitations** text contains safety warnings that use blocked words
("治療中の方は医師に相談", "does not cure disease") in 20 of 25 supplements. These are cautions,
not claims. Rule change, applied everywhere the blocklist is used (import, review screen
highlight, and the approve check in `reviewCustomerInfoRow`):
- The blocklist applies only to **selling fields**: `display_name, what, why, features,
  best_for, say, supports` and the classic `unique_features, purpose, ingredients`.
- **Caution fields are exempt**: `limits`, `dose`, classic `risks`.
- Add Traditional Chinese terms to `EFFECT_CLAIM_BLOCKLIST`: 治癒, 治療 (already shared with
  ja), 預防, 抗衰老 (shared), 增強免疫.
On import, for supplements with no published `claim` row, any selling-field row that hits the
list is written as `status='draft'` and reported; everything else is published. (A check of the
export found no hits in selling fields today, so in practice all 58 go live.)

### 6.5 Card UI (`components/CustomerInfoCard.tsx`)

```
┌──────────────────────────────┐
│ EN  简体  繁體  日本語      × │
│ アルージェ                    │
│ Choose a product:            │   ← only when the product has ≥2 items
│ ▸ Moist Lip Essence (8g)     │
│ ▸ Skin Trouble Care Liquid   │
└──────────────────────────────┘
          ↓ tap
┌──────────────────────────────┐
│ ‹ Back   EN 简体 繁體 日本語  × │
│ Arouge Moist Lip Essence     │
│ アルージェ モイスト リップ…   │
│ [Quasi-drug]                 │
│ What it does …               │
│ Why it is good …             │
│ Key features  • … • …        │
│ Best suited for …            │
│ Limitations …                │
│ How to use …                 │
│ Also in this product • …     │
│ Say to the customer “…”      │
│ disclaimer                   │
└──────────────────────────────┘
```
- One item → opens straight to the card (no picker), as today.
- Language choice persists as today (`saveCardLanguage`); stored values from older clients
  (`en`/`zh-Hans`) stay valid.
- CSS: add `zh-Hant` font stack (`Noto Sans TC`, `PingFang TC`) next to the existing `zh-Hans`
  rule; list styling for features/supports; quoted style for `say`.
- ⓘ button availability unchanged (product has ≥1 available card).

### 6.6 API, repository and offline cache

- `GET /api/products/[id]/customer-info?lang=` returns `{ items: Card[] }` for that language
  (one entry per item with a card in it). The client already tolerates non-200.
- Bundle: `cards` becomes `Partial<Record<CustomerLanguage, CustomerInfoCard[]>>` per product.
  Bump IndexedDB `DB_VERSION` to 2 and clear the `cards` store in `upgrade` so old-shape caches
  are dropped and fully re-synced.
- Repository queries carry `item_key` through; `ROW_COLUMNS` gains it; stale cascade scoped to
  the same `item_key` and classic fields only.
- Review edits (`edit`/`approve` with a body) keep `generated_by` but the body no longer
  matches the recorded hash, which is how the import detects them.
- Hermes ingest is unchanged (always `item_key = ''`, classic fields, `ja/en/zh-Hans`); the
  ingest validator explicitly rejects guide field keys and `zh-Hant` so Hermes can't write them.

### 6.7 Admin review screen (`AdminCustomerInfoClient.tsx`)

- Group rows by `item_key` under each product (heading = item's Japanese display name).
- Language columns include 繁體中文; guide field labels in Japanese
  (`what` 何の商品か, `why` おすすめ理由, `features` 特徴, `best_for` こんな方に, `limits` 注意,
  `dose` 用法, `supports` その他の成分, `say` 接客フレーズ).
- Existing approve / edit / reject actions work per row as today.

### 6.8 Import pipeline

Two committed data files and one script:

1. `scripts/product-space/parse-export.ts` — parses the Markdown export into
   `data/product-space/products.json` (58 records: id, nameJa, brand, cat, classification,
   quasi, size, maker, `t.{en,sc,tc,ja}.{name,what,why,features[],best,limits,say,dose}`,
   `supports.{en,sc,tc,ja}[]`). Run once by a developer; the JSON is committed so the import
   doesn't depend on the Markdown file. Export language codes map `sc→zh-Hans`, `tc→zh-Hant`.
2. `data/product-space/matches.json` — `{ exportId: { productId } | { create: { productName,
   category, nicknames[] } } }` from the confirmed match table. Shared products (#53, #247)
   simply appear twice.
3. `scripts/product-space/import.ts` (`npm run import:product-space -- [--dry-run] --reviewer <username>`):
   - Validates every match: product exists, active, shared. Fails before writing anything if not.
   - Creates missing products (name = export Japanese name, `point_value 0`,
     category ヘルスケア for medicine/supplement/oralcare else 化粧品, nicknames = English name +
     export id), via the same path as existing seed scripts (`ON CONFLICT (product_name) DO
     NOTHING`, then look up).
   - Sets product type / risk class per 6.3.
   - `item_key`: **always the export id** (e.g. `guard-kowa`), never `''`. `''` stays reserved
     for Hermes classic cards, so Hermes drafts and their stale cascade can never touch imported
     rows (builder-check finding). The picker is shown only when a product has ≥2 items with an
     available card in the chosen language; with one item, ⓘ opens straight to it.
   - Upserts one row per (product, item, language, field) inside **one transaction**.
     Empty export fields are skipped. Body is trimmed; >4000 chars fails loudly.
   - **Re-run safety:** the import records what it wrote in `prompt_version` as
     `export-v32:<first 16 hex of sha256(body)>`. On re-run a row is overwritten only if
     `generated_by = 'product-space-v32'` **and** `sha256(current body)` still matches that
     recorded hash — i.e. nobody edited it since. Rows an admin edited, or rows not created by
     the import, are left alone and reported. Unchanged bodies are skipped (no version bump).
   - Published rows: `reviewed_by` = the `--reviewer` admin user's id, `reviewed_at = now()`.
   - `--dry-run` prints the plan (products to create, rows to insert/update/skip, rows drafted by
     the claims rule) and rolls back.
   - Logs one `sugi_activity_logs` entry summarising the run.
- Running it against production: the owner (or Claude with the owner's go-ahead, through the
  Supabase connection) applies the migration first, then runs the import with `--dry-run`, then
  for real.

### 6.9 Tests

- Domain: guide-layout availability, 4 languages, item grouping, claims rule on guide fields,
  Hermes validator rejects guide keys / `zh-Hant`.
- Parser: snapshot of record count (58), per-language field presence, `supports` counts, the
  two "Also in this product" edge formats.
- Import (integration test DB, existing docker-compose pattern): create path, re-run idempotent,
  admin-edited row preserved, shared product gets 2 items, banned-claim row lands as draft.
- UI source tests in the existing style (`customer-info-ui-source.test.ts`): picker present,
  zh-Hant/ja toggles, section labels.
- Existing customer-info tests updated for the new shapes; whole suite must stay green.

## 7. Left to the builder

- Exact Markdown parsing details (headings are regular: `### 5.N <ja> — \`id\``, `#####` per
  language, `**Label:**` lines and `- ` bullet lists).
- Exact Japanese UI labels beyond those listed, CSS details.
- Whether the parser is TypeScript or reuses an existing script style (TypeScript preferred,
  run with `tsx` like other scripts).
