# Product Space Import Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Import the 58-product Product Space export into `product_customer_info`, linked to the app's main products, and show it on the ⓘ card in EN / 简体 / 繁體 / 日本語 with a picker when one product carries several items.

**Architecture:** Extend the existing customer-info system: one migration adds `item_key`, `zh-Hant` and eight "guide" field keys; pure domain rules decide classic (Hermes) vs guide cards per item; repository/API/offline cache carry arrays of item cards; a parser turns the Markdown export into committed JSON and an import script upserts rows in one transaction.

**Tech Stack:** Next.js 16 (read `node_modules/next/dist/docs/` before touching routes — AGENTS.md), React 19, PostgreSQL via `pg` (`lib/db.ts`), Prisma schema/migrations (SQL), `idb`, Vitest, `tsx` scripts.

**Spec:** `docs/superpowers/specs/2026-12-08-product-space-import-design.md` (+ `2026-12-08-product-space-match-table.md`)

## Global Constraints

- Languages: `CUSTOMER_LANGUAGES = ['en', 'zh-Hans', 'zh-Hant', 'ja']`; export codes map `en→en`, `sc→zh-Hans`, `tc→zh-Hant`, `ja→ja`.
- Guide field keys, in display order: `what, why, features, best_for, limits, dose, supports, say`; guide required: `display_name, what, limits`.
- Caution fields exempt from the claims blocklist: `limits, dose, risks`. Add to `EFFECT_CLAIM_BLOCKLIST`: `治癒`, `預防`, `增強免疫`.
- Imported rows: `item_key = <export id>` always; `generated_by = 'product-space-v32'`; `prompt_version = 'export-v32:' + sha256(body).slice(0,16)`; `ja_source_hash = NULL`; `source_ids = '{}'`.
- Hermes stays on `item_key = ''`, languages `ja/en/zh-Hans`, classic fields only.
- New products: `point_value 0`, category `ヘルスケア` for cat medicine/supplement/oralcare else `化粧品`, nicknames `[englishName, exportId]`.
- Body max 4000 chars (existing CHECK); never truncate — fail.
- Imported product type/risk only where `product_type = 'other' AND risk_class IS NULL` (mapping in spec 6.3).
- IndexedDB `sugi-customer-info` → `DB_VERSION = 2`, upgrade drops & recreates `cards`.
- Every commit ends with the session attribution trailer lines.

## Review Focus

1. **A device with the old v1 offline cache** opens a card after the update → must not crash on the old `cards: Record<lang, Card>` shape; upgrade clears it (Task 4 test).
2. **A saved language preference `'zh-Hans'` or a new `'ja'`/`'zh-Hant'`** → `readCardLanguage` returns it; unknown values fall back to `'en'` (Task 4 test).
3. **Re-running the import after an admin edited one row** → that row is untouched and reported as `kept_edited`; all other rows `unchanged` and `content_version` not bumped (Task 7 test).
4. **A product with both a Hermes classic card (`item_key=''`) and a guide item** → both appear as items; approving a Hermes ja row never marks guide rows stale (Task 3 test).
5. **A shared product (#53-style) where only one of two items is complete in a language** → picker skipped, that one card opens directly (Task 2 domain test + Task 4 source test).

---

### Task 1: Migration — item_key, zh-Hant, guide field keys

**Files:**
- Create: `prisma/migrations/20261208_product_space_content/migration.sql`
- Modify: `prisma/schema.prisma` (model `ProductCustomerInfo`), `scripts/verify-prisma-schema.ts:62,92-93,151`
- Test: `tests/prisma-migration-contract.test.ts` (or the existing migration source test pattern), `tests/prisma-schema-verifier.test.ts`

**Interfaces:**
- Produces: column `item_key TEXT NOT NULL DEFAULT ''` (CHECK `item_key ~ '^[a-z0-9-]{0,64}$'`, constraint `product_customer_info_item_key_check`); unique index `product_customer_info_product_item_language_field_key` on `(product_id, item_key, language, field_key)` replacing `product_customer_info_product_language_field_key`; language CHECK `product_customer_info_language_check` incl. `'zh-Hant'`; field_key CHECK `product_customer_info_field_key_check` incl. the 8 guide keys. Prisma: `itemKey String @default("") @map("item_key")`, `@@unique([productId, itemKey, language, fieldKey], map: "product_customer_info_product_item_language_field_key")`.

- [ ] **Step 1: Write failing source test** `it('adds item_key, zh-Hant and guide field keys')` reading the new migration: expects `ADD COLUMN "item_key" TEXT NOT NULL DEFAULT ''`, `'zh-Hant'`, each of the 8 guide keys, `DROP INDEX` of the old unique index, `CREATE UNIQUE INDEX "product_customer_info_product_item_language_field_key"`, and `BEGIN;`/`COMMIT;`.
- [ ] **Step 2: Run** `npx vitest run tests/prisma-migration-contract.test.ts` → FAIL (file missing).
- [ ] **Step 3: Write the migration** (`BEGIN; … COMMIT;`, schema-qualified `"sugi".` names like 20261004). Drop and re-add the two CHECK constraints by name (Postgres auto-named them `product_customer_info_language_check` / `_field_key_check`; use `DROP CONSTRAINT IF EXISTS`). Update `schema.prisma` and the verifier's expected index name, CHECK `definitionIncludes` (add `'zh-hant'`, `'best_for'`) and new `item_key` column entry.
- [ ] **Step 4: Apply to a local scratch DB and run tests.** Start Postgres 16 locally (`/usr/lib/postgresql/16/bin/initdb` + `pg_ctl` in the scratchpad), create schema `sugi`, apply every `prisma/migrations/*/migration.sql` in order with `psql -v ON_ERROR_STOP=1`. Expected: all apply cleanly. Then `npx vitest run tests/prisma-*.test.ts` → PASS.
- [ ] **Step 5: Commit** `feat(db): item_key, zh-Hant and guide fields for product info`.

### Task 2: Domain rules — languages, guide layout, item cards, claims scope

**Files:**
- Modify: `domain/customer-info/customer-info.ts`
- Test: `tests/customer-info-domain.test.ts`

**Interfaces:**
- Produces (all exported from `domain/customer-info/customer-info.ts`):
  - `CUSTOMER_LANGUAGES = ['en','zh-Hans','zh-Hant','ja']`, `CONTENT_LANGUAGES = ['ja','en','zh-Hans','zh-Hant']`, `HERMES_LANGUAGES = ['ja','en','zh-Hans']`
  - `REQUIRED_FIELDS` (unchanged classic), `OPTIONAL_FIELDS` (unchanged), `HERMES_FIELD_KEYS = [...REQUIRED_FIELDS, ...OPTIONAL_FIELDS]`, `GUIDE_FIELDS = ['what','why','features','best_for','limits','dose','supports','say']`, `GUIDE_REQUIRED_FIELDS = ['display_name','what','limits']`, `FIELD_KEYS = [...HERMES_FIELD_KEYS, ...GUIDE_FIELDS]`, `LIST_FIELDS = ['features','supports']`, `CAUTION_FIELDS = ['limits','dose','risks']`
  - `isClaimCheckedField(field: FieldKey): boolean` — false for `CAUTION_FIELDS` and `'claim'`
  - `CustomerInfoRow` gains `item_key: string`; `CustomerInfoCard` gains `item_key: string; layout: 'classic' | 'guide'`
  - `buildCards(source: ProductCardSource): Partial<Record<CustomerLanguage, CustomerInfoCard[]>>` — rows grouped by `item_key`; per item+language: `guide` if all `GUIDE_REQUIRED_FIELDS` published, else `classic` if all `REQUIRED_FIELDS` published **and language ≠ 'ja'**; items sorted `''` first then by `item_key`; fields filtered to that layout's keys (+ existing kampo/claim rules for classic); languages with zero items omitted.
  - `availableLanguages(rows): CustomerLanguage[]` — languages with ≥1 card.
  - `GUIDE_SECTION_ORDER = GUIDE_FIELDS`; `CARD_COPY` has all 4 languages, each with `toggle` (`EN`, `简体`, `繁體`, `日本語`), `close`, `back`, `choose`, `sections` for classic **and** guide keys, `productType`, `riskClass`, `supplementNote`, `disclaimer`. English guide labels: What it does / Why it is good / Key features / Best suited for / Limitations / How to use / Also in this product / Say to the customer.
  - `validateIngestPayload` rejects `zh-Hant` (`'invalid language'`) and guide keys (`'invalid field_key'`).

- [ ] **Step 1: Write failing tests:**
  - `guide card needs display_name, what and limits` — rows for item `guard-kowa` in `ja` with those three published → `buildCards(...).ja[0]` has `layout: 'guide'`, `item_key: 'guard-kowa'`; drop `limits` → `ja` absent.
  - `classic cards never show in Japanese` — 5 classic fields published in `ja` and `en`, `item_key ''` → `en` has one classic card, `ja` undefined.
  - `two items on one product are both returned, '' first` — classic `''` + guide `arouge-lip` in `en` → `en.map(c => c.item_key)` equals `['', 'arouge-lip']`.
  - `item complete in one language only` (Review Focus 5) — `arouge-lip` complete in `en`, `arouge-liquid` complete only in `ja` → `en` has 1 item, `ja` has 1 item.
  - `caution fields are not claim-checked` — `isClaimCheckedField('limits') === false`, `('dose') === false`, `('what') === true`; `findBlockedClaims('可治癒疾病')` contains `'治癒'`.
  - `Hermes ingest refuses guide fields and zh-Hant` — payload row `{language:'zh-Hant',…}` → `{ok:false,error:'invalid language'}`; `{field_key:'what',…}` → `'invalid field_key'`.
  - `every language has copy for every field` — for each of `CUSTOMER_LANGUAGES` and each of `[...CARD_SECTION_ORDER, ...GUIDE_SECTION_ORDER]`, `CARD_COPY[lang].sections[key]` is a non-empty string.
  - Update existing tests that index `buildCards(...)[lang]` as a single card to `[0]`.
- [ ] **Step 2: Run** `npx vitest run tests/customer-info-domain.test.ts` → FAIL.
- [ ] **Step 3: Implement** the interfaces above. Keep `badgeText` working for all 4 languages.
- [ ] **Step 4: Run** the same command → PASS; `npx tsc --noEmit` shows errors only in files Tasks 3–5 change (note them).
- [ ] **Step 5: Commit** `feat(customer-info): guide layout, four languages, item cards`.

### Task 3: Repository, API route and bundle carry items

**Files:**
- Modify: `repositories/customer-info-repository.ts`, `app/api/products/[id]/customer-info/route.ts`, `app/api/customer-info/bundle/route.ts` (types only if needed)
- Test: `tests/customer-info-api.test.ts`, `tests/customer-info-repository.integration.test.ts`

**Interfaces:**
- Consumes: Task 2 exports.
- Produces:
  - `getCustomerInfoCards(productId: number, language: CustomerLanguage): Promise<{status:'not_found'} | {status:'unavailable'; available_languages: CustomerLanguage[]} | {status:'ok'; items: CustomerInfoCard[]}>` (replaces `getCustomerInfoCard`)
  - `CustomerInfoBundle.products[].cards: Partial<Record<CustomerLanguage, CustomerInfoCard[]>>`
  - `ROW_COLUMNS` includes `item_key`; `listReviewQueue` rows include `item_key`
  - `GET /api/products/:id/customer-info?lang=` → 200 `{ items: CustomerInfoCard[] }` (204 / 404 / 400 unchanged; `lang` validated with `isCustomerLanguage`)

Rules:
- `loadCardSources` no longer filters `language <> 'ja'` (domain excludes classic ja); same for the bundle's "published products" query.
- `markTranslationsStale` adds `AND item_key = ''` and is only called for rows with `item_key = ''`.
- `reviewCustomerInfoRow` approve: the `ja_not_published` / `ja_source_changed` checks apply only when `item_key = ''`; the blocklist runs only when `isClaimCheckedField(field_key)`; the claim-row lookup is per product + language (any item).
- `ingestCustomerInfo` writes `item_key = ''` and its `ON CONFLICT` targets `(product_id, item_key, language, field_key)`.

- [ ] **Step 1: Write failing tests:**
  - API (mocked repo, existing style): `returns { items } for a language` — mock `getCustomerInfoCards` → `{status:'ok', items:[cardA, cardB]}`; response JSON `.items.length === 2`. `accepts lang=zh-Hant and lang=ja` → 200.
  - Integration (runs when `CUSTOMER_INFO_TEST_DATABASE_URL` set): `guide rows on another item survive a Hermes ja approve` (Review Focus 4) — insert published guide rows `item_key 'x'` for en/ja, ingest+approve a classic ja `display_name` on `''` → guide rows still `published`; `getCustomerInfoCards(id,'en')` returns both items once classic en is complete.
  - Integration: `limits with 治療 approves on a supplement` — product_type `supplement`, draft guide `limits` row `治療中の方は医師に相談` → approve ok; draft `what` row `病気が治る` → `blocked_claims`.
  - Update existing integration/API tests for the `items` shape and `item_key`.
- [ ] **Step 2: Run** `npx vitest run tests/customer-info-api.test.ts` → FAIL; with the local DB from Task 1: `CUSTOMER_INFO_TEST_DATABASE_URL=postgresql://…/sugi_test npx vitest run tests/customer-info-repository.integration.test.ts` → FAIL.
- [ ] **Step 3: Implement** per rules above.
- [ ] **Step 4: Run** both commands → PASS.
- [ ] **Step 5: Commit** `feat(customer-info): item-aware repository, API and bundle`.

### Task 4: Card UI, picker and offline cache

**Files:**
- Modify: `components/CustomerInfoCard.tsx`, `lib/customer-info-cache.ts`, `app/globals.css` (near line 3704)
- Test: `tests/customer-info-ui-source.test.ts`, new `tests/customer-info-cache.test.ts`

**Interfaces:**
- Consumes: Task 2 copy/order constants; Task 3 `{ items }` response and bundle shape.
- Produces: `CachedProductCards = { product_id: number; cards: Partial<Record<CustomerLanguage, CustomerInfoCard[]>> }`; `readCardLanguage(): CustomerLanguage` returning any stored value that `isCustomerLanguage` accepts, else `'en'`.

Behaviour: languages offered = those with ≥1 item. If the active language has ≥2 items and none is selected → picker list (`copy.choose`, one button per item labelled `fields.display_name`), with a `‹ {copy.back}` button on the card returning to the list; 1 item → card directly. Selected `item_key` is kept when switching language if that item exists there, else back to picker/sole item. Guide card renders `GUIDE_SECTION_ORDER`; `LIST_FIELDS` split on `\n` into `<ul>`; `say` in a `<blockquote className="customer-info-say">`. Classic card unchanged. Existing stopPropagation/cache-first behaviour kept.

- [ ] **Step 1: Write failing tests:**
  - Source test `shows a picker when a product has several items`: card source contains `copy.choose`, `copy.back`, `GUIDE_SECTION_ORDER`, `LIST_FIELDS`, `customer-info-say`; still passes existing assertions.
  - Source test `globals.css styles Traditional Chinese`: contains `[lang="zh-Hant"]` with `Noto Sans TC`.
  - `tests/customer-info-cache.test.ts` (mock `window.localStorage`): stored `'zh-Hant'` → `readCardLanguage() === 'zh-Hant'`; `'ja'` → `'ja'`; `'fr'` → `'en'` (Review Focus 2).
  - Source test (Review Focus 1): cache contains `DB_VERSION = 2` and the upgrade deletes the old `cards` store when `oldVersion < 2` (`deleteObjectStore('cards')`).
- [ ] **Step 2: Run** `npx vitest run tests/customer-info-ui-source.test.ts tests/customer-info-cache.test.ts` → FAIL.
- [ ] **Step 3: Implement** card, cache (`upgrade(database, oldVersion)` creates stores fresh; drops `cards` if `oldVersion >= 1`), CSS (zh-Hant font stack `"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif`; list + blockquote + picker button styles reusing existing card tokens).
- [ ] **Step 4: Run** the tests → PASS; `npx tsc --noEmit` clean for these files.
- [ ] **Step 5: Commit** `feat(customer-info): four-language card with item picker`.

### Task 5: Admin review screen groups by item

**Files:**
- Modify: `components/AdminCustomerInfoClient.tsx`
- Test: `tests/customer-info-ui-source.test.ts`

**Interfaces:**
- Consumes: `listReviewQueue` rows with `item_key`; `CONTENT_LANGUAGES`, `FIELD_KEYS`, `isClaimCheckedField`.

Behaviour: rows grouped by `item_key` within a product (heading = item's `ja` `display_name`, else `item_key`, else nothing for `''`); `byKey` keyed `${item_key}:${language}:${field_key}`; `LANGUAGE_LABELS` adds `'zh-Hant': '繁體中文'`; field labels add `what 何の商品か, why おすすめ理由, features 特徴, best_for こんな方に, limits 注意, dose 用法, supports その他の成分, say 接客フレーズ`; blocked-word highlight only when `isClaimCheckedField(row.field_key)`.

- [ ] **Step 1: Failing source test** `admin review groups by item and labels guide fields`: source contains `'zh-Hant': '繁體中文'`, `接客フレーズ`, `isClaimCheckedField(` and a template key containing `item_key`.
- [ ] **Step 2: Run** `npx vitest run tests/customer-info-ui-source.test.ts` → FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** → PASS; full `npm test` → all green; `npx tsc --noEmit` clean.
- [ ] **Step 5: Commit** `feat(admin): review guide items in four languages`.

### Task 6: Parse the export into committed JSON

**Files:**
- Create: `domain/customer-info/product-space.ts`, `scripts/product-space/parse-export.ts`, `data/product-space/products.json` (generated, committed)
- Test: `tests/product-space-parse.test.ts`

**Interfaces:**
- Produces in `domain/customer-info/product-space.ts`:
  - `type ProductSpaceLang = 'en' | 'zh-Hans' | 'zh-Hant' | 'ja'`
  - `type ProductSpaceRecord = { id: string; nameJa: string; nameEn: string; brand: string; cat: string; classification: string | null; quasi: boolean; text: Record<ProductSpaceLang, { name: string; what: string; why: string; features: string[]; best: string; limits: string; say: string; dose: string }>; supports: Record<ProductSpaceLang, string[]> }`
  - `parseProductSpaceExport(markdown: string): ProductSpaceRecord[]` — reads section `## 5.` only: products split on `### 5.N <ja> — \`id\``; header bullets (`**Japanese name:**`, `**English name:**`, `**Brand key:**`, `**Category:**`, `**OTC classification:**`, quasi flag if present); `#### Also in this product` sub-blocks `**English:** / **Simplified Chinese (简体中文):** / **Traditional Chinese (繁體中文):** / **Japanese (日本語):**` → bullet lists; `##### … (\`en|sc|tc|ja\`)` blocks with labels `Name`, `What it does`, `Why it is good`, `Key features` (bullets), `Best suited for`, `Limitations`, `Say to the customer`, ``Dose / how to use (`dose`)``. Staff-only block ignored. Throws on a product missing any language block.
- `scripts/product-space/parse-export.ts <export.md>` writes `data/product-space/products.json` (2-space JSON, stable order as in export).

- [ ] **Step 1: Failing tests** using the real export copied to `tests/fixtures/product-space-export.md`:
  - `parses all 58 products` — length 58, first id `guard-kowa`, last `elixir-retinol-l`.
  - `every product has the required guide text in all four languages` — for each record and language: `name`, `what`, `limits` non-empty.
  - `guard-kowa details` — `classification === '第3類医薬品'`, `text.en.features.length === 12`, `supports.ja.length === 10`, `text.ja.say` non-empty, `text['zh-Hant'].name === 'The Guard Kowa 整腸片 α³+'`.
  - `no staff-only text leaks` — no record's `text.ja.what` equals the staff `What it is:` line (`腸の調子を整える第3類医薬品です…` for guard-kowa).
- [ ] **Step 2: Run** `npx vitest run tests/product-space-parse.test.ts` → FAIL.
- [ ] **Step 3: Implement** parser + CLI; run `npx tsx scripts/product-space/parse-export.ts tests/fixtures/product-space-export.md`.
- [ ] **Step 4: Run** tests → PASS; `products.json` has 58 entries.
- [ ] **Step 5: Commit** `feat(import): parse Product Space export to JSON`.

### Task 7: Match file and import script

**Files:**
- Create: `data/product-space/matches.json`, `repositories/product-space-import-repository.ts`, `scripts/product-space/import.ts`; add `"import:product-space": "tsx scripts/product-space/import.ts"` to `package.json`
- Modify: `domain/customer-info/product-space.ts`
- Test: `tests/product-space-import.test.ts` (pure), `tests/product-space-import.integration.test.ts` (DB, skipIf no `CUSTOMER_INFO_TEST_DATABASE_URL`)

**Interfaces:**
- Consumes: Task 6 `ProductSpaceRecord`; Task 2 `isClaimCheckedField`, `findBlockedClaims`, `requiresClaimBlocklist`.
- Produces:
  - `matches.json`: `Record<exportId, { productId: number } | { create: true }>` — 50 `productId` entries and 8 `create` per the match table (6 new + `nu-lutein`, `medplus-active`); `arouge-lip`/`arouge-liquid` → 53, `prieclat-wrinkle`/`prieclat-serum` → 247.
  - `type ImportRow = { language: ProductSpaceLang; field_key: FieldKey; body: string }`; `buildImportRows(record): ImportRow[]` — `display_name←name, what, why, features←join('\n'), best_for←best, limits, dose, say, supports←join('\n')`; empty bodies skipped.
  - `classificationFor(record): { product_type: ProductType; risk_class: RiskClass | null }` (spec 6.3; `指定第2類医薬品→designated2`, `第2類医薬品→class2`, `第3類医薬品→class3`, `医薬部外品`/quasi → `quasi_drug`; supplement → `supplement`/`food`; else `other`/null).
  - `importStamp(body: string): string` → `'export-v32:' + sha256hex(body).slice(0,16)`
  - `runProductSpaceImport(input: { records: ProductSpaceRecord[]; matches: Record<string, {productId:number}|{create:true}>; reviewerUsername: string; dryRun: boolean }): Promise<ImportReport>` where `ImportReport = { created: Array<{exportId:string; productId:number; name:string}>; classified: number[]; rows: { inserted: number; updated: number; unchanged: number; kept_edited: Array<{productId:number; item:string; language:string; field:string}>; drafted: Array<{productId:number; item:string; language:string; field:string; words:string[]}> } }`

Algorithm (one transaction; `ROLLBACK` when `dryRun`):
1. Reviewer must be an active admin → else throw `reviewer not found or not admin`.
2. Every `productId` must be active and shared → else throw listing offenders (before any write).
3. `create` entries: `INSERT … ON CONFLICT (product_name) DO NOTHING`, then select id; name = `nameJa`; refuse if the existing same-name product is private/inactive.
4. Classify products still at defaults (`UPDATE … WHERE product_type='other' AND risk_class IS NULL`).
5. For each record × `buildImportRows`: status `draft` if product is supplement, no published `claim` row, `isClaimCheckedField(field)` and `findBlockedClaims(body)` non-empty; else `published` with `reviewed_by = reviewer`, `reviewed_at = now()`. Look up existing row by `(product_id, item_key=exportId, language, field_key)`:
   - none → insert (`inserted`);
   - existing, `generated_by='product-space-v32'` and `prompt_version = importStamp(existing.body)` → if `existing.body === body` and status unchanged → `unchanged` (no write); else update body/status/stamp/`content_version = nextval(...)` (`updated`);
   - otherwise → `kept_edited`.
6. One `sugi_activity_logs` row (`action 'product_space_import'`, `actor_user_id` = reviewer, `details` = counts) unless `dryRun`.
- CLI `scripts/product-space/import.ts [--dry-run] --reviewer <username>`: loads both JSON files, prints the report as readable text (created, classified count, row counts, drafted, kept_edited), exits 1 on error. Uses `DATABASE_URL` like other scripts.

- [ ] **Step 1: Failing tests:**
  - Pure: `buildImportRows(guardKowa)` has 4×9 = 36 rows; `features` body has 12 lines; `classificationFor` → `{product_type:'medicine', risk_class:'class3'}` for guard-kowa, `{supplement, food}` for `vc60000`; `matches.json` has 58 keys, 8 `create`, and every key exists in `products.json`.
  - Integration `imports, creates, classifies`: seed products `アルージェ` (#53-like, shared), `ザ・ガードコーワ 整腸錠 α3+`, admin `reviewer`; matches for `guard-kowa`, `arouge-lip`, `arouge-liquid` → seeded ids, `kakkisei` → create → report `created.length === 1`, guard-kowa now `medicine/class3`, `getCustomerInfoCards(arougeId,'en')` returns 2 items, `(guardId,'ja')` 1 guide item.
  - Integration `re-run is idempotent and keeps admin edits` (Review Focus 3): run twice → second report `inserted 0, updated 0`; `MAX(content_version)` unchanged; then edit one row's body via `reviewCustomerInfoRow(…, {action:'edit', body:'X'})` and approve; run again → that row in `kept_edited`, body still `'X'`.
  - Integration `dry run writes nothing`: `dryRun: true` → report non-empty, `SELECT count(*) FROM product_customer_info` = 0 and no new product.
  - Integration `blocked selling text is drafted`: supplement record whose `what` is altered to contain `治る` → that row `draft`, listed in `drafted`; its `limits` with `治療` → `published`.
  - Integration `unknown productId aborts before writing` → throws, 0 rows.
- [ ] **Step 2: Run** `npx vitest run tests/product-space-import.test.ts` and the integration file with the local DB URL → FAIL.
- [ ] **Step 3: Implement** per algorithm.
- [ ] **Step 4: Run** both → PASS; full `npm test` green; `npx tsc --noEmit` clean; `npm run build` succeeds (needs `npm ci` first).
- [ ] **Step 5: Dry-run against the local DB** seeded with the live product names (export from Supabase saleApp `SELECT id, product_name, … FROM sugi.products` into the local DB with the same ids): `npm run import:product-space -- --dry-run --reviewer <admin>` → 8 created, 0 aborted, 0 drafted, row count ≈ 58×4×9 minus empties.
- [ ] **Step 6: Commit** `feat(import): Product Space import script with re-run safety` and push.

### Task 8: Production rollout (only with the owner's go-ahead)

Not code. Each step needs an explicit "yes" from the owner in chat.

- [ ] **Step 1:** Show the owner the migration SQL and the dry-run report from Task 7 Step 5.
- [ ] **Step 2:** Apply `prisma/migrations/20261208_product_space_content/migration.sql` to Supabase project `saleApp` (Supabase MCP `apply_migration`, or the owner's usual deploy) and register it the way earlier migrations were recorded in `_prisma_migrations` (check how 20261005 is recorded first). Verify with the schema verifier query.
- [ ] **Step 3:** Run the import against production with `--dry-run`, then for real (owner supplies `DATABASE_URL` locally, or Claude runs the generated SQL through the Supabase connection with approval). Report: products created, rows published, rows drafted.
- [ ] **Step 4:** Deploy the app build containing Tasks 2–5 (owner's normal deploy). Verify: open ⓘ on #146 (single item, 4 languages) and #53 (picker with 2 items) on a phone.
