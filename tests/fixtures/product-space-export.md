# Sugi Multilingual Product Recommendation — Full Data Export

All data held in the live **Multilingual Product Recommendation** Space (slug: `sugi-multilingual-product-recommendation`), exported into a single Markdown file.

- **Space name:** Multilingual Product Recommendation
- **Space slug:** `sugi-multilingual-product-recommendation`
- **Live version exported:** v32 (the current live / `ts-spaces` copy — both files are identical)
- **Source file:** `index.html` in the Space (static Space, entry `index.html`)
- **Products:** 58
- **Languages:** English, Simplified Chinese, Traditional Chinese, Japanese
- **Prices:** none — the Space holds no prices anywhere, by design
- **Comparison cards:** 4
- **Pre-purchase screening questions:** 7
- **Phrase cards:** 12
- **Products with an “Also in this product” (SUPPORTS) list:** 58

Counts by category:

| Category | Products |
|---|---|
| supplement | 25 |
| medicine | 17 |
| sunscreen | 6 |
| skincare | 6 |
| hair | 2 |
| lipcare | 1 |
| oralcare | 1 |

Counts by brand key:

| Brand key | Products |
|---|---|
| sselect | 17 |
| nihondo | 16 |
| elixir | 7 |
| santen | 4 |
| zeria | 2 |
| arouge | 2 |
| lion | 2 |
| prieclat | 2 |
| kowa | 1 |
| ppt | 1 |
| sato | 1 |
| naturelab | 1 |
| nagase | 1 |
| knoll | 1 |

## Contents

1. [Structure and keys](#1-structure-and-keys)
2. [Languages, categories, brands, concerns and priorities](#2-languages-categories-brands-concerns-and-priorities)
3. [UI strings](#3-ui-strings)
4. [Product catalog — summary table](#4-product-catalog--summary-table)
5. [Products — full data](#5-products--full-data)
6. [Comparison cards](#6-comparison-cards)
7. [Pre-purchase safety screening](#7-pre-purchase-safety-screening)
8. [Phrase cards](#8-phrase-cards)
9. [Recommendation helper data](#9-recommendation-helper-data)

## 1. Structure and keys

Each product record in the Space holds:

- `id` — product ID used in links, recommendation wiring and comparison cards
- `brand` — brand key (see Section 2)
- `cat` — category key (see Section 2)
- `nameJa` — Japanese product name, always shown so staff can find the product on the shelf
- `maker` — maker / seller as recorded in the Space
- `size` — pack size, where recorded
- `med` — Japanese OTC classification, for medicines only
- `quasi` — `true` for quasi-drugs (医薬部外品), where recorded
- `simple` — benefit-first customer view flag
- `img` — the product photo file inside the Space (`assets/…`)
- `src` — official source URL recorded for the product, where recorded (many products have an empty `src` in the Space)
- `tags`, `concerns`, `kw` — recommendation and search wiring
- `staffJa` — staff-only Japanese detail: `what`, `why`, `features`, `best`, `limits`
- `t` — customer text in 4 languages (`en`, `sc`, `tc`, `ja`), each with `name`, `what`, `why`, `features`, `best`, `limits`, `say`, `dose`
- `SUPPORTS` — separate “Also in this product” ingredient/support lists per product, in 4 languages (Section 5, inside each product)

## 2. Languages, categories, brands, concerns and priorities

### Languages (`LANGS`)

| Code | Label |
|---|---|
| en | English |
| sc | 简体中文 |
| tc | 繁體中文 |
| ja | 日本語 |

### Categories (`CATS`)

`skincare`, `sunscreen`, `hair`, `medicine`, `supplement`, `lipcare`, `oralcare`

Category labels by language are in the UI strings in Section 3 (`cats`).

### Brand keys (`BRAND_KEYS`)

`nihondo`, `sselect`, `elixir`, `prieclat`, `arouge`, `knoll`, `ppt`

Brand labels by language are in the UI strings in Section 3 (`brands`). Note: product records also use brand keys that are not in `BRAND_KEYS` — the full set used by products is: `sselect` (17), `nihondo` (16), `elixir` (7), `santen` (4), `zeria` (2), `arouge` (2), `lion` (2), `prieclat` (2), `kowa` (1), `ppt` (1), `sato` (1), `naturelab` (1), `nagase` (1), `knoll` (1).

### Concerns (`CONCERNS`)

`any`, `drySkin`, `sensitive`, `oily`, `spots`, `acne`, `sunDaily`, `makeup`, `dryHair`, `damagedHair`, `frizz`, `stomach`, `joints`, `skinItch`, `dryLips`, `vitC`, `fatigue`, `eyeCare`, `pain`

Concern labels by language are in the UI strings in Section 3 (`concerns`).

### Priorities (`PRIO_KEYS`)

`moisture`, `gentle`, `effect`, `nofragrance`, `quality`

Priority labels by language are in the UI strings in Section 3 (`prios`).

## 3. UI strings

All interface text in the Space, by language. Nested groups (`cats`, `brands`, `concerns`, `prios`) are listed after the flat keys for each language.

### UI — English (`en`)

| Key | Text |
|---|---|
| `storeSub` | Product Guide |
| `tabCatalog` | Products |
| `tabRecommend` | Recommend for a customer |
| `catalogLede` | Tap a product to see what it does, why it is good, and a simple sentence you can say to the customer. Japanese names are always shown so you can find the product on the shelf. |
| `searchPh` | Search by name, brand or need… (e.g. dry skin, honey, SPF) |
| `recLede` | Answer from the customer's point of view. You will get the three best-matching products from this catalog — ranked by fit, with reasons and trade-offs. No scores are invented. |
| `fCat` | 1 · Product category |
| `fConcern` | 2 · Customer's main concern |
| `fPrio` | 3 · Priorities — tap to select, use ↑ ↓ to rank |
| `fPrioHint` | Tap up to three priorities. The first one counts the most. |
| `fFree` | 4 · Anything else? (optional) |
| `freePh` | e.g. for my mother, no strong smell, something famous in Japan… |
| `recommendBtn` | Recommend products |
| `back` | ← Back |
| `whatH` | What it does |
| `useH` | How to use |
| `askLine` | If you have any questions, please ask the pharmacist or a registered seller. |
| `whyH` | Why it is good |
| `featH` | Key features |
| `bestH` | Best suited for |
| `supportH` | Also in this product |
| `limitH` | Limitations — please know |
| `sayH` | Say to the customer |
| `makerL` | Maker |
| `sizeL` | Size |
| `srcL` | Source: official product information (PMDA / JAPIC / manufacturer) |
| `availFlag` | Availability to be confirmed in store |
| `quasiTag` | Quasi-drug |
| `quasiNote` | This product is a quasi-drug (医薬部外品). The information here is limited to the manufacturer's verified label facts. For questions about medicines or individual symptoms, please refer the customer to the pharmacist or a registered seller (登録販売者). |
| `medNote` | This is an over-the-counter medicine. The information here is limited to the official package label. Before purchase, please have the customer ask the pharmacist or a registered seller (登録販売者) — especially if they are pregnant, under medical treatment, or taking other medicines. |
| `whyMatch` | Why it matches |
| `tradeL` | Trade-off: |
| `openDetail` | Tap to see full details → |
| `noResults` | No products match. Try a different category or concern. |
| `recIntro` | Top matches for this customer, best fit first: |
| `foot` | Product facts checked against manufacturer pages and major Japanese retailers on 12 Nov 2026. The 17 medicines were also cross-checked against official PMDA, JAPIC and MHLW data on 17 Nov 2026 — every classification matched, and maker names, ingredient amounts and dosages were corrected where those sources differed. Store stock may differ, and no product here is guaranteed to be stocked at Sugi Pharmacy. For medicines and individual health questions, always refer the customer to the pharmacist or a registered seller. |
| `rsCat` | Matches the category you chose |
| `rsConcern` | Made for the concern: |
| `rsPrio1` | Your No.1 priority — |
| `rsPrio` | Also strong on your priority: |
| `rsFree` | Matches what you typed: |

**`cats` — English**

| Key | Label |
|---|---|
| `all` | All |
| `skincare` | Skincare |
| `sunscreen` | Sunscreen |
| `hair` | Hair care |
| `medicine` | Medicines |
| `supplement` | Supplements |
| `lipcare` | Lip care |
| `oralcare` | Oral care |

**`concerns` — English**

| Key | Label |
|---|---|
| `any` | No specific concern |
| `drySkin` | Dry skin |
| `sensitive` | Sensitive skin |
| `oily` | Oily skin / shine |
| `spots` | Dark spots / freckles |
| `acne` | Acne-prone skin |
| `sunDaily` | Sun protection — daily use |
| `makeup` | Makeup finish & lasting power |
| `dryHair` | Dry hair |
| `damagedHair` | Damaged hair |
| `frizz` | Frizz / unruly hair |
| `stomach` | Stomach / bowel trouble |
| `joints` | Joint / back pain |
| `skinItch` | Eczema / itchy skin |
| `dryLips` | Dry / chapped lips |
| `vitC` | Vitamin C / beauty nutrition |
| `fatigue` | Fatigue / nutrition |
| `eyeCare` | Eye care |
| `pain` | Headache / pain |

**`prios` — English**

| Key | Label |
|---|---|
| `moisture` | Moisturizing |
| `gentle` | Gentle / for sensitive skin |
| `effect` | Strong effect |
| `nofragrance` | Fragrance-free |
| `quality` | Trusted brand / quality |

### UI — Simplified Chinese (简体中文) (`sc`)

| Key | Text |
|---|---|
| `storeSub` | 商品指南 |
| `tabCatalog` | 商品目录 |
| `tabRecommend` | 按顾客需求推荐 |
| `catalogLede` | 点开商品可查看它的用途、优点，以及一句可以直接对顾客说的话。日文商品名始终显示，方便在货架上找到商品。 |
| `searchPh` | 按名称、品牌或需求搜索…（例：干燥、蜂蜜、防晒） |
| `recLede` | 请站在顾客的角度填写。将从本目录中选出最匹配的3件商品，按匹配程度排序，并附理由和不足之处。不虚构匹配分数。 |
| `fCat` | 1 · 商品类别 |
| `fConcern` | 2 · 顾客的主要困扰 |
| `fPrio` | 3 · 优先事项 — 点击选择，用 ↑ ↓ 排序 |
| `fPrioHint` | 最多选择三项，排在第一的最重要。 |
| `fFree` | 4 · 其他要求（可选） |
| `freePh` | 例：送给妈妈、不要香味太重、日本有名的… |
| `recommendBtn` | 推荐商品 |
| `back` | ← 返回 |
| `whatH` | 商品用途 |
| `useH` | 使用方法 |
| `askLine` | 如有任何疑问，请咨询药剂师或登录贩卖者。 |
| `whyH` | 为什么好 |
| `featH` | 主要特点 |
| `bestH` | 适合人群 |
| `supportH` | 同时配合的其他成分 |
| `limitH` | 注意事项 |
| `sayH` | 对顾客这样说 |
| `makerL` | 厂家 |
| `sizeL` | 容量 |
| `srcL` | 来源：官方信息（PMDA／JAPIC／厂家） |
| `availFlag` | 库存需在店内确认 |
| `quasiTag` | 医药部外品 |
| `quasiNote` | 本商品为医药部外品（医薬部外品）。此处信息仅限厂家已确认的标签内容。涉及药品或个人症状的问题，请引导顾客咨询药剂师或登录贩卖者（登録販売者）。 |
| `medNote` | 本商品为非处方药。此处信息仅限官方说明书（添付文書）内容。购买前请让顾客咨询药剂师或登录贩卖者（登録販売者）——尤其是怀孕、正在接受治疗或正在服用其他药物时。 |
| `whyMatch` | 推荐理由 |
| `tradeL` | 不足： |
| `openDetail` | 点击查看详情 → |
| `noResults` | 没有匹配的商品。请换一个类别或困扰试试。 |
| `recIntro` | 为这位顾客推荐的商品（匹配度从高到低）： |
| `foot` | 商品信息于2026年11月12日根据厂家页面及日本主要零售商核对。17种药品已于2026年11月17日与PMDA、JAPIC及厚生劳动省的官方信息核对：分类全部一致，厂家名称、成分含量与用法用量的差异均已修正。店内库存可能不同，本页不保证スギ薬局有售。涉及药品及个人健康问题，请务必引导顾客咨询药剂师或登录贩卖者。 |
| `rsCat` | 符合所选类别 |
| `rsConcern` | 针对困扰： |
| `rsPrio1` | 您的第一优先 — |
| `rsPrio` | 也符合您的优先项： |
| `rsFree` | 符合您填写的内容： |

**`cats` — Simplified Chinese (简体中文)**

| Key | Label |
|---|---|
| `all` | 全部 |
| `skincare` | 护肤 |
| `sunscreen` | 防晒 |
| `hair` | 护发 |
| `medicine` | 药品 |
| `supplement` | 保健品 |
| `lipcare` | 唇部护理 |
| `oralcare` | 口腔护理 |

**`concerns` — Simplified Chinese (简体中文)**

| Key | Label |
|---|---|
| `any` | 没有特定困扰 |
| `drySkin` | 皮肤干燥 |
| `sensitive` | 敏感肌 |
| `oily` | 油性肌／易出油 |
| `spots` | 色斑／雀斑 |
| `acne` | 容易长痘 |
| `sunDaily` | 防晒 — 日常使用 |
| `makeup` | 妆效与持妆 |
| `dryHair` | 头发干燥 |
| `damagedHair` | 头发受损 |
| `frizz` | 毛躁／不服帖 |
| `stomach` | 肠胃不调（便秘・软便） |
| `joints` | 关节／腰痛 |
| `skinItch` | 湿疹・皮肤瘙痒 |
| `dryLips` | 嘴唇干燥・干裂 |
| `vitC` | 维生素C／美容营养补充 |
| `fatigue` | 疲劳・营养补充 |
| `eyeCare` | 眼部护理 |
| `pain` | 头痛・疼痛 |

**`prios` — Simplified Chinese (简体中文)**

| Key | Label |
|---|---|
| `moisture` | 保湿 |
| `gentle` | 温和／适合敏感肌 |
| `effect` | 效果强 |
| `nofragrance` | 无香料 |
| `quality` | 可信赖的品牌／品质 |

### UI — Traditional Chinese (繁體中文) (`tc`)

| Key | Text |
|---|---|
| `storeSub` | 商品指南 |
| `tabCatalog` | 商品目錄 |
| `tabRecommend` | 依顧客需求推薦 |
| `catalogLede` | 點開商品可查看它的用途、優點，以及一句可以直接對顧客說的話。日文商品名始終顯示，方便在貨架上找到商品。 |
| `searchPh` | 依名稱、品牌或需求搜尋…（例：乾燥、蜂蜜、防曬） |
| `recLede` | 請站在顧客的角度填寫。將從本目錄中選出最符合的3件商品，依符合程度排序，並附理由和不足之處。不虛構符合分數。 |
| `fCat` | 1 · 商品類別 |
| `fConcern` | 2 · 顧客的主要困擾 |
| `fPrio` | 3 · 優先事項 — 點選選擇，用 ↑ ↓ 排序 |
| `fPrioHint` | 最多選擇三項，排在第一的最重要。 |
| `fFree` | 4 · 其他要求（選填） |
| `freePh` | 例：送給媽媽、不要香味太重、日本有名的… |
| `recommendBtn` | 推薦商品 |
| `back` | ← 返回 |
| `whatH` | 商品用途 |
| `useH` | 使用方法 |
| `askLine` | 如有任何疑問，請諮詢藥劑師或登錄販賣者。 |
| `whyH` | 為什麼好 |
| `featH` | 主要特點 |
| `bestH` | 適合對象 |
| `supportH` | 同時配合的其他成分 |
| `limitH` | 注意事項 |
| `sayH` | 對顧客這樣說 |
| `makerL` | 廠家 |
| `sizeL` | 容量 |
| `srcL` | 來源：官方資訊（PMDA／JAPIC／廠家） |
| `availFlag` | 庫存需在店內確認 |
| `quasiTag` | 醫藥部外品 |
| `quasiNote` | 本商品為醫藥部外品（医薬部外品）。此處資訊僅限廠家已確認的標籤內容。涉及藥品或個人症狀的問題，請引導顧客諮詢藥劑師或登錄販賣者（登録販売者）。 |
| `medNote` | 本商品為非處方藥。此處資訊僅限官方說明書（添付文書）內容。購買前請讓顧客諮詢藥劑師或登錄販賣者（登録販売者）——尤其是懷孕、正在接受治療或正在服用其他藥物時。 |
| `whyMatch` | 推薦理由 |
| `tradeL` | 不足： |
| `openDetail` | 點擊查看詳情 → |
| `noResults` | 沒有符合的商品。請換一個類別或困擾試試。 |
| `recIntro` | 為這位顧客推薦的商品（符合程度由高到低）： |
| `foot` | 商品資訊於2026年11月12日根據廠家頁面及日本主要零售商核對。17種藥品已於2026年11月17日與PMDA、JAPIC及厚生勞動省的官方資訊核對：分類全部一致，廠家名稱、成分含量與用法用量的差異均已修正。店內庫存可能不同，本頁不保證スギ薬局有售。涉及藥品及個人健康問題，請務必引導顧客諮詢藥劑師或登錄販賣者。 |
| `rsCat` | 符合所選類別 |
| `rsConcern` | 針對困擾： |
| `rsPrio1` | 您的第一優先 — |
| `rsPrio` | 也符合您的優先項： |
| `rsFree` | 符合您填寫的內容： |

**`cats` — Traditional Chinese (繁體中文)**

| Key | Label |
|---|---|
| `all` | 全部 |
| `skincare` | 護膚 |
| `sunscreen` | 防曬 |
| `hair` | 護髮 |
| `medicine` | 藥品 |
| `supplement` | 保健品 |
| `lipcare` | 唇部護理 |
| `oralcare` | 口腔護理 |

**`concerns` — Traditional Chinese (繁體中文)**

| Key | Label |
|---|---|
| `any` | 沒有特定困擾 |
| `drySkin` | 皮膚乾燥 |
| `sensitive` | 敏感肌 |
| `oily` | 油性肌／易出油 |
| `spots` | 色斑／雀斑 |
| `acne` | 容易長痘 |
| `sunDaily` | 防曬 — 日常使用 |
| `makeup` | 妝效與持妝 |
| `dryHair` | 頭髮乾燥 |
| `damagedHair` | 頭髮受損 |
| `frizz` | 毛躁／不服貼 |
| `stomach` | 腸胃不調（便秘・軟便） |
| `joints` | 關節／腰痛 |
| `skinItch` | 濕疹・皮膚搔癢 |
| `dryLips` | 嘴唇乾燥・乾裂 |
| `vitC` | 維生素C／美容營養補充 |
| `fatigue` | 疲勞・營養補充 |
| `eyeCare` | 眼部護理 |
| `pain` | 頭痛・疼痛 |

**`prios` — Traditional Chinese (繁體中文)**

| Key | Label |
|---|---|
| `moisture` | 保濕 |
| `gentle` | 溫和／適合敏感肌 |
| `effect` | 效果強 |
| `nofragrance` | 無香料 |
| `quality` | 可信賴的品牌／品質 |

### UI — Japanese (日本語) (`ja`)

| Key | Text |
|---|---|
| `storeSub` | 商品ガイド |
| `tabCatalog` | 商品一覧 |
| `tabRecommend` | お客様に合わせて提案 |
| `catalogLede` | 商品をタップすると、用途・おすすめポイント・お客様にそのまま伝えられる一文が見られます。店頭で探しやすいよう、日本語の商品名を常に表示しています。 |
| `searchPh` | 商品名・ブランド・悩みで検索…（例：乾燥、ハチミツ、SPF） |
| `recLede` | お客様の立場で入力してください。この一覧の中から、条件に最も合う3品を理由と注意点つきで表示します。数値のマッチ度は作りません。 |
| `fCat` | 1 · 商品カテゴリ |
| `fConcern` | 2 · お客様の主な悩み |
| `fPrio` | 3 · 優先したいこと — タップで選択、↑ ↓で順位付け |
| `fPrioHint` | 最大3つまで選べます。1番目が最も重視されます。 |
| `fFree` | 4 · その他の希望（任意） |
| `freePh` | 例：母へのプレゼント、香りが強くないもの、日本で有名なもの… |
| `recommendBtn` | おすすめを表示 |
| `back` | ← 戻る |
| `whatH` | どんな商品か |
| `useH` | 使い方・用法用量 |
| `askLine` | ご不明な点があれば、薬剤師または登録販売者にお気軽にお尋ねください。 |
| `whyH` | おすすめの理由 |
| `featH` | 主な特徴 |
| `bestH` | こんな方に |
| `supportH` | 一緒に配合されている成分 |
| `limitH` | 注意点 |
| `sayH` | お客様への一言 |
| `makerL` | メーカー |
| `sizeL` | 容量 |
| `srcL` | 出典：公式情報（PMDA・JAPIC・メーカー） |
| `availFlag` | 在庫は店頭で要確認 |
| `quasiTag` | 医薬部外品 |
| `quasiNote` | この商品は医薬部外品です。ここに載せているのは、メーカーが公表している表示情報のみです。医薬品や個別の症状についての質問は、薬剤師または登録販売者にご案内ください。 |
| `medNote` | この商品は一般用医薬品です。ここに載せているのは、公式の添付文書・表示に基づく情報のみです。ご購入前に、薬剤師または登録販売者にご相談ください（妊娠中・治療中・他の薬を服用中の方は特に）。 |
| `whyMatch` | おすすめの理由 |
| `tradeL` | 注意点： |
| `openDetail` | タップで詳細を見る → |
| `noResults` | 条件に合う商品がありません。カテゴリや悩みを変えてお試しください。 |
| `recIntro` | このお客様へのおすすめ（合う順）： |
| `foot` | 商品情報は、2026年11月12日にメーカーページおよび国内主要小売店で確認したものです。医薬品17品については、2026年11月17日にPMDA・JAPIC・厚生労働省の公式情報とも照合し、分類はすべて一致、メーカー名・成分量・用法用量の相違点は修正済みです。店舗の在庫状況とは異なる場合があり、スギ薬局での取扱いを保証するものではありません。医薬品や健康に関する個別の質問は、必ず薬剤師または登録販売者にご案内ください。 |
| `brandL` | ブランド |
| `rsCat` | 選んだカテゴリに合致 |
| `rsConcern` | 悩みに対応： |
| `rsPrio1` | 第1の優先事項 — |
| `rsPrio` | 優先事項にも合致： |
| `rsFree` | 入力内容に合致： |

**`cats` — Japanese (日本語)**

| Key | Label |
|---|---|
| `all` | すべて |
| `skincare` | スキンケア |
| `sunscreen` | 日焼け止め |
| `hair` | ヘアケア |
| `medicine` | 医薬品 |
| `supplement` | サプリメント |
| `lipcare` | リップケア |
| `oralcare` | オーラルケア |

**`brands` — Japanese (日本語)**

| Key | Label |
|---|---|
| `all` | すべて |
| `nihondo` | 薬日本堂 |
| `sselect` | エスセレクト |
| `elixir` | エリクシール |
| `prieclat` | プリエクラ |
| `arouge` | アルージェ |
| `knoll` | ステファン ノル |
| `ppt` | THE PPT |

**`concerns` — Japanese (日本語)**

| Key | Label |
|---|---|
| `any` | 特に悩みなし |
| `drySkin` | 乾燥肌 |
| `sensitive` | 敏感肌 |
| `oily` | 脂性肌・テカリ |
| `spots` | シミ・そばかす |
| `acne` | ニキビができやすい |
| `sunDaily` | 紫外線対策 — 日常使い |
| `makeup` | メイクの仕上がり・持ち |
| `dryHair` | 髪の乾燥 |
| `damagedHair` | 髪のダメージ |
| `frizz` | うねり・広がり |
| `stomach` | おなかの不調（便秘・軟便） |
| `joints` | 関節・腰の痛み |
| `skinItch` | 湿疹・かゆみ |
| `dryLips` | 唇の乾燥・荒れ |
| `vitC` | ビタミンC・美容の栄養補給 |
| `fatigue` | 疲労・栄養補給 |
| `eyeCare` | 目のケア |
| `pain` | 頭痛・痛み |

**`prios` — Japanese (日本語)**

| Key | Label |
|---|---|
| `moisture` | 保湿力 |
| `gentle` | やさしさ・敏感肌向け |
| `effect` | 効果の強さ |
| `nofragrance` | 無香料 |
| `quality` | 信頼できるブランド・品質 |

## 4. Product catalog — summary table

| # | ID | Japanese name | English name | Brand | Category | Classification | Size | Maker | Photo |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `guard-kowa` | ザ・ガードコーワ整腸錠α³＋ | The Guard Kowa Intestinal Tablets α³+ | kowa | medicine | 第3類医薬品 | 550錠 | Nitto 日東薬品工業（販売：Kowa 興和） | assets/guard-kowa-photo.jpg |
| 2 | `beta-sg` | エスセレクト ベタメタゾンSG軟膏 | S SELECT Betamethasone SG Ointment 10g | sselect | medicine | 指定第2類医薬品 | 10g | Yukinomo 雪の元本店（販売：小林薬品工業） | assets/beta-photo.jpg |
| 3 | `vc60000` | 薬日本堂 VC60000＆プラセンタ | Yakunippondo VC60000 & Placenta (60 sticks) | nihondo | supplement | — | 162g（2.7g×60包） | 薬日本堂 | assets/vc60000-photo.jpg |
| 4 | `lipo-vc` | エスセレクト リポソーム型ビタミンCプラス | S SELECT Liposomal Vitamin C Plus (120 capsules) | sselect | supplement | — | 120粒（約30日分） | S SELECT エスセレクト | assets/lipo-vc-photo.jpg |
| 5 | `curety` | エスセレクト キュアティホワイトプレミアム | S SELECT Curety White PREMIUM (240 tablets) | sselect | medicine | 第3類医薬品 | 240錠（成人60日分） | S SELECT エスセレクト | assets/curety-photo.jpg |
| 6 | `ppt-shampoo` | THE PPT セカンドインパクト プレミアムリペア ケラックス シャンプー | THE PPT SECOND IMPACT Premium Repair Kerax Shampoo | ppt | hair | — | 380mL | Bottle Works | assets/ppt-photo.jpg |
| 7 | `chondroitin` | コンドロイチンZS錠 | Chondroitin ZS Tablets (270 tablets) | zeria | medicine | 第3類医薬品 | 270錠（45日分） | Zeria ゼリア新薬 | assets/chondroitin-photo.jpg |
| 8 | `arouge-lip` | アルージェ モイスト リップエッセンス | Arouge Moist Lip Essence (8g) | arouge | lipcare | — | 8g（約65日分） | Zenyaku 全薬工業 | assets/arouge-lip-photo.jpg |
| 9 | `coq10` | 薬日本堂 還元型CoQ10 300 | Yakunippondo Reduced CoQ10 300 (120 capsules) | nihondo | supplement | — | 120粒（約30日分） | 薬日本堂 | assets/coq10-photo.jpg |
| 10 | `denthealth` | デントヘルス薬用ハミガキ DXプレミアム | Dent Health Medicated Toothpaste DX Premium (90g) | lion | oralcare | 医薬部外品 (quasi-drug) | 90g | LION ライオン | assets/denthealth-photo.jpg |
| 11 | `ss-uv-aqua` | エスセレクト アクアマイルド UVカットジェル | S SELECT Aqua Mild UV Cut Gel | sselect | sunscreen | — | — | S SELECT エスセレクト | assets/uv-aqua-photo.jpg |
| 12 | `ss-uv-toneup` | エスセレクト トーンアップ UVカットジェル ラベンダーピンク | S SELECT Tone Up UV Cut Gel — Lavender Pink | sselect | sunscreen | — | — | S SELECT エスセレクト | assets/uv-toneup-photo.jpg |
| 13 | `piles-exa` | エスセレクト パイルズEXα HIGH | S SELECT Piles EXα HIGH (270 tablets) | sselect | medicine | 第3類医薬品 | 270錠 | Kobayashi 小林薬品工業（S SELECT） | assets/piles-photo.jpg |
| 14 | `elixir-std` | エリクシール デーケアレボリューション ＋ ba | ELIXIR Day Care Revolution + ba (35mL) | elixir | sunscreen | 医薬部外品 (quasi-drug) | 35mL | Shiseido 資生堂 | assets/elixir-std-photo.jpg |
| 15 | `elixir-bright` | エリクシール ホワイト デーケアレボリューション ブライトニング ＋ ba | ELIXIR White Day Care Revolution Brightening + ba (35mL) | elixir | sunscreen | 医薬部外品 (quasi-drug) | 35mL | Shiseido 資生堂 | assets/elixir-bright-photo.jpg |
| 16 | `elixir-pink` | エリクシール デーケアレボリューション トーンアップ SP＋ aa ベビーピンク | ELIXIR Day Care Revolution Tone Up SP + aa — Baby Pink (35g) | elixir | sunscreen | — | 35g | Shiseido 資生堂 | assets/elixir-pink-photo.jpg |
| 17 | `elixir-beige` | エリクシール デーケアレボリューション トーンアップ BE ＋ ca ピュアベージュ | ELIXIR Day Care Revolution Tone Up BE + ca — Pure Beige (35g) | elixir | sunscreen | — | 35g | Shiseido 資生堂 | assets/elixir-beige-photo.jpg |
| 18 | `euglena` | エスセレクト ユーグレナ＋乳酸菌 健康サポート | S SELECT Euglena + Lactic Acid Bacteria Health Support (150 tablets) | sselect | supplement | — | 150粒 | S SELECT エスセレクト | assets/euglena-photo.jpg |
| 19 | `yunker-zonne` | ユンケルゾンネロイヤルEX | Yunker Zonne Royal EX (84 tablets) | sato | medicine | 第2類医薬品 | 84錠 | Sato 佐藤製薬 | assets/yunker-photo.jpg |
| 20 | `hepalyse-ex` | ヘパリーゼEX | Hepalyse EX (240 tablets) | zeria | medicine | 第3類医薬品 | 240錠 | Zeria ゼリア新薬 | assets/hepalyse-photo.jpg |
| 21 | `nmn50000` | 薬日本堂 NMN 50000 | Yakunippondo NMN 50000 (180 capsules) | nihondo | supplement | — | 180粒（約90日分） | 薬日本堂 | assets/nmn-photo.jpg |
| 22 | `clever` | クレバー コラーゲン×プロテイン | CLEVER Collagen × Protein (157g) | naturelab | supplement | — | 157g（約28回分） | NatureLab ネイチャーラボ | assets/clever-photo.jpg |
| 23 | `arouge-liquid` | アルージェ スキントラブルケア リキッド | Arouge Skin Trouble Care Liquid (45mL) | arouge | skincare | 医薬部外品 (quasi-drug) | 45mL | Zenyaku 全薬工業 | assets/arouge-liquid-photo.jpg |
| 24 | `ss-aojiru` | エスセレクト 極み 緑寶青汁 | S SELECT Kiwami Ryokuhou Aojiru (60 sticks) | sselect | supplement | — | 3g×60包 | S SELECT エスセレクト | assets/aojiru-photo.jpg |
| 25 | `ss-zinc` | エスセレクト 亜鉛 リポソーム型 | S SELECT Liposomal Zinc (60 capsules) | sselect | supplement | — | 60粒（約30日分） | S SELECT エスセレクト | assets/zinc-photo.jpg |
| 26 | `ss-retinol` | エスセレクト リポソーム型レチノール＋ | S SELECT Liposomal Retinol + (30 capsules) | sselect | supplement | — | 30粒（約30日分） | S SELECT エスセレクト | assets/retinol-photo.jpg |
| 27 | `ss-multivit` | エスセレクト リポソーム型マルチビタミン＋ | S SELECT Liposomal Multivitamin + (90 capsules) | sselect | supplement | — | 90粒（約30日分） | S SELECT エスセレクト | assets/multivit-photo.jpg |
| 28 | `ss-hemeiron` | エスセレクト リポソーム型ヘム鉄＋ | S SELECT Liposomal Heme Iron + (30 capsules) | sselect | supplement | — | 30粒（約30日分） | S SELECT エスセレクト | assets/hemeiron-photo.jpg |
| 29 | `bofu-z` | エスセレクト 防風通聖散Z（防風通聖散エキスZ錠クラシエ） | S SELECT Bofutsushosan Z (Kracie) — 450 tablets | sselect | medicine | 第2類医薬品 | 450錠（30日分） | Kracie クラシエ | assets/bofu-photo.jpg |
| 30 | `bufferin-dx` | バファリンプレミアムDX クイック＋ | Bufferin Premium DX Quick+ (20 tablets) | lion | medicine | 指定第2類医薬品 | 20錠 | LION ライオン | assets/bufferin-photo.jpg |
| 31 | `ss-lutein` | エスセレクト 高濃度ルテイン100 プレミアムEX | S SELECT High-Concentration Lutein 100 Premium EX (60 capsules) | sselect | supplement | — | 60粒（30日分） | S SELECT エスセレクト | assets/ss-lutein-photo.jpg |
| 32 | `nu-lutein` | ルテイン100＆杞菊（NIHONDO nu） | NIHONDO nu Lutein 100 & Kogiku (90 capsules) | nihondo | supplement | — | 90粒（約30日分） | 薬日本堂 | assets/nu-lutein-photo.jpg |
| 33 | `nu-nattokinase` | 納豆キナーゼ10000FU（NIHONDO nu） | NIHONDO nu Nattokinase 10000FU (90 capsules) | nihondo | supplement | — | 90粒（約30日分） | 薬日本堂 | assets/nattokinase-photo.jpg |
| 34 | `nu-crocetin` | クロセチン＆ネムノキ（NIHONDO nu） | NIHONDO nu Crocetin & Nemunoki (60 capsules) | nihondo | supplement | — | 60粒（約30日分） | 薬日本堂 | assets/crocetin-photo.jpg |
| 35 | `kakkisei` | 活輝生 KAKKISEI（NIHONDO nu 輝生シリーズ） | NIHONDO nu Kakkisei （活輝生） (60 tablets) | nihondo | supplement | — | 60粒（約30日分） | 薬日本堂 | assets/kakkisei-photo.jpg |
| 36 | `rakkisei` | 楽輝生 RAKKISEI（NIHONDO nu 輝生シリーズ） | NIHONDO nu Rakkisei （楽輝生） (60 tablets) | nihondo | supplement | — | 60粒（約30日分） | 薬日本堂 | assets/rakkisei-photo.jpg |
| 37 | `hyakkisei` | 百輝生 HYAKKISEI（NIHONDO nu 輝生シリーズ） | NIHONDO nu Hyakkisei （百輝生） (60 tablets) | nihondo | supplement | — | 60粒（約30日分） | 薬日本堂 | assets/hyakkisei-photo.jpg |
| 38 | `nu-inulin` | イヌリンファイバー INULIN FIBER（NIHONDO nu） | NIHONDO nu Inulin Fiber (30 sticks) | nihondo | supplement | — | 30包（1包3.6g） | 薬日本堂 | assets/inulin-photo.jpg |
| 39 | `lumin-a` | 錠剤ルミンA－100γ | Lumin-A Tablets 100γ (LUMIN-A, 400 tablets) | nagase | medicine | 第3類医薬品 | 400錠 | Nagase Viita ナガセヴィータ | assets/lumin-photo.jpg |
| 40 | `hyalein-s` | ヒアレインS | Hyalein S Eye Drops (5mL × 2 bottles) | santen | medicine | 第2類医薬品 | 5mL×2本 | Santen 参天製薬 | assets/hyalein-photo.jpg |
| 41 | `medplus12` | サンテメディカルプラス12 | Sante Medical Plus 12 Eye Drops (12mL) | santen | medicine | 第2類医薬品 | 12mL | Santen 参天製薬 | assets/medplus12-photo.jpg |
| 42 | `guard-ex` | サンテメディカルプラス ガードEX | Sante Medical Plus Guard EX Eye Drops (12mL) | santen | medicine | 第2類医薬品 | 12mL | Santen 参天製薬 | assets/guard-ex-photo.jpg |
| 43 | `medplus-active` | サンテメディカルプラス アクティブ | Sante Medical Plus Active Eye Drops (12mL) | santen | medicine | 第2類医薬品 | 12mL | Santen 参天製薬 | assets/active-photo.jpg |
| 44 | `knoll-mask` | スティーブンノル ディープリニュー トリートメントマスク | STEPHEN KNOLL NEW YORK Deep & Renew Treatment Mask | knoll | hair | — | 260g | KOSÉ コーセー | assets/knoll-photo.jpg |
| 45 | `nu-glucosamine` | 薬日本堂 nu N-アセチルグルコサミン50000＆MSM | NIHONDO nu N-Acetyl Glucosamine 50000 & MSM (600 tablets) | nihondo | supplement | — | 600粒（約60日分） | 薬日本堂 | assets/nu-glucosamine-photo.jpg |
| 46 | `nu-koso234` | 薬日本堂 nu 和漢植物酵素234＆乳酸菌 | NIHONDO nu Fermented Plant Enzyme 234 & Lactic Acid Bacteria (30 sachets) | nihondo | supplement | — | 180g（6g×30包） | 薬日本堂 | assets/nu-koso234-photo.jpg |
| 47 | `nu-denshichi` | 薬日本堂 nu 有機 田七人参 | NIHONDO nu Organic Sanchi Ginseng (Denshichi) | nihondo | supplement | — | — | 薬日本堂 | assets/nu-denshichi-photo.jpg |
| 48 | `genseiju-ginseng` | 薬日本堂 nu 源生寿（人参タイプ） | NIHONDO nu GEN-SEI-JU — Ginseng Type (Reishi & Ginseng) | nihondo | supplement | — | — | 薬日本堂 | assets/genseiju-ginseng-photo.jpg |
| 49 | `genseiju-kumazasa` | 薬日本堂 nu 源生寿（クマ笹タイプ） | NIHONDO nu GEN-SEI-JU — Kumazasa Type (Reishi & Bamboo Leaf) | nihondo | supplement | — | — | 薬日本堂 | assets/genseiju-kumazasa-photo.jpg |
| 50 | `nmn88800` | 薬日本堂 NMN 88800 | Yakunippondo NMN 88800 (320 capsules) | nihondo | supplement | — | 320粒 | 薬日本堂 | assets/nmn88800-photo.jpg |
| 51 | `hari-premium-nx` | エスセレクト ハリープレミアムNX | S SELECT Hari Premium NX (54 tablets) | sselect | medicine | 指定第2類医薬品 | 54錠 | S SELECT エスセレクト | assets/hari-nx-photo.jpg |
| 52 | `hari-ace-premium-a` | エスセレクト ハリーエースプレミアムα | S SELECT Hari Ace Premium α (54 tablets) | sselect | medicine | 指定第2類医薬品 | 54錠 | S SELECT エスセレクト | assets/hari-alpha-photo.jpg |
| 53 | `hari-v-sekitome` | エスセレクト ハリーV せき止め錠 | S SELECT Hurry V Cough Tablets (36 tablets) | sselect | medicine | 指定第2類医薬品 | 36錠 | S SELECT エスセレクト | assets/hari-v-photo.jpg |
| 54 | `prieclat-wrinkle` | プリエクラ リンクルクリーム E | PriEclat Wrinkle Cream E (25g) | prieclat | skincare | — | 25g | PriEclat プリエクラ | assets/prieclat-wrinkle-photo.jpg |
| 55 | `prieclat-serum` | プリエクラ セラム E | PriEclat Serum E (30mL) | prieclat | skincare | — | 30mL | PriEclat プリエクラ | assets/prieclat-serum-photo.jpg |
| 56 | `elixir-serum-aa` | エリクシール ザ セラム aa | ELIXIR The Serum aa (50mL) | elixir | skincare | 医薬部外品 (quasi-drug) | 50mL | Shiseido 資生堂 | assets/elixir-serum-photo.jpg |
| 57 | `elixir-totalv` | エリクシール トータルV ファーミングクリーム ca | ELIXIR Total V Firming Cream ca (50g) | elixir | skincare | — | 50g | Shiseido 資生堂 | assets/elixir-totalv-photo.jpg |
| 58 | `elixir-retinol-l` | エリクシール レチノパワー リンクルクリーム ba L | ELIXIR Retinol Power Wrinkle Cream ba — Large (22g) | elixir | skincare | 医薬部外品 (quasi-drug) | 22g | Shiseido 資生堂 | assets/elixir-retinol-photo.jpg |

## 5. Products — full data

### 5.1 ザ・ガードコーワ整腸錠α³＋ — `guard-kowa`

- **Japanese name:** ザ・ガードコーワ整腸錠α³＋
- **English name:** The Guard Kowa Intestinal Tablets α³+
- **Brand key:** `kowa`
- **Category:** `medicine`
- **Maker:** Nitto 日東薬品工業（販売：Kowa 興和）
- **Size:** 550錠
- **OTC classification:** 第3類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/guard-kowa-photo.jpg`
- **Official source recorded in the Space:** https://www.info.pmda.go.jp/ogo/K1702000006_03_01
- **Tags:** `effect`
- **Concerns:** `stomach`
- **Search keywords (`kw`):** guard kowa intestinal constipation diarrhea loose stools bloating 整腸 便秘 軟便 腹部膨満 整肠 軟便 便秘 腸胃 medicine 薬

#### Staff-only detail (Japanese)

**What it is:** 腸の調子を整える第3類医薬品です。製造販売元は日東薬品工業、販売会社は興和です（PMDA・JAPICで確認済み）。公式の効能・効果は、整腸（便通を整える）、軟便、便秘、腹部膨満感、消化不良、胸やけ、吐き気、食欲不振、食べ過ぎ・飲み過ぎです。

**Why:** 納豆菌・乳酸菌（ラクトミン）・ビフィズス菌の3種の生菌に、ガスや胃の不快感に働く成分を組み合わせています。550錠の大容量で、成人では約61日分です。

**Features:**

- 納豆菌末10mg — 消化を助ける酵素をつくり、腸内環境を整えます
- ラクトミン（乳酸菌）30mg — 腸内の善玉菌を増やし、腸内フローラを整えます
- ビフィズス菌30mg — 腸内フローラのバランスを整え、規則正しい便通をサポートします
- ジメチルポリシロキサン84.6mg — ガスによるおなかの張りに
- センブリ末30mg — 苦味が胃を刺激し、胃が弱っているときの食欲と消化をサポートします
- ケイヒ末30mg — 温性の健胃生薬で、胃の動きと消化を助け、胃の重さやもたれをやわらげます
- ウイキョウ末30mg — 胃腸のガスを排出しやすくし、おなかの張りや膨満感をやわらげます
- MMSC 30mg — 胃の粘膜を守り、修復を助けます
- 沈降炭酸カルシウム300mg — 余分な胃酸を中和し、胸やけや胃のもたれをやわらげます
- 水酸化マグネシウム300mg — 胃酸を中和し、便の排出をやさしく助けます
- パントテン酸カルシウム22.5mg — 腸の正常な動きとエネルギー代謝をサポートします
- 用法・用量（毎食後、水で服用）：15歳以上 1回3錠・1日3回／8〜14歳 1回2錠・1日3回／5〜7歳 1回1錠・1日3回／5歳未満は服用しない

**Best for:** 便通が不規則な方、軟便と便秘を繰り返す方、おなかの張りや重さが気になる方に。

**Limits / cautions:** 公式の注意事項：治療中の方、薬でアレルギーを起こしたことがある方、腎臓病・甲状腺機能障害のある方、ワルファリンを服用中の方は、使用前に医師・薬剤師に相談してください。発疹、おなかの張り・腹痛・吐き気が出た場合、または便秘・下痢が続く場合は使用を中止して相談してください。約2週間使っても改善しない場合は中止し、医師・薬剤師に相談してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Natto bacteria powder 10mg (in the daily 9 tablets) — live bacteria that support the balance of the intestinal flora and help keep bowel movements regular
- Lactomin (lactic acid bacteria) 30mg — live good bacteria that help regulate the intestines, for both loose stools and constipation
- Bifidobacteria 30mg — live good bacteria that support a healthy intestinal balance and regular bowel habits
- Dimethylpolysiloxane 84.6mg — breaks up gas in the stomach and intestines, easing bloating
- Senburi powder 30mg — a bitter herbal stomach ingredient that supports digestion and appetite
- Cinnamon bark powder 30mg — a herbal stomach ingredient that supports stomach function and digestion
- Fennel powder 30mg — a herbal stomach ingredient that supports digestion and helps with gas
- Precipitated calcium carbonate 300mg — neutralises excess stomach acid, easing heartburn
- Magnesium hydroxide 300mg — neutralises stomach acid, easing heartburn and indigestion
- Calcium pantothenate 22.5mg — vitamin B5, which supports the normal working of the intestines

**Simplified Chinese (简体中文):**

- 纳豆菌末10mg（每日9片中）——活菌，帮助维持肠道菌群平衡，让排便更规律
- 乳酸菌30mg——活的好菌，帮助调节肠道，软便和便秘都适用
- 双歧杆菌30mg——活的好菌，帮助维持肠道健康平衡和规律排便
- 二甲基聚硅氧烷84.6mg——分解胃肠中的气体，缓解腹胀
- 千振末30mg——带苦味的健胃生药，帮助消化和食欲
- 桂皮末30mg——健胃生药，帮助胃部功能和消化
- 茴香末30mg——健胃生药，帮助消化，也有助于排气
- 沉淀碳酸钙300mg——中和过多的胃酸，缓解胃灼热
- 氢氧化镁300mg——中和胃酸，缓解胃灼热和消化不良
- 泛酸钙22.5mg——维生素B5，帮助维持肠道的正常功能

**Traditional Chinese (繁體中文):**

- 納豆菌末10mg（每日9片中）——活菌，幫助維持腸道菌群平衡，讓排便更規律
- 乳酸菌30mg——活的好菌，幫助調節腸道，軟便和便秘都適用
- 雙歧桿菌30mg——活的好菌，幫助維持腸道健康平衡和規律排便
- 二甲基聚矽氧烷84.6mg——分解胃腸中的氣體，緩解腹脹
- 千振末30mg——帶苦味的健胃生藥，幫助消化和食慾
- 桂皮末30mg——健胃生藥，幫助胃部功能和消化
- 茴香末30mg——健胃生藥，幫助消化，也有助於排氣
- 沉澱碳酸鈣300mg——中和過多的胃酸，緩解胃灼熱
- 氫氧化鎂300mg——中和胃酸，緩解胃灼熱和消化不良
- 泛酸鈣22.5mg——維生素B5，幫助維持腸道的正常功能

**Japanese (日本語):**

- 納豆菌末10mg（1日量9錠中） — 腸内環境のバランスを支え、便通のリズムを整える生菌です
- ラクトミン（乳酸菌）30mg — 腸の調子を整え、軟便にも便秘にも働く生きた乳酸菌です
- ビフィズス菌30mg — 腸内環境を支え、毎日のお通じのリズムを助ける生菌です
- ジメチルポリシロキサン84.6mg — 胃腸内のガスを消し、おなかの張りをやわらげます
- センブリ末30mg — 胃の働きを支え、消化と食欲を助ける苦味の健胃生薬です
- ケイヒ末30mg — 胃の働きと消化を支える健胃生薬です
- ウイキョウ末30mg — 消化を助け、ガスによるおなかの張りを支える健胃生薬です
- 沈降炭酸カルシウム300mg — 過剰な胃酸を中和し、胸やけをやわらげます
- 水酸化マグネシウム300mg — 胃酸を中和し、胸やけや消化不良をやわらげます
- パントテン酸カルシウム22.5mg — 腸の正常な働きを支えるビタミンB5です

#### Customer text by language

##### English (`en`) — The Guard Kowa Intestinal Tablets α³+

**Name:** The Guard Kowa Intestinal Tablets α³+

**What it does:** For a comfortable stomach and regular bowels: this medicine helps regulate the intestines, easing loose stools, constipation and bloating, and also helps with indigestion, heartburn, nausea and poor appetite, including after overeating or overdrinking.

**Why it is good:** It combines three live cultures — natto bacteria, lactic acid bacteria (lactomin) and bifidobacteria — with ingredients for gas and stomach discomfort. The 550-tablet bottle is a large size: about 61 days at the adult dose.

**Key features:**

- Natto bacteria powder 10mg — produces enzymes that help digestion and keeps the intestinal environment in order
- Lactomin (lactic acid bacteria) 30mg — increases good bacteria in the gut and regulates the intestinal flora
- Bifidobacteria 30mg — balances the gut flora and supports regular bowel movements
- Dimethylpolysiloxane 84.6mg — for gas and bloating
- Senburi powder 30mg — a bitter stomach herb: its bitterness stimulates the stomach, supporting appetite and digestion when the stomach feels weak
- Cinnamon bark powder 30mg — a warming stomach herb that supports stomach movement and digestion, easing a heavy or sluggish stomach
- Fennel powder 30mg — helps move gas out of the stomach and intestines, easing bloating and fullness
- MMSC 30mg — protects and helps repair the stomach lining
- Precipitated calcium carbonate 300mg — neutralises excess stomach acid, easing heartburn and acid indigestion
- Magnesium hydroxide 300mg — neutralises stomach acid and gently helps move the bowels
- Calcium pantothenate 22.5mg — supports the intestines' normal movement and energy metabolism
- Dosage (after each meal, with water): 15+ — 3 tablets 3×/day; 8–14 — 2 tablets 3×/day; 5–7 — 1 tablet 3×/day; under 5 — do not use

**Best suited for:** Customers with irregular bowel habits, alternating loose stools and constipation, or a bloated, heavy stomach.

**Limitations:** From the official label: consult a doctor or pharmacist before use if you are under treatment, have a drug-allergy history, kidney disease or a thyroid disorder, or take warfarin. Stop and consult if rash, bloating, abdominal pain or nausea appears, or if constipation or diarrhoea persists. If there is no improvement after about 2 weeks, stop and consult.

**Say to the customer:** “This is a Japanese medicine for the stomach and intestines. It helps with constipation, loose stools and bloating. Take 3 tablets after each meal. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Take after each meal, with water. Age 15 and over: 3 tablets, 3 times a day. Age 8–14: 2 tablets, 3 times a day. Age 5–7: 1 tablet, 3 times a day. Under 5: do not use. (550 tablets is about 61 days for an adult.)

##### Simplified Chinese (简体中文) (`sc`) — The Guard Kowa 整肠片 α³+

**Name:** The Guard Kowa 整肠片 α³+

**What it does:** 让肠胃舒服、排便规律：这款整肠药帮助调节肠道，改善软便、便秘和腹胀，也能缓解消化不良、胃灼热、恶心和食欲不振，包括吃多、喝多之后的不适。

**Why it is good:** 配合纳豆菌、乳酸菌、双歧杆菌三种活菌，并添加缓解胀气和胃部不适的成分。550片大容量，按成人用量约可服用61天。

**Key features:**

- 纳豆菌末10mg — 产生帮助消化的酶，调理肠道环境
- 乳酸菌30mg — 增加肠道内的有益菌，调节肠道菌群
- 双歧杆菌30mg — 平衡肠道菌群，帮助规律排便
- 二甲基聚硅氧烷84.6mg，帮助缓解胀气
- 千振末30mg — 苦味健胃生药：苦味刺激胃部，在胃功能减弱时帮助食欲和消化
- 桂皮末30mg — 温性健胃生药：促进胃的蠕动和消化，缓解胃部沉重和滞胀感
- 茴香末30mg — 帮助排出胃肠内的气体，缓解腹胀和饱胀感
- MMSC 30mg — 保护并帮助修复胃黏膜
- 沉淀碳酸钙300mg — 中和过多的胃酸，缓解胃灼热和反酸
- 氢氧化镁300mg — 中和胃酸，并温和地帮助排便
- 泛酸钙22.5mg — 支持肠道的正常蠕动和能量代谢
- 用法用量（每餐后用水送服）：15岁以上 每次3片、每日3次；8–14岁 每次2片、每日3次；5–7岁 每次1片、每日3次；5岁以下请勿服用

**Best suited for:** 排便不规律、软便与便秘交替、腹胀不适的顾客。

**Limitations:** 官方注意事项：正在接受治疗、有药物过敏史、患有肾病或甲状腺疾病、或正在服用华法林的人，请在使用前咨询医生或药剂师。出现皮疹、腹胀、腹痛、恶心，或便秘、腹泻持续时，请停用并咨询。服用约2周仍无改善，请停用并咨询医生或药剂师。

**Say to the customer:** “这是日本的整肠药。可以改善便秘、软便和腹胀。每餐后服用3片。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 每餐后用水送服。15岁以上：每次3片、每日3次。8–14岁：每次2片、每日3次。5–7岁：每次1片、每日3次。5岁以下请勿服用。（550片按成人用量约61天。）

##### Traditional Chinese (繁體中文) (`tc`) — The Guard Kowa 整腸片 α³+

**Name:** The Guard Kowa 整腸片 α³+

**What it does:** 讓腸胃舒服、排便規律：這款整腸藥幫助調節腸道，改善軟便、便秘和腹脹，也能緩解消化不良、胃灼熱、噁心和食慾不振，包括吃多、喝多之後的不適。

**Why it is good:** 配合納豆菌、乳酸菌、雙歧桿菌三種活菌，並添加緩解脹氣和胃部不適的成分。550片大容量，按成人用量約可服用61天。

**Key features:**

- 納豆菌末10mg — 產生幫助消化的酶，調理腸道環境
- 乳酸菌30mg — 增加腸道內的有益菌，調節腸道菌群
- 雙歧桿菌30mg — 平衡腸道菌群，幫助規律排便
- 二甲基聚矽氧烷84.6mg，幫助緩解脹氣
- 千振末30mg — 苦味健胃生藥：苦味刺激胃部，在胃功能減弱時幫助食慾和消化
- 桂皮末30mg — 溫性健胃生藥：促進胃的蠕動和消化，緩解胃部沉重和滯脹感
- 茴香末30mg — 幫助排出胃腸內的氣體，緩解腹脹和飽脹感
- MMSC 30mg — 保護並幫助修復胃黏膜
- 沉澱碳酸鈣300mg — 中和過多的胃酸，緩解胃灼熱和反酸
- 氫氧化鎂300mg — 中和胃酸，並溫和地幫助排便
- 泛酸鈣22.5mg — 支持腸道的正常蠕動和能量代謝
- 用法用量（每餐後用水送服）：15歲以上 每次3片、每日3次；8–14歲 每次2片、每日3次；5–7歲 每次1片、每日3次；5歲以下請勿服用

**Best suited for:** 排便不規律、軟便與便秘交替、腹脹不適的顧客。

**Limitations:** 官方注意事項：正在接受治療、有藥物過敏史、患有腎病或甲狀腺疾病、或正在服用華法林的人，請在使用前諮詢醫生或藥劑師。出現皮疹、腹脹、腹痛、噁心，或便秘、腹瀉持續時，請停用並諮詢。服用約2週仍無改善，請停用並諮詢醫生或藥劑師。

**Say to the customer:** “這是日本的整腸藥。可以改善便秘、軟便和腹脹。每餐後服用3片。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 每餐後用水送服。15歲以上：每次3片、每日3次。8–14歲：每次2片、每日3次。5–7歲：每次1片、每日3次。5歲以下請勿服用。（550片按成人用量約61天。）

##### Japanese (日本語) (`ja`) — ザ・ガードコーワ整腸錠α³＋（整腸薬）

**Name:** ザ・ガードコーワ整腸錠α³＋（整腸薬）

**What it does:** おなかを快適に、便通を規則正しく。この整腸薬は腸の調子を整え、軟便・便秘・おなかの張りをやわらげます。消化不良、胸やけ、吐き気、食欲不振、食べ過ぎ・飲み過ぎのあとの不調にも対応します。

**Why it is good:** 納豆菌・乳酸菌（ラクトミン）・ビフィズス菌の3種の生菌に、ガスや胃の不快感に働く成分を組み合わせています。550錠の大容量で、成人では約61日分です。

**Key features:**

- 納豆菌末10mg — 消化を助ける酵素をつくり、腸内環境を整えます
- ラクトミン（乳酸菌）30mg — 腸内の善玉菌を増やし、腸内フローラを整えます
- ビフィズス菌30mg — 腸内フローラのバランスを整え、規則正しい便通をサポートします
- ジメチルポリシロキサン84.6mg — ガスによるおなかの張りに
- センブリ末30mg — 苦味が胃を刺激し、胃が弱っているときの食欲と消化をサポートします
- ケイヒ末30mg — 温性の健胃生薬で、胃の動きと消化を助け、胃の重さやもたれをやわらげます
- ウイキョウ末30mg — 胃腸のガスを排出しやすくし、おなかの張りや膨満感をやわらげます
- MMSC 30mg — 胃の粘膜を守り、修復を助けます
- 沈降炭酸カルシウム300mg — 余分な胃酸を中和し、胸やけや胃のもたれをやわらげます
- 水酸化マグネシウム300mg — 胃酸を中和し、便の排出をやさしく助けます
- パントテン酸カルシウム22.5mg — 腸の正常な動きとエネルギー代謝をサポートします
- 用法・用量（毎食後、水で服用）：15歳以上 1回3錠・1日3回／8〜14歳 1回2錠・1日3回／5〜7歳 1回1錠・1日3回／5歳未満は服用しない

**Best suited for:** 便通が不規則な方、軟便と便秘を繰り返す方、おなかの張りや重さが気になる方に。

**Limitations:** 公式の注意事項：治療中の方、薬でアレルギーを起こしたことがある方、腎臓病・甲状腺機能障害のある方、ワルファリンを服用中の方は、使用前に医師・薬剤師に相談してください。発疹、おなかの張り・腹痛・吐き気が出た場合、または便秘・下痢が続く場合は使用を中止して相談してください。約2週間使っても改善しない場合は中止し、医師・薬剤師に相談してください。

**Say to the customer:** 「こちらはおなかの調子を整えるお薬です。便秘・軟便・おなかの張りに。毎食後に3錠ずつ服用します。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 毎食後に水で服用します。15歳以上：1回3錠・1日3回。8〜14歳：1回2錠・1日3回。5〜7歳：1回1錠・1日3回。5歳未満は服用しないでください。（550錠は成人で約61日分です。）

### 5.2 エスセレクト ベタメタゾンSG軟膏 — `beta-sg`

- **Japanese name:** エスセレクト ベタメタゾンSG軟膏
- **English name:** S SELECT Betamethasone SG Ointment 10g
- **Brand key:** `sselect`
- **Category:** `medicine`
- **Maker:** Yukinomo 雪の元本店（販売：小林薬品工業）
- **Size:** 10g
- **OTC classification:** 指定第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/beta-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `skinItch`
- **Search keywords (`kw`):** steroid ointment eczema dermatitis itch betamethasone ステロイド 軟膏 湿疹 濕疹 皮膚炎 かゆみ 痒 软膏 軟膏

#### Staff-only detail (Japanese)

**What it is:** ステロイド外用剤の指定第2類医薬品です（エスセレクト／製造：雪の元本店、販売：小林薬品工業）。公式の効能・効果は、湿疹、皮膚炎、あせも、かぶれ、かゆみ、しもやけ、虫さされ、じんましんです。

**Why:** 有効成分ベタメタゾン吉草酸エステル0.12%（副腎皮質ステロイド）が皮膚の炎症を鎮めます。保湿力の高い軟膏タイプで、乾燥して荒れた部分にも向きます。

**Features:**

- 有効成分：ベタメタゾン吉草酸エステル0.12%（ステロイド）
- 製造販売元：雪の元本店／販売会社：小林薬品工業（PMDA・JAPICで確認）
- 「SG」という名称でも、公式記載の有効成分はベタメタゾン吉草酸エステルのみで、ゲンタマイシン（抗生物質）は含まれていません
- 用法：1日1回〜数回、適量を患部に塗布
- 保湿力の高い軟膏タイプ
- 外用のみ

**Best for:** 公式表示にある湿疹・皮膚炎・かゆみでお困りの方に。

**Limits / cautions:** 公式の注意事項：成分にアレルギーのある方は使用しないでください。水ぼうそう、水虫・たむし、化膿している部位、目の周囲には使えません。顔に広範囲に使わないでください。長期間続けて使わないでください。妊娠中の方、治療中の方、患部が広範囲の方や、ただれがひどい場合は使用前に薬剤師・医師に相談してください。真菌感染、にきび、化膿が現れた場合、または5〜6日使っても改善しない場合は使用を中止して相談してください。患部をラップ等で密封しないでください。

#### Also in this product (`SUPPORTS`)

**English:**

- Betamethasone valerate 0.12% — a corticosteroid that calms skin inflammation, easing eczema, dermatitis and itching
- Moisturising ointment base — keeps dry, rough skin protected and moisturised while the medicine works

**Simplified Chinese (简体中文):**

- 戊酸倍他米松0.12%——皮质类固醇，镇静皮肤炎症，缓解湿疹、皮炎和瘙痒
- 保湿软膏基质——在药物发挥作用的同时，保护干燥粗糙的皮肤并保湿

**Traditional Chinese (繁體中文):**

- 戊酸倍他米松0.12%——皮質類固醇，鎮靜皮膚炎症，緩解濕疹、皮膚炎和搔癢
- 保濕軟膏基質——在藥物發揮作用的同時，保護乾燥粗糙的皮膚並保濕

**Japanese (日本語):**

- ベタメタゾン吉草酸エステル0.12% — 皮膚の炎症を鎮め、湿疹・皮膚炎・かゆみをやわらげる副腎皮質ステロイドです
- 保湿力の高い軟膏基剤 — 薬が働く間、乾燥して荒れた肌を保護し、うるおいを保ちます

#### Customer text by language

##### English (`en`) — S SELECT Betamethasone SG Ointment 10g

**Name:** S SELECT Betamethasone SG Ointment 10g

**What it does:** A steroid ointment that calms skin inflammation — for eczema, dermatitis, heat rash, contact rash, itching, chilblains, insect bites and hives.

**Why it is good:** It contains betamethasone valerate 0.12%, a corticosteroid that calms skin inflammation. The ointment base is moisturizing, which suits dry, rough patches.

**Key features:**

- Active ingredient: betamethasone valerate 0.12% (a corticosteroid)
- Use: apply a suitable amount to the affected area once to several times a day
- Ointment type with a moisturizing base
- For external use only

**Best suited for:** Customers with eczema, dermatitis or itchy rashes, as described on the official label.

**Limitations:** From the official label: do NOT use if you are allergic to the ingredients. Do NOT apply to chickenpox, athlete's foot or ringworm, suppurating (pus-forming) areas, or around the eyes. Do not use over a wide area of the face, and do not use continuously for a long period. Consult a pharmacist or doctor first if you are pregnant, under treatment, or if the area is large or severely wet or eroded. Stop and consult if a fungal infection, acne or suppuration appears, or if there is no improvement after 5–6 days. Do not cover the area with airtight film.

**Say to the customer:** “This is a steroid ointment for eczema and itching. Put a thin layer on the skin, once to a few times a day. Please do not use it near the eyes, and please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Apply a suitable amount to the affected area once to several times a day. For external use only.

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 倍他米松SG软膏 10g

**Name:** S SELECT 倍他米松SG软膏 10g

**What it does:** 能镇静皮肤炎症的类固醇软膏——适用于湿疹、皮炎、痱子、接触性皮疹、瘙痒、冻疮、蚊虫叮咬和荨麻疹。

**Why it is good:** 有效成分戊酸倍他米松0.12%（皮质类固醇），可缓解皮肤炎症。软膏基质保湿性好，适合干燥粗糙的部位。

**Key features:**

- 有效成分：戊酸倍他米松0.12%（类固醇）
- 用法：每日1次至数次，取适量涂于患处
- 保湿型软膏基质
- 仅供外用

**Best suited for:** 有湿疹、皮炎、皮肤瘙痒困扰的顾客（以官方说明为准）。

**Limitations:** 官方注意事项：对成分过敏者请勿使用。水痘、脚气／癣、化脓部位、眼睛周围请勿涂抹。不要大面积涂于面部，不要长期连续使用。孕妇、正在接受治疗者、患处面积大或严重潮湿糜烂者，使用前请咨询药剂师或医生。出现真菌感染、痤疮或化脓，或使用5–6天仍无改善时，请停用并咨询。不要用不透气的薄膜密封患处。

**Say to the customer:** “这是治疗湿疹和瘙痒的类固醇软膏。每天1次到数次，薄薄地涂在皮肤上。请不要涂在眼睛周围，购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 每日1次至数次，取适量涂于患处。仅供外用。

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 倍他米松SG軟膏 10g

**Name:** S SELECT 倍他米松SG軟膏 10g

**What it does:** 能鎮靜皮膚炎症的類固醇軟膏——適用於濕疹、皮膚炎、痱子、接觸性皮疹、搔癢、凍瘡、蚊蟲叮咬和蕁麻疹。

**Why it is good:** 有效成分戊酸倍他米松0.12%（皮質類固醇），可緩解皮膚炎症。軟膏基質保濕性好，適合乾燥粗糙的部位。

**Key features:**

- 有效成分：戊酸倍他米松0.12%（類固醇）
- 用法：每日1次至數次，取適量塗於患處
- 保濕型軟膏基質
- 僅供外用

**Best suited for:** 有濕疹、皮膚炎、皮膚搔癢困擾的顧客（以官方說明為準）。

**Limitations:** 官方注意事項：對成分過敏者請勿使用。水痘、香港腳／癬、化膿部位、眼睛周圍請勿塗抹。不要大面積塗於臉部，不要長期連續使用。孕婦、正在接受治療者、患處面積大或嚴重潮濕糜爛者，使用前請諮詢藥劑師或醫生。出現黴菌感染、痤瘡或化膿，或使用5–6天仍無改善時，請停用並諮詢。不要用不透氣的薄膜密封患處。

**Say to the customer:** “這是治療濕疹和搔癢的類固醇軟膏。每天1次到數次，薄薄地塗在皮膚上。請不要塗在眼睛周圍，購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 每日1次至數次，取適量塗於患處。僅供外用。

##### Japanese (日本語) (`ja`) — エスセレクト ベタメタゾンSG軟膏 10g

**Name:** エスセレクト ベタメタゾンSG軟膏 10g

**What it does:** 皮膚の炎症を鎮めるステロイド軟膏です。湿疹、皮膚炎、あせも、かぶれ、かゆみ、しもやけ、虫さされ、じんましんに使います。

**Why it is good:** 有効成分ベタメタゾン吉草酸エステル0.12%（副腎皮質ステロイド）が皮膚の炎症を鎮めます。保湿力の高い軟膏タイプで、乾燥して荒れた部分にも向きます。

**Key features:**

- 有効成分：ベタメタゾン吉草酸エステル0.12%（ステロイド）
- 用法：1日1回〜数回、適量を患部に塗布
- 保湿力の高い軟膏タイプ
- 外用のみ

**Best suited for:** 公式表示にある湿疹・皮膚炎・かゆみでお困りの方に。

**Limitations:** 公式の注意事項：成分にアレルギーのある方は使用しないでください。水ぼうそう、水虫・たむし、化膿している部位、目の周囲には使えません。顔に広範囲に使わないでください。長期間続けて使わないでください。妊娠中の方、治療中の方、患部が広範囲の方や、ただれがひどい場合は使用前に薬剤師・医師に相談してください。真菌感染、にきび、化膿が現れた場合、または5〜6日使っても改善しない場合は使用を中止して相談してください。患部をラップ等で密封しないでください。

**Say to the customer:** 「こちらは湿疹・かゆみ用のステロイド軟膏です。1日1回〜数回、患部に薄く塗ってください。目の周りには使えません。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 1日1回〜数回、適量を患部に塗ってください。外用のみです。

### 5.3 薬日本堂 VC60000＆プラセンタ — `vc60000`

- **Japanese name:** 薬日本堂 VC60000＆プラセンタ
- **English name:** Yakunippondo VC60000 & Placenta (60 sticks)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 162g（2.7g×60包）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/vc60000-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** `vitC`, `spots`
- **Search keywords (`kw`):** vitamin c placenta supplement drink powder ビタミンC プラセンタ 维C 維生素C 胎盘素 胎盤素 汉方 漢方 サプリ 柑橘

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂のビタミンCサプリメント（粉末スティック）です。医薬品ではなく食品のため、承認された効能・効果はありません。1箱60包（1包2.7g）、1日2包目安で約30日分です。

**Why:** メーカーによると、2包でビタミンC 2,000mgを8種類のビタミンCで摂取できます（「60000」は1箱全体の総量）。「オーシャンプラセンタ」はサケ卵巣膜エキスで、哺乳動物由来ではありません。和柑橘風味で、香料は使っていません。

**Features:**

- メーカー表示：2包でビタミンC 2,000mg（8種類のビタミンC）
- 「オーシャンプラセンタ」はサケ卵巣膜エキス（メーカー表示の原料）
- 和漢素材8種（メーカー表示）：クコの実、小豆、ウコン、みかん（ヘスペリジン）、カルダモン、どくだみ、紫菊花、ハス胚芽
- ホワイトクルクミン、システインペプチド、シダエキスも配合（メーカー表示）
- アレルギー表示：オレンジ・さけを含む

**Best for:** 日本の漢方専門店ブランドの高用量ビタミンCサプリを、スティックで手軽に摂りたい方に。

**Limits / cautions:** 食品（サプリメント）であり医薬品ではないため、承認された効能・効果はありません。効果に関する記述はメーカーの説明です。治療中・妊娠中・授乳中の方は使用前に医師に相談してください。食物アレルギーの方は原材料を確認し、体に合わない場合は使用を中止してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Ocean placenta (salmon ovary membrane extract) — supports the skin's moisture and firmness, working with vitamin C for a healthy glow
- Goji berry — nourishes the body to support healthy-looking skin and eyes that get tired easily
- Turmeric and white curcumin — support the liver, especially on days you drink alcohol
- Cysteine peptide — helps keep skin looking clear and bright, together with vitamin C
- Adzuki, mikan (hesperidin) and cardamom — adzuki helps the body shift excess water to ease puffiness, hesperidin supports smooth blood flow, and cardamom supports digestion after meals
- Dokudami, purple chrysanthemum, lotus germ and fern extract — dokudami supports clear skin, purple chrysanthemum supports tired eyes, lotus germ supports a calm feeling, and fern extract is a plant extract that supports the skin alongside vitamin C

**Simplified Chinese (简体中文):**

- 海洋胎盘素（鲑鱼卵巢膜提取物）——帮助肌肤保持水分和弹性，与维生素C一起让肌肤更有光泽
- 枸杞——滋养身体，帮助肌肤健康有光泽，也呵护容易疲劳的眼睛
- 姜黄与白姜黄素——呵护肝脏，尤其是在饮酒的日子
- 半胱氨酸肽——与维生素C一起，帮助肌肤保持透亮、减少暗沉感
- 小豆、蜜柑（橙皮苷）与小豆蔻——小豆帮助身体排出多余水分、减轻浮肿感，橙皮苷帮助血液顺畅流动，小豆蔻帮助餐后消化
- 鱼腥草、紫菊花、莲子胚芽与蕨类提取物——鱼腥草帮助肌肤清爽干净，紫菊花呵护容易疲劳的眼睛，莲子胚芽帮助心情平静，蕨类提取物与维生素C一起呵护肌肤

**Traditional Chinese (繁體中文):**

- 海洋胎盤素（鮭魚卵巢膜萃取物）——幫助肌膚保持水分和彈性，與維生素C一起讓肌膚更有光澤
- 枸杞——滋養身體，幫助肌膚健康有光澤，也呵護容易疲勞的眼睛
- 薑黃與白薑黃素——呵護肝臟，尤其是在飲酒的日子
- 半胱胺酸肽——與維生素C一起，幫助肌膚保持透亮、減少暗沉感
- 小豆、蜜柑（橙皮苷）與小豆蔻——小豆幫助身體排出多餘水分、減輕浮腫感，橙皮苷幫助血液順暢流動，小豆蔻幫助餐後消化
- 魚腥草、紫菊花、蓮子胚芽與蕨類萃取物——魚腥草幫助肌膚清爽乾淨，紫菊花呵護容易疲勞的眼睛，蓮子胚芽幫助心情平靜，蕨類萃取物與維生素C一起呵護肌膚

**Japanese (日本語):**

- オーシャンプラセンタ（サケ卵巣膜エキス）— ビタミンCと一緒に、肌のうるおいとハリを支え、ツヤのある肌をサポートします
- クコの実 — 体を滋養し、健やかな肌と、疲れやすい目を支えます
- ウコン・ホワイトクルクミン — お酒を飲む日の肝臓を支えます
- システインペプチド — ビタミンCと一緒に、くすみの気にならない、明るくすっきりした肌を支えます
- 小豆、みかん（ヘスペリジン）、カルダモン — 小豆は余分な水分の巡りを助けてむくみ感をやわらげ、ヘスペリジンは血のめぐりを支え、カルダモンは食後の消化を助けます
- どくだみ、紫菊花、ハス胚芽、シダエキス — どくだみはすっきりした肌を、紫菊花は疲れやすい目を、ハス胚芽は穏やかな気持ちを支え、シダエキスはビタミンCと一緒に肌を支える植物エキスです

#### Customer text by language

##### English (`en`) — Yakunippondo VC60000 & Placenta (60 sticks)

**Name:** Yakunippondo VC60000 & Placenta (60 sticks)

**What it does:** A vitamin C powder for beauty and daily condition — 2 sticks give you a generous 2,000mg of vitamin C, blended with salmon placenta extract and Kampo-style herbs. It has a refreshing Japanese citrus flavour and is easy to keep up every day.

**Why it is good:** Made by Yakunippondo, a Japanese Kampo specialist shop — not just plain vitamin C, but vitamin C with placenta extract and herbs.

**Key features:**

- 2 sticks a day (about 30 days per box)
- Japanese citrus flavour powder sticks
- Contains salmon placenta extract

**Best suited for:** For people who care about their skin and want an easy daily vitamin C habit.

**Limitations:** Contains orange and salmon — please check if you have food allergies. If you are under medical treatment or pregnant/breastfeeding, consult a doctor before use.

**Say to the customer:** “This is a vitamin C powder from a Japanese Kampo shop. Two sticks a day give 2,000 milligrams of vitamin C, with salmon placenta extract and herbs. It tastes like Japanese citrus. It is a supplement, not a medicine.”

**Dose / how to use (`dose`):** 2 sticks a day — one box is about 30 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 VC60000＆胎盘素（60包）

**Name:** 药日本堂 VC60000＆胎盘素（60包）

**What it does:** 为美容和日常状态补充维生素C——每天2包即可摄取2,000mg维生素C，并配合鲑鱼胎盘素提取物和汉方草本成分。和风柑橘味，清爽好喝，适合每天坚持。

**Why it is good:** 由汉方专卖店药日本堂出品——不只是维生素C，还加入了胎盘素提取物和草本成分。

**Key features:**

- 每日2包（一盒约30天量）
- 和风柑橘味粉末条包
- 含鲑鱼胎盘素提取物

**Best suited for:** 适合在意肌肤状态、想轻松养成每日补充维生素C习惯的人。

**Limitations:** 含有橙子和鲑鱼，对食物过敏的人请先确认。正在接受治疗或怀孕、哺乳期的人，请先咨询医生。

**Say to the customer:** “这是日本汉方专卖店药日本堂的维生素C粉。每天2包有2,000毫克维生素C，还含有鲑鱼胎盘素提取物和草本成分。和风柑橘味。它是保健品，不是药品。”

**Dose / how to use (`dose`):** 每日2包 — 一盒约30天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 VC60000＆胎盤素（60包）

**Name:** 藥日本堂 VC60000＆胎盤素（60包）

**What it does:** 為美容與日常狀態補充維生素C——每天2包即可攝取2,000mg維生素C，並配合鮭魚胎盤素萃取物和漢方草本成分。和風柑橘味，清爽好喝，適合每天堅持。

**Why it is good:** 由漢方專賣店藥日本堂出品——不只是維生素C，還加入了胎盤素萃取物和草本成分。

**Key features:**

- 每日2包（一盒約30天量）
- 和風柑橘味粉末條包
- 含鮭魚胎盤素萃取物

**Best suited for:** 適合在意肌膚狀態、想輕鬆養成每日補充維生素C習慣的人。

**Limitations:** 含有橙子和鮭魚，對食物過敏的人請先確認。正在接受治療或懷孕、哺乳期的人，請先諮詢醫生。

**Say to the customer:** “這是日本漢方專賣店藥日本堂的維生素C粉。每天2包有2,000毫克維生素C，還含有鮭魚胎盤素萃取物和草本成分。和風柑橘味。它是保健品，不是藥品。”

**Dose / how to use (`dose`):** 每日2包 — 一盒約30天量。

##### Japanese (日本語) (`ja`) — 薬日本堂 VC60000＆プラセンタ（60包）

**Name:** 薬日本堂 VC60000＆プラセンタ（60包）

**What it does:** 美容と毎日のコンディションのために。1日2包でビタミンC 2,000mgを、サケ由来のプラセンタエキスや和漢素材と一緒に摂れる粉末スティックです。和柑橘風味で、毎日続けやすい味です。

**Why it is good:** 漢方専門店・薬日本堂の商品です。ビタミンCだけでなく、プラセンタエキスと和漢素材を合わせた処方です。

**Key features:**

- 1日2包目安（1箱約30日分）
- 和柑橘風味の粉末スティック
- サケ由来プラセンタエキス配合

**Best suited for:** お肌のことを考えていて、ビタミンCを手軽に毎日続けたい方に。

**Limitations:** オレンジ・さけを含みます。食物アレルギーの方はご確認ください。治療中・妊娠中・授乳中の方は、医師に相談してからお使いください。

**Say to the customer:** 「こちらは漢方専門店・薬日本堂のビタミンCパウダーです。1日2包でビタミンC 2,000mg、サケ由来のプラセンタエキスと和漢素材入りです。和柑橘の味で、医薬品ではなくサプリメントです。」

**Dose / how to use (`dose`):** 1日2包が目安です（1箱で約30日分）。

### 5.4 エスセレクト リポソーム型ビタミンCプラス — `lipo-vc`

- **Japanese name:** エスセレクト リポソーム型ビタミンCプラス
- **English name:** S SELECT Liposomal Vitamin C Plus (120 capsules)
- **Brand key:** `sselect`
- **Category:** `supplement`
- **Maker:** S SELECT エスセレクト
- **Size:** 120粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/lipo-vc-photo.jpg`
- **Tags:** `quality`
- **Concerns:** `vitC`
- **Search keywords (`kw`):** liposomal vitamin c capsule supplement リポソーム ビタミンC 脂质体 脂質體 维C 維生素C サプリ カプセル

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「エスセレクト」のビタミンCサプリメントです。栄養機能食品（ビタミンC）に該当します。120粒入り、1日4粒目安で約30日分です。

**Why:** ビタミンCの公式の栄養機能表示は「ビタミンCは、皮膚や粘膜の健康維持を助けるとともに、抗酸化作用を持つ栄養素です」。スギの説明では、リポソーム型・持続型・高濃度の3種のビタミンCを組み合わせています（メーカー説明）。

**Features:**

- 1日目安4粒でビタミンC 1,000mg
- 4粒あたり白金ナノコロイド100μgも配合
- リポソーム型・持続型・高濃度の3種のビタミンC（メーカー説明）
- 栄養機能食品（ビタミンC）／医薬品ではありません

**Best for:** 公式の栄養機能表示があるビタミンCサプリを、カプセルで手軽に摂りたい方に。

**Limits / cautions:** 表示上の注意：多く摂っても疾病が治癒したり健康が増進するものではありません。お子様は摂取を避けてください。1日の目安量を守ってください。栄養機能食品は消費者庁の個別審査を受けたものではありません。

#### Also in this product (`SUPPORTS`)

**English:**

- Liposomal vitamin C — vitamin C in liposome form; it helps maintain the health of the skin and mucous membranes and has antioxidant action
- Sustained-release vitamin C — releases its vitamin C gradually through the day, supporting skin and mucous membrane health with antioxidant action
- High-concentration vitamin C — tops up the daily total of vitamin C for skin health and antioxidant support
- Platinum nanocolloid — included for antioxidant support alongside the vitamin C

**Simplified Chinese (简体中文):**

- 脂质体型维生素C——脂质体形式的维生素C，有助于维持皮肤和黏膜健康，并具有抗氧化作用
- 缓释型维生素C——在一天中慢慢释放维生素C，帮助维持皮肤和黏膜健康，并具有抗氧化作用
- 高浓度型维生素C——补足每日的维生素C总量，帮助肌肤健康和抗氧化
- 铂纳米胶体——与维生素C一起，提供抗氧化方面的支持

**Traditional Chinese (繁體中文):**

- 脂質體型維生素C——脂質體形式的維生素C，有助於維持皮膚和黏膜健康，並具有抗氧化作用
- 緩釋型維生素C——在一天中慢慢釋放維生素C，幫助維持皮膚和黏膜健康，並具有抗氧化作用
- 高濃度型維生素C——補足每日的維生素C總量，幫助肌膚健康和抗氧化
- 鉑奈米膠體——與維生素C一起，提供抗氧化方面的支持

**Japanese (日本語):**

- リポソーム型ビタミンC — リポソームの形にしたビタミンCで、皮膚や粘膜の健康維持を助け、抗酸化作用を持ちます
- 持続型ビタミンC — ビタミンCをゆっくり放出し、皮膚や粘膜の健康維持と抗酸化を支えます
- 高濃度ビタミンC — 1日のビタミンC総量を補い、肌の健康と抗酸化を支えます
- 白金ナノコロイド — ビタミンCとともに、抗酸化を支えるために配合されています

#### Customer text by language

##### English (`en`) — S SELECT Liposomal Vitamin C Plus (120 capsules)

**Name:** S SELECT Liposomal Vitamin C Plus (120 capsules)

**What it does:** Vitamin C for healthy skin and everyday antioxidant support, in easy capsules that combine liposomal, sustained-release and high-concentration vitamin C. The official nutrient-function claim is: “Vitamin C is a nutrient that helps maintain the health of the skin and mucous membranes and has antioxidant action.”

**Why it is good:** The official nutrient-function claim for vitamin C is: “Vitamin C is a nutrient that helps maintain the health of the skin and mucous membranes and has antioxidant action.” Sugi describes the formula as combining three forms of vitamin C — liposomal, sustained-release and high-concentration (maker's description).

**Key features:**

- Daily guide: 4 capsules = vitamin C 1,000mg
- Also contains platinum nanocolloid 100μg per 4 capsules
- Three forms of vitamin C: liposomal + sustained-release + high-concentration (maker's description)
- Nutrient function food (vitamin C) — not a medicine

**Best suited for:** Customers who want a vitamin C supplement with an official nutrient-function claim, in easy capsule form.

**Limitations:** Keep to the daily guide amount — taking more does not cure disease or improve health further. Children should avoid this product.

**Say to the customer:** “This is Sugi's own vitamin C capsule. Four capsules a day give 1,000 milligrams of vitamin C. It combines liposomal and slow-release types. It is a supplement, not a medicine.”

**Dose / how to use (`dose`):** Take 4 capsules a day. (120 capsules is about 30 days.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 脂质体维生素C Plus（120粒）

**Name:** S SELECT 脂质体维生素C Plus（120粒）

**What it does:** 为肌肤健康和日常抗氧化补充维生素C，胶囊里结合了脂质体型、缓释型和高浓度型三种维生素C，服用方便。官方营养功能声称为：“维生素C是有助于维持皮肤和黏膜健康、并具有抗氧化作用的营养素。”

**Why it is good:** 维生素C的官方营养功能声称为：“维生素C是有助于维持皮肤和黏膜健康、并具有抗氧化作用的营养素。”据杉药局说明，本品结合了脂质体型、缓释型和高浓度型三种维生素C（厂家说明）。

**Key features:**

- 每日参考量4粒＝维生素C 1,000mg
- 每4粒另含铂纳米胶体100μg
- 脂质体型＋缓释型＋高浓度型三种维生素C（厂家说明）
- 营养功能食品（维生素C），不是药品

**Best suited for:** 想以胶囊形式方便补充维生素C、看重官方营养功能声称的顾客。

**Limitations:** 请遵守每日参考量——多吃并不能治愈疾病或进一步增进健康。儿童请勿食用。

**Say to the customer:** “这是杉药局自有品牌的维生素C胶囊。每天4粒有1,000毫克维生素C，结合了脂质体型和缓释型。它是保健品，不是药品。”

**Dose / how to use (`dose`):** 每日4粒。（120粒约30天量。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 脂質體維生素C Plus（120粒）

**Name:** S SELECT 脂質體維生素C Plus（120粒）

**What it does:** 為肌膚健康和日常抗氧化補充維生素C，膠囊裡結合了脂質體型、緩釋型和高濃度型三種維生素C，服用方便。官方營養功能聲稱為：「維生素C是有助於維持皮膚和黏膜健康、並具有抗氧化作用的營養素。」

**Why it is good:** 維生素C的官方營養功能聲稱為：「維生素C是有助於維持皮膚和黏膜健康、並具有抗氧化作用的營養素。」據杉藥局說明，本品結合了脂質體型、緩釋型和高濃度型三種維生素C（廠家說明）。

**Key features:**

- 每日參考量4粒＝維生素C 1,000mg
- 每4粒另含鉑奈米膠體100μg
- 脂質體型＋緩釋型＋高濃度型三種維生素C（廠家說明）
- 營養功能食品（維生素C），不是藥品

**Best suited for:** 想以膠囊形式方便補充維生素C、看重官方營養功能聲稱的顧客。

**Limitations:** 請遵守每日參考量——多吃並不能治癒疾病或進一步增進健康。兒童請勿食用。

**Say to the customer:** “這是杉藥局自有品牌的維生素C膠囊。每天4粒有1,000毫克維生素C，結合了脂質體型和緩釋型。它是保健品，不是藥品。”

**Dose / how to use (`dose`):** 每日4粒。（120粒約30天量。）

##### Japanese (日本語) (`ja`) — エスセレクト リポソーム型ビタミンCプラス（120粒）

**Name:** エスセレクト リポソーム型ビタミンCプラス（120粒）

**What it does:** 肌や粘膜の健康と抗酸化のためのビタミンCを、リポソーム型・持続型・高濃度の3種を組み合わせたカプセルで手軽に。栄養機能表示は「ビタミンCは、皮膚や粘膜の健康維持を助けるとともに、抗酸化作用を持つ栄養素です」です。

**Why it is good:** ビタミンCの公式の栄養機能表示は「ビタミンCは、皮膚や粘膜の健康維持を助けるとともに、抗酸化作用を持つ栄養素です」。スギの説明では、リポソーム型・持続型・高濃度の3種のビタミンCを組み合わせています（メーカー説明）。

**Key features:**

- 1日目安4粒でビタミンC 1,000mg
- 4粒あたり白金ナノコロイド100μgも配合
- リポソーム型・持続型・高濃度の3種のビタミンC（メーカー説明）
- 栄養機能食品（ビタミンC）／医薬品ではありません

**Best suited for:** 公式の栄養機能表示があるビタミンCサプリを、カプセルで手軽に摂りたい方に。

**Limitations:** 1日の目安量を守ってください。多く摂っても疾病が治癒したり健康が増進するものではありません。お子様は摂取を避けてください。

**Say to the customer:** 「こちらはスギ薬局のプライベートブランドのビタミンCです。1日4粒でビタミンC 1,000mg。リポソーム型と持続型を組み合わせています。医薬品ではなくサプリメントです。」

**Dose / how to use (`dose`):** 1日4粒が目安です。（120粒で約30日分です。）

### 5.5 エスセレクト キュアティホワイトプレミアム — `curety`

- **Japanese name:** エスセレクト キュアティホワイトプレミアム
- **English name:** S SELECT Curety White PREMIUM (240 tablets)
- **Brand key:** `sselect`
- **Category:** `medicine`
- **Maker:** S SELECT エスセレクト
- **Size:** 240錠（成人60日分）
- **OTC classification:** 第3類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/curety-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `spots`, `vitC`
- **Search keywords (`kw`):** curety white spots freckles cysteine vitamin c 美白 しみ シミ そばかす 色斑 雀斑 斑 システイン

#### Staff-only detail (Japanese)

**What it is:** 小林薬品工業の第3類医薬品です（エスセレクト）。公式の効能・効果は、しみ・そばかす・日やけやかぶれによる色素沈着の緩和、肉体疲労時・妊娠授乳期・病中病後の体力低下時・老年期のビタミンC補給、歯ぐきからの出血・鼻出血の予防です。

**Why:** 1日量4錠中にL-システイン240mgとビタミンC 1,000mgを配合し、ビタミンEやB群も含んだ、内側から色素沈着に働きかける処方です。1日2回2錠で、成人60日分の大容量です。

**Features:**

- 4錠（成人1日量）中：L-システイン240mg、ビタミンC 1,000mg
- 天然型ビタミンE（d-α-トコフェロールコハク酸エステル）50mg、ビタミンB2 6mg、B6 12mg
- ニコチン酸アミド60mg、ビオチン0.5mg、パントテン酸カルシウム30mg
- 用法・用量：成人（15歳以上）1回2錠・1日2回（朝夕）／7〜14歳 1回1錠・1日2回／7歳未満は服用しない

**Best for:** しみ・そばかす・日やけによる色素沈着が気になり、塗り薬ではなく飲むタイプのお薬を探している方に。

**Limits / cautions:** 公式の注意事項：治療中の方、薬でアレルギーを起こしたことがある方は使用前に医師・薬剤師に相談してください。発疹・かゆみ、吐き気・嘔吐、胃の不快感・腹痛が出た場合は使用を中止して相談してください。約1ヶ月使っても改善しない場合は中止し相談してください。また、生理が予定より早く来たり、経血量がやや多くなることがあると表示されています。

#### Also in this product (`SUPPORTS`)

**English:**

- L-cysteine 240mg (in the daily 4 tablets) — works from inside on melanin and the skin's turnover, helping to relieve spots and freckles
- Vitamin C 1,000mg — suppresses melanin production to relieve pigmentation, and helps prevent gum bleeding and nosebleeds
- Natural vitamin E 50mg — promotes blood flow, supporting the skin's healthy turnover
- Vitamin B2 6mg — supports healthy skin and mucous membranes
- Vitamin B6 12mg — supports healthy skin and normal metabolism
- Nicotinamide 60mg — supports healthy skin and mucous membranes
- Biotin 0.5mg — supports healthy skin and mucous membranes
- Calcium pantothenate 30mg — supports healthy skin and mucous membranes

**Simplified Chinese (简体中文):**

- L-半胱氨酸240mg（每日4片中）——从体内作用于黑色素和肌肤代谢，帮助缓解色斑和雀斑
- 维生素C 1,000mg——抑制黑色素生成，缓解色素沉着，并帮助预防牙龈出血和鼻出血
- 天然型维生素E 50mg——促进血液循环，帮助肌肤健康代谢
- 维生素B2 6mg——帮助维持皮肤和黏膜健康
- 维生素B6 12mg——帮助维持皮肤健康和正常代谢
- 烟酰胺60mg——帮助维持皮肤和黏膜健康
- 生物素0.5mg——帮助维持皮肤和黏膜健康
- 泛酸钙30mg——帮助维持皮肤和黏膜健康

**Traditional Chinese (繁體中文):**

- L-半胱氨酸240mg（每日4片中）——從體內作用於黑色素和肌膚代謝，幫助緩解色斑和雀斑
- 維生素C 1,000mg——抑制黑色素生成，緩解色素沉著，並幫助預防牙齦出血和鼻出血
- 天然型維生素E 50mg——促進血液循環，幫助肌膚健康代謝
- 維生素B2 6mg——幫助維持皮膚和黏膜健康
- 維生素B6 12mg——幫助維持皮膚健康和正常代謝
- 菸鹼醯胺60mg——幫助維持皮膚和黏膜健康
- 生物素0.5mg——幫助維持皮膚和黏膜健康
- 泛酸鈣30mg——幫助維持皮膚和黏膜健康

**Japanese (日本語):**

- L-システイン240mg（1日量4錠中） — メラニンと肌のターンオーバーに内側から働き、しみ・そばかすを緩和します
- ビタミンC 1,000mg — メラニンの生成を抑えて色素沈着を緩和し、歯ぐきからの出血・鼻出血の予防を助けます
- 天然型ビタミンE 50mg — 血行を促し、肌の健やかなターンオーバーを支えます
- ビタミンB2 6mg — 皮膚や粘膜の健康維持を支えます
- ビタミンB6 12mg — 皮膚の健康と正常な代謝を支えます
- ニコチン酸アミド60mg — 皮膚や粘膜の健康維持を支えます
- ビオチン0.5mg — 皮膚や粘膜の健康維持を支えます
- パントテン酸カルシウム30mg — 皮膚や粘膜の健康維持を支えます

#### Customer text by language

##### English (`en`) — S SELECT Curety White PREMIUM (240 tablets)

**Name:** S SELECT Curety White PREMIUM (240 tablets)

**What it does:** Works from inside the body to relieve spots, freckles and pigmentation from sunburn or rashes. It also supplies vitamin C when the body is tired, recovering from illness, in pregnancy/breastfeeding or in old age, and helps prevent gum bleeding and nosebleeds.

**Why it is good:** Each daily dose of 4 tablets gives L-cysteine 240mg and vitamin C 1,000mg, plus vitamin E and B vitamins — a formula aimed at pigmentation from inside the body. Only 2 tablets twice a day, and one bottle lasts an adult about 60 days.

**Key features:**

- Per 4 tablets (adult daily amount): L-cysteine 240mg, vitamin C 1,000mg
- Natural vitamin E (d-α-tocopherol succinate) 50mg, vitamin B2 6mg, vitamin B6 12mg
- Nicotinamide 60mg, biotin 0.5mg, calcium pantothenate 30mg
- Dosage: 15+ — 2 tablets twice a day (morning & evening); 7–14 — 1 tablet twice a day; under 7 — do not use

**Best suited for:** Customers concerned about spots, freckles or sun pigmentation who want an oral Japanese medicine rather than a cream.

**Limitations:** From the official label: consult a doctor or pharmacist before use if you are under treatment or have a drug-allergy history. Stop and consult if rash or itching, nausea or vomiting, stomach discomfort or abdominal pain appears. If there is no improvement after about 1 month, stop and consult. The label also notes menstruation may come slightly early or be slightly heavier.

**Say to the customer:** “This is a Japanese medicine for dark spots and freckles. It has L-cysteine and vitamin C. Take 2 tablets in the morning and 2 in the evening. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Age 15 and over: 2 tablets, twice a day (morning and evening). Age 7–14: 1 tablet, twice a day. Under 7: do not use. (One bottle is about 60 days for an adult.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT Curety White PREMIUM（240片）

**Name:** S SELECT Curety White PREMIUM（240片）

**What it does:** 从体内调理，缓解色斑、雀斑以及日晒、皮疹引起的色素沉着。还能在身体疲劳、病后恢复期、怀孕哺乳期和老年期补充维生素C，并帮助预防牙龈出血和鼻出血。

**Why it is good:** 每日量4片含L-半胱氨酸240mg和维生素C 1,000mg，另含维生素E和B族维生素，从体内调理色素沉着。每天只需早晚各2片，一瓶成人约可服用60天。

**Key features:**

- 每4片（成人1日量）：L-半胱氨酸240mg、维生素C 1,000mg
- 天然维生素E（d-α-生育酚琥珀酸酯）50mg、维生素B2 6mg、B6 12mg
- 烟酰胺60mg、生物素0.5mg、泛酸钙30mg
- 用法用量：15岁以上 每次2片、每日2次（早晚）；7–14岁 每次1片、每日2次；7岁以下请勿服用

**Best suited for:** 在意色斑、雀斑或日晒色素沉着、想用口服药而非外用霜的顾客。

**Limitations:** 官方注意事项：正在接受治疗或有药物过敏史的人，使用前请咨询医生或药剂师。出现皮疹／瘙痒、恶心呕吐、胃部不适或腹痛时，请停用并咨询。服用约1个月仍无改善，请停用并咨询。标签另提示：月经可能稍提前或经量稍增多。

**Say to the customer:** “这是日本治疗色斑和雀斑的药。含有L-半胱氨酸和维生素C。早上和晚上各吃2片。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 15岁以上：每次2片、每日2次（早晚）。7–14岁：每次1片、每日2次。7岁以下请勿服用。（一瓶成人约60天量。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT Curety White PREMIUM（240片）

**Name:** S SELECT Curety White PREMIUM（240片）

**What it does:** 從體內調理，緩解色斑、雀斑以及日曬、皮疹引起的色素沉著。還能在身體疲勞、病後恢復期、懷孕哺乳期和老年期補充維生素C，並幫助預防牙齦出血和鼻出血。

**Why it is good:** 每日量4片含L-半胱氨酸240mg和維生素C 1,000mg，另含維生素E和B族維生素，從體內調理色素沉著。每天只需早晚各2片，一瓶成人約可服用60天。

**Key features:**

- 每4片（成人1日量）：L-半胱氨酸240mg、維生素C 1,000mg
- 天然維生素E（d-α-生育酚琥珀酸酯）50mg、維生素B2 6mg、B6 12mg
- 菸鹼醯胺60mg、生物素0.5mg、泛酸鈣30mg
- 用法用量：15歲以上 每次2片、每日2次（早晚）；7–14歲 每次1片、每日2次；7歲以下請勿服用

**Best suited for:** 在意色斑、雀斑或日曬色素沉著、想用口服藥而非外用霜的顧客。

**Limitations:** 官方注意事項：正在接受治療或有藥物過敏史的人，使用前請諮詢醫生或藥劑師。出現皮疹／搔癢、噁心嘔吐、胃部不適或腹痛時，請停用並諮詢。服用約1個月仍無改善，請停用並諮詢。標籤另提示：月經可能稍提前或經量稍增多。

**Say to the customer:** “這是日本治療色斑和雀斑的藥。含有L-半胱氨酸和維生素C。早上和晚上各吃2片。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 15歲以上：每次2片、每日2次（早晚）。7–14歲：每次1片、每日2次。7歲以下請勿服用。（一瓶成人約60天量。）

##### Japanese (日本語) (`ja`) — エスセレクト キュアティホワイトプレミアム（240錠）

**Name:** エスセレクト キュアティホワイトプレミアム（240錠）

**What it does:** 体の内側から、しみ・そばかす・日やけやかぶれによる色素沈着を緩和します。肉体疲労時、病中病後の体力低下時、妊娠授乳期、老年期のビタミンC補給にも。歯ぐきからの出血や鼻出血の予防にも使われます。

**Why it is good:** 1日量4錠中にL-システイン240mgとビタミンC 1,000mgを配合し、ビタミンEやB群も含んだ、内側から色素沈着に働きかける処方です。1日2回2錠で、成人60日分の大容量です。

**Key features:**

- 4錠（成人1日量）中：L-システイン240mg、ビタミンC 1,000mg
- 天然型ビタミンE（d-α-トコフェロールコハク酸エステル）50mg、ビタミンB2 6mg、B6 12mg
- ニコチン酸アミド60mg、ビオチン0.5mg、パントテン酸カルシウム30mg
- 用法・用量：成人（15歳以上）1回2錠・1日2回（朝夕）／7〜14歳 1回1錠・1日2回／7歳未満は服用しない

**Best suited for:** しみ・そばかす・日やけによる色素沈着が気になり、塗り薬ではなく飲むタイプのお薬を探している方に。

**Limitations:** 公式の注意事項：治療中の方、薬でアレルギーを起こしたことがある方は使用前に医師・薬剤師に相談してください。発疹・かゆみ、吐き気・嘔吐、胃の不快感・腹痛が出た場合は使用を中止して相談してください。約1ヶ月使っても改善しない場合は中止し相談してください。また、生理が予定より早く来たり、経血量がやや多くなることがあると表示されています。

**Say to the customer:** 「こちらはしみ・そばかすのお薬です。L-システインとビタミンC配合で、朝と夜に2錠ずつ飲みます。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 15歳以上：1回2錠・1日2回（朝・夕）。7〜14歳：1回1錠・1日2回。7歳未満は服用しないでください。（1本で成人約60日分です。）

### 5.6 THE PPT セカンドインパクト プレミアムリペア ケラックス シャンプー — `ppt-shampoo`

- **Japanese name:** THE PPT セカンドインパクト プレミアムリペア ケラックス シャンプー
- **English name:** THE PPT SECOND IMPACT Premium Repair Kerax Shampoo
- **Brand key:** `ppt`
- **Category:** `hair`
- **Maker:** Bottle Works
- **Size:** 380mL
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/ppt-photo.jpg`
- **Official source recorded in the Space:** https://second-impact.jp/
- **Tags:** `effect`, `quality`
- **Concerns:** `damagedHair`, `frizz`, `dryHair`
- **Search keywords (`kw`):** ppt keratin shampoo damage repair salon ケラチン 角蛋白 洗发 洗髮 洗髮精 シャンプー ダメージ うねり

#### Staff-only detail (Japanese)

**What it is:** ボトルワークスの、PPT（ケラチン）に特化したサロン系の補修シャンプーです。380mL。メーカーは浮き毛・うねり・広がりが気になる髪向けとしています。

**Why:** メーカーによると、6種類のPPTケラチンを配合し、洗浄成分そのものであるココイル加水分解ケラチンK（羊毛）が成分表示の2番目に来る高濃度PPT処方です。とろみのあるジェル状テクスチャーで、フローラルオリエンタルの香りです。

**Features:**

- 6種類のPPTケラチン配合（メーカー表示）
- 洗浄成分ココイル加水分解ケラチンK（羊毛）が全成分の2番目 — 高濃度PPT処方（メーカー表示）
- 全成分はメーカーが公開（香料・フェノキシエタノール含有）
- とろみのあるジェル状テクスチャー／フローラルオリエンタルの香り
- 浮き毛・うねり・広がり対策をうたう（メーカー表示）

**Best for:** カラーやパーマで傷んだ髪、うねり・浮き毛・広がりが気になる方、サロン系シャンプーが好きな方に。

**Limits / cautions:** 化粧品の一般的な注意：赤み・はれ・かゆみ・刺激が出たら使用を中止してください。傷や湿疹のある部位には使えません。目に入ったらすぐに洗い流してください。香りがあるため、無香料希望の方には向きません。

#### Also in this product (`SUPPORTS`)

**English:**

- Keratin PPTs, 6 kinds — keratin is the protein hair itself is made of; the PPTs repair damaged hair from inside and help tame waviness and spreading
- Cocoyl hydrolyzed keratin K (wool) — the cleansing ingredient itself is keratin, so it washes the hair while caring for damage instead of stripping it

**Simplified Chinese (简体中文):**

- 角蛋白PPT（6种）——角蛋白是头发本身的蛋白质，PPT从内部修护受损发质，帮助改善波浪和蓬松扩张
- 椰油酰水解角蛋白K（羊毛）——清洁成分本身就是角蛋白，洗发的同时护理受损，而不是剥夺头发

**Traditional Chinese (繁體中文):**

- 角蛋白PPT（6種）——角蛋白是頭髮本身的蛋白質，PPT從內部修護受損髮質，幫助改善波浪和蓬鬆擴張
- 椰油醯水解角蛋白K（羊毛）——清潔成分本身就是角蛋白，洗髮的同時護理受損，而不是剝奪頭髮

**Japanese (日本語):**

- PPTケラチン6種 — ケラチンは髪そのもののたんぱく質です。PPTが傷んだ髪を内側から補修し、うねりや広がりを抑えるのを助けます
- ココイル加水分解ケラチンK（羊毛） — 洗浄成分そのものがケラチンなので、髪をきしませず、洗いながらダメージをケアします

#### Customer text by language

##### English (`en`) — THE PPT SECOND IMPACT Premium Repair Kerax Shampoo

**Name:** THE PPT SECOND IMPACT Premium Repair Kerax Shampoo

**What it does:** A salon-style repair shampoo built on keratin — the protein hair itself is made of. Even the cleansing ingredient is keratin, so it cares for damage while you wash. Made for hair that is wavy, flyaway or spreads out with too much volume.

**Why it is good:** According to the maker, it contains 6 kinds of PPT keratin, and the cleansing ingredient itself — cocoyl hydrolyzed keratin K (wool) — is second in the ingredient list, which is unusual for a shampoo. It has a thick, gel-like texture and a floral-oriental fragrance.

**Key features:**

- 6 kinds of PPT keratin (maker-stated)
- Cleansing ingredient cocoyl hydrolyzed keratin K (wool) is 2nd in the ingredient list — a high-PPT positioning (maker-stated)
- Full ingredient list published by the maker (contains fragrance and phenoxyethanol)
- Thick gel-like texture; floral-oriental fragrance
- Targets flyaway hair, waviness and spreading / volume (maker-stated)

**Best suited for:** Damaged, coloured or permed hair; customers whose hair is wavy, flyaway or spreads out; fans of salon-quality shampoo.

**Limitations:** Standard cosmetic cautions: stop use if redness, swelling, itching or irritation appears; do not use on wounds or eczema; if it gets in your eyes, rinse immediately. It is fragranced, so it is not for fragrance-free requests.

**Say to the customer:** “This shampoo is made with keratin, the protein of hair itself. Even the washing ingredient is keratin, so it cares for damage while you wash. It is good for frizzy, wavy hair. It smells floral.”

**Dose / how to use (`dose`):** Use as your regular shampoo: work the thick gel into a lather, wash hair and scalp, and rinse well.

##### Simplified Chinese (简体中文) (`sc`) — THE PPT SECOND IMPACT 高端修护角蛋白洗发水

**Name:** THE PPT SECOND IMPACT 高端修护角蛋白洗发水

**What it does:** 以角蛋白为核心的沙龙级修护洗发水——角蛋白正是头发本身的蛋白质。连清洁成分都是角蛋白，一边洗一边护理受损。适合波浪、毛躁飞翘、容易蓬松扩张的头发。

**Why it is good:** 据厂家说明，本品含有6种PPT角蛋白，连清洁成分本身——椰油酰水解角蛋白K（羊毛）——都排在成分表第2位，这在洗发水中很少见。质地为浓稠的凝胶状，带有花香东方调香气。

**Key features:**

- 含6种PPT角蛋白（厂家说明）
- 清洁成分椰油酰水解角蛋白K（羊毛）位列成分表第2位 — 高浓度PPT定位（厂家说明）
- 厂家公开完整成分表（含香料和苯氧乙醇）
- 浓稠凝胶质地；花香东方调
- 针对飞翘、波浪、蓬松扩张（厂家说明）

**Best suited for:** 染烫受损的头发；在意头发波浪、毛躁、蓬松的顾客；喜欢沙龙级洗发水的顾客。

**Limitations:** 化妆品通用注意事项：出现发红、肿胀、瘙痒或刺激时请停用；伤口或湿疹部位请勿使用；如不慎入眼请立即冲洗。含有香料，不适合想要无香料的顾客。

**Say to the customer:** “这款洗发水用了角蛋白，就是头发本身的蛋白质。连清洁成分都是角蛋白，一边洗一边修护受损。适合毛躁、容易蓬松的头发。味道是花香调。”

**Dose / how to use (`dose`):** 像平时的洗发水一样使用：将浓稠的凝胶揉出泡沫，清洗头发和头皮后冲洗干净。

##### Traditional Chinese (繁體中文) (`tc`) — THE PPT SECOND IMPACT 高端修護角蛋白洗髮精

**Name:** THE PPT SECOND IMPACT 高端修護角蛋白洗髮精

**What it does:** 以角蛋白為核心的沙龍級修護洗髮精——角蛋白正是頭髮本身的蛋白質。連清潔成分都是角蛋白，一邊洗一邊護理受損。適合波浪、毛躁飛翹、容易蓬鬆擴張的頭髮。

**Why it is good:** 據廠家說明，本品含有6種PPT角蛋白，連清潔成分本身——椰油醯水解角蛋白K（羊毛）——都排在成分表第2位，這在洗髮精中很少見。質地為濃稠的凝膠狀，帶有花香東方調香氣。

**Key features:**

- 含6種PPT角蛋白（廠家說明）
- 清潔成分椰油醯水解角蛋白K（羊毛）位列成分表第2位 — 高濃度PPT定位（廠家說明）
- 廠家公開完整成分表（含香料和苯氧乙醇）
- 濃稠凝膠質地；花香東方調
- 針對飛翹、波浪、蓬鬆擴張（廠家說明）

**Best suited for:** 染燙受損的頭髮；在意頭髮波浪、毛躁、蓬鬆的顧客；喜歡沙龍級洗髮精的顧客。

**Limitations:** 化妝品通用注意事項：出現發紅、腫脹、搔癢或刺激時請停用；傷口或濕疹部位請勿使用；如不慎入眼請立即沖洗。含有香料，不適合想要無香料的顧客。

**Say to the customer:** “這款洗髮精用了角蛋白，就是頭髮本身的蛋白質。連清潔成分都是角蛋白，一邊洗一邊修護受損。適合毛躁、容易蓬鬆的頭髮。味道是花香調。”

**Dose / how to use (`dose`):** 像平時的洗髮精一樣使用：將濃稠的凝膠揉出泡沫，清洗頭髮和頭皮後沖洗乾淨。

##### Japanese (日本語) (`ja`) — THE PPT SECOND IMPACT プレミアムリペア ケラックス シャンプー

**Name:** THE PPT SECOND IMPACT プレミアムリペア ケラックス シャンプー

**What it does:** 髪そのもののたんぱく質「ケラチン」に特化した、サロン系の補修シャンプーです。洗う成分自体がケラチンなので、洗いながらダメージをケアします。うねり・浮き毛・広がりが気になる髪向けです。

**Why it is good:** メーカーによると、6種類のPPTケラチンを配合し、洗浄成分そのものであるココイル加水分解ケラチンK（羊毛）が成分表示の2番目に来る高濃度PPT処方です。とろみのあるジェル状テクスチャーで、フローラルオリエンタルの香りです。

**Key features:**

- 6種類のPPTケラチン配合（メーカー表示）
- 洗浄成分ココイル加水分解ケラチンK（羊毛）が全成分の2番目 — 高濃度PPT処方（メーカー表示）
- 全成分はメーカーが公開（香料・フェノキシエタノール含有）
- とろみのあるジェル状テクスチャー／フローラルオリエンタルの香り
- 浮き毛・うねり・広がり対策をうたう（メーカー表示）

**Best suited for:** カラーやパーマで傷んだ髪、うねり・浮き毛・広がりが気になる方、サロン系シャンプーが好きな方に。

**Limitations:** 化粧品の一般的な注意：赤み・はれ・かゆみ・刺激が出たら使用を中止してください。傷や湿疹のある部位には使えません。目に入ったらすぐに洗い流してください。香りがあるため、無香料希望の方には向きません。

**Say to the customer:** 「こちらはケラチン配合のシャンプーです。洗う成分自体がケラチンなので、洗いながらダメージを補修します。うねりや広がりが気になる髪におすすめです。フローラルの香りです。」

**Dose / how to use (`dose`):** いつものシャンプーと同じように使います。とろみのあるジェルを泡立て、髪と頭皮を洗ってよくすすいでください。

### 5.7 コンドロイチンZS錠 — `chondroitin`

- **Japanese name:** コンドロイチンZS錠
- **English name:** Chondroitin ZS Tablets (270 tablets)
- **Brand key:** `zeria`
- **Category:** `medicine`
- **Maker:** Zeria ゼリア新薬
- **Size:** 270錠（45日分）
- **OTC classification:** 第3類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/chondroitin-photo.jpg`
- **Official source recorded in the Space:** https://www.zs1560.jp/
- **Tags:** `effect`
- **Concerns:** `joints`
- **Search keywords (`kw`):** chondroitin joint pain back pain neuralgia 软骨素 軟骨素 関節 腰痛 神経痛 zs ゼリア

#### Staff-only detail (Japanese)

**What it is:** ゼリア新薬の第3類医薬品です。公式の効能・効果は、関節痛、神経痛、腰痛、肩関節周囲炎（五十肩）、神経性難聴、音響外傷性難聴、疲労回復です。

**Why:** 1日量6錠でコンドロイチン硫酸エステルナトリウム1,560mgを摂取できるのが特徴です。270錠で45日分です。

**Features:**

- 有効成分：コンドロイチン硫酸エステルナトリウム 1,560mg（1日量6錠中／1錠260mg）
- 用法・用量：1回2錠・1日3回、食前または食後に服用
- 錠剤がのどに張り付くことがあるため、水分を多めに摂って服用
- 270錠＝45日分

**Best for:** 公式表示にある関節痛・腰痛・神経痛・五十肩でお困りの方に。

**Limits / cautions:** 公式の注意事項：お子様には服用させないでください。治療中の方、薬でアレルギーを起こしたことがある方は使用前に医師・薬剤師に相談してください。発疹・発赤、かゆみ、下痢、吐き気、胃の不快感が出た場合は使用を中止して相談してください。1ヶ月使っても改善しない場合は中止し、医師・薬剤師に相談してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Chondroitin sulfate sodium 1,560mg per day (260mg per tablet) — a component found in cartilage; it helps relieve joint pain, lower back pain, neuralgia and frozen shoulder, and supports recovery from fatigue

**Simplified Chinese (简体中文):**

- 硫酸软骨素钠 每日1,560mg（每片260mg）——软骨中也含有的成分，帮助缓解关节痛、腰痛、神经痛和肩周炎，并帮助疲劳恢复

**Traditional Chinese (繁體中文):**

- 硫酸軟骨素鈉 每日1,560mg（每片260mg）——軟骨中也含有的成分，幫助緩解關節痛、腰痛、神經痛和肩周炎，並幫助疲勞恢復

**Japanese (日本語):**

- コンドロイチン硫酸エステルナトリウム 1日量1,560mg（1錠260mg） — 軟骨にも含まれる成分で、関節痛・腰痛・神経痛・五十肩をやわらげ、疲労回復を助けます

#### Customer text by language

##### English (`en`) — Chondroitin ZS Tablets (270 tablets)

**Name:** Chondroitin ZS Tablets (270 tablets)

**What it does:** For joint pain, lower back pain, neuralgia and frozen shoulder: a full 1,560mg of chondroitin a day, in a medicine also used for recovery from fatigue.

**Why it is good:** Each daily dose of 6 tablets provides 1,560mg of chondroitin sulfate sodium — the full daily amount is this product's main feature. One bottle of 270 tablets lasts 45 days.

**Key features:**

- Active ingredient: chondroitin sulfate sodium 1,560mg per daily 6 tablets (260mg per tablet)
- Dosage: 2 tablets, 3 times a day, before or after meals
- Take with plenty of water — the tablets may stick in the throat
- 270 tablets = 45 days

**Best suited for:** Customers with joint pain, lower back pain, neuralgia or a frozen shoulder, as described on the official label.

**Limitations:** From the official label: do NOT give to children. Consult a doctor or pharmacist before use if you are under treatment or have a drug-allergy history. Stop and consult if rash or redness, itching, diarrhoea, nausea or stomach discomfort appears. If there is no improvement after 1 month, stop and consult.

**Say to the customer:** “This is a Japanese medicine for joint pain and back pain. It has 1,560 milligrams of chondroitin per day. Take 2 tablets, three times a day, with plenty of water. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Take 2 tablets, 3 times a day, before or after meals, with plenty of water. (270 tablets = 45 days.) Do not give to children.

##### Simplified Chinese (简体中文) (`sc`) — 软骨素ZS片（270片）

**Name:** 软骨素ZS片（270片）

**What it does:** 针对关节痛、腰痛、神经痛和肩周炎：每天足量摄取软骨素1,560mg，也可用于疲劳恢复。

**Why it is good:** 每日6片可摄取硫酸软骨素钠1,560mg，含量充足是本品的主要特点。一瓶270片为45天量。

**Key features:**

- 有效成分：硫酸软骨素钠 每日6片1,560mg（每片260mg）
- 用法用量：每次2片、每日3次，饭前或饭后服用
- 请多喝水送服，药片可能会粘在喉咙
- 270片＝45天量

**Best suited for:** 有关节痛、腰痛、神经痛或肩周炎困扰的顾客（以官方说明为准）。

**Limitations:** 官方注意事项：请勿给儿童服用。正在接受治疗或有药物过敏史的人，使用前请咨询医生或药剂师。出现皮疹／发红、瘙痒、腹泻、恶心或胃部不适时，请停用并咨询。服用1个月仍无改善，请停用并咨询医生或药剂师。

**Say to the customer:** “这是日本治疗关节痛和腰痛的药。每天含软骨素1,560毫克。每次2片、每天3次，多喝水送服。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 每次2片、每日3次，饭前或饭后服用，请多喝水送服。（270片＝45天量。）请勿给儿童服用。

##### Traditional Chinese (繁體中文) (`tc`) — 軟骨素ZS片（270片）

**Name:** 軟骨素ZS片（270片）

**What it does:** 針對關節痛、腰痛、神經痛和肩周炎：每天足量攝取軟骨素1,560mg，也可用於疲勞恢復。

**Why it is good:** 每日6片可攝取硫酸軟骨素鈉1,560mg，含量充足是本品的主要特點。一瓶270片為45天量。

**Key features:**

- 有效成分：硫酸軟骨素鈉 每日6片1,560mg（每片260mg）
- 用法用量：每次2片、每日3次，飯前或飯後服用
- 請多喝水送服，藥片可能會黏在喉嚨
- 270片＝45天量

**Best suited for:** 有關節痛、腰痛、神經痛或肩周炎困擾的顧客（以官方說明為準）。

**Limitations:** 官方注意事項：請勿給兒童服用。正在接受治療或有藥物過敏史的人，使用前請諮詢醫生或藥劑師。出現皮疹／發紅、搔癢、腹瀉、噁心或胃部不適時，請停用並諮詢。服用1個月仍無改善，請停用並諮詢醫生或藥劑師。

**Say to the customer:** “這是日本治療關節痛和腰痛的藥。每天含軟骨素1,560毫克。每次2片、每天3次，多喝水送服。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 每次2片、每日3次，飯前或飯後服用，請多喝水送服。（270片＝45天量。）請勿給兒童服用。

##### Japanese (日本語) (`ja`) — コンドロイチンZS錠（270錠）

**Name:** コンドロイチンZS錠（270錠）

**What it does:** 関節痛・腰痛・神経痛・五十肩のために。1日にコンドロイチン1,560mgをしっかり摂れるお薬で、疲労回復にも使われます。

**Why it is good:** 1日量6錠でコンドロイチン硫酸エステルナトリウム1,560mgを摂取できるのが特徴です。270錠で45日分です。

**Key features:**

- 有効成分：コンドロイチン硫酸エステルナトリウム 1,560mg（1日量6錠中／1錠260mg）
- 用法・用量：1回2錠・1日3回、食前または食後に服用
- 錠剤がのどに張り付くことがあるため、水分を多めに摂って服用
- 270錠＝45日分

**Best suited for:** 公式表示にある関節痛・腰痛・神経痛・五十肩でお困りの方に。

**Limitations:** 公式の注意事項：お子様には服用させないでください。治療中の方、薬でアレルギーを起こしたことがある方は使用前に医師・薬剤師に相談してください。発疹・発赤、かゆみ、下痢、吐き気、胃の不快感が出た場合は使用を中止して相談してください。1ヶ月使っても改善しない場合は中止し、医師・薬剤師に相談してください。

**Say to the customer:** 「こちらは関節痛・腰痛のお薬です。1日にコンドロイチン1,560mg入りです。1回2錠を1日3回、水と一緒に飲んでください。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 1回2錠・1日3回、食前または食後に、水分を多めに摂って服用してください。（270錠＝45日分。）お子様には服用させないでください。

### 5.8 アルージェ モイスト リップエッセンス — `arouge-lip`

- **Japanese name:** アルージェ モイスト リップエッセンス
- **English name:** Arouge Moist Lip Essence (8g)
- **Brand key:** `arouge`
- **Category:** `lipcare`
- **Maker:** Zenyaku 全薬工業
- **Size:** 8g（約65日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/arouge-lip-photo.jpg`
- **Official source recorded in the Space:** https://www.arouge.com/
- **Tags:** `moisture`, `gentle`, `nofragrance`
- **Concerns:** `dryLips`, `sensitive`
- **Search keywords (`kw`):** arouge lip essence ceramide sensitive アルージェ リップ 唇 润唇 潤唇 精华 精華 セラミド 敏感 低刺激

#### Staff-only detail (Japanese)

**What it is:** 全薬工業の敏感肌向けブランド「アルージェ」のリップ美容液です。メーカーは、うるおいの持続、唇荒れの予防、縦じわカバーをうたっています。8gで約65日分です。

**Why:** 保湿成分として、ナノ化した天然セラミド（コメヌカスフィンゴ糖脂質）とリピジュア（ポリクオタニウム-61）を配合。荒れケア成分としてグリチルレチン酸ステアリルとアミノカプロン酸も入っています。無香料・無着色・界面活性剤フリー・アルコールフリー・パラベンフリーです。

**Features:**

- 保湿成分：ナノ化天然セラミド（コメヌカスフィンゴ糖脂質）＋リピジュア（ポリクオタニウム-61）
- 荒れケア成分：グリチルレチン酸ステアリル、アミノカプロン酸
- 無香料・無着色・界面活性剤フリー・アルコールフリー・パラベンフリー
- 敏感肌の方の協力によるパッチテスト・アレルギーテスト・スティンギングテスト実施済み（すべての方に刺激が起きないわけではありません）

**Best for:** 唇の乾燥・荒れが気になる方、敏感肌で無香料のリップケアを探している方に。

**Limits / cautions:** 傷・はれもの・湿疹がある部位には使えません。赤み・はれ・かゆみ・刺激・色抜け（白斑等）や黒ずみが出たら使用を中止し、皮膚科医に相談してください。刺激を感じやすい方は、腕の内側で少量試してから使うようメーカーが案内しています。

#### Also in this product (`SUPPORTS`)

**English:**

- Nano-sized natural ceramide (rice bran sphingoglycolipid) — replenishes the lips' moisture barrier, keeping lips moist for a long time
- Lipidure (polyquaternium-61) — a highly moisturising ingredient that holds moisture on the lips and keeps them soft
- Stearyl glycyrrhetinate — a liquorice-derived ingredient that soothes roughness and helps prevent chapped lips
- Aminocaproic acid — cares for rough, irritated lips and helps keep them smooth

**Simplified Chinese (简体中文):**

- 纳米化天然神经酰胺（米糠鞘糖脂）——补充唇部的水润屏障，让双唇长时间保湿
- Lipidure（聚季铵盐-61）——高保湿成分，牢牢锁住唇部水分，保持柔软
- 甘草亭酸硬脂酯——甘草来源的成分，呵护粗糙，帮助预防唇部干裂
- 氨基己酸——护理容易粗糙的嘴唇，帮助保持平滑

**Traditional Chinese (繁體中文):**

- 奈米化天然神經醯胺（米糠鞘糖脂）——補充唇部的水潤屏障，讓雙唇長時間保濕
- Lipidure（聚季銨鹽-61）——高保濕成分，牢牢鎖住唇部水分，保持柔軟
- 甘草亭酸硬脂酯——甘草來源的成分，呵護粗糙，幫助預防唇部乾裂
- 氨基己酸——護理容易粗糙的嘴唇，幫助保持平滑

**Japanese (日本語):**

- ナノ化天然セラミド（コメヌカスフィンゴ糖脂質） — 唇のうるおいのバリアを補い、うるおいを長く保ちます
- リピジュア（ポリクオタニウム-61） — うるおいをしっかり抱え込み、唇をしっとり保つ保湿成分です
- グリチルレチン酸ステアリル — 甘草由来の成分で、唇の荒れをケアし、荒れを防ぎます
- アミノカプロン酸 — 荒れがちな唇をケアし、なめらかに保ちます

#### Customer text by language

##### English (`en`) — Arouge Moist Lip Essence (8g)

**Name:** Arouge Moist Lip Essence (8g)

**What it does:** A lip serum for dry, chapped, sensitive lips: natural ceramide gives long-lasting moisture, helping to prevent chapping and softening the look of vertical lip lines. Fragrance-free, colourant-free and alcohol-free.

**Why it is good:** Its moisturizing ingredients are nano-sized natural ceramide (rice bran sphingoglycolipid) and Lipidure (polyquaternium-61), with stearyl glycyrrhetinate and aminocaproic acid for roughness care. It is fragrance-free, colourant-free, alcohol-free and paraben-free, with no added surfactants.

**Key features:**

- Moisturizing: nano-sized natural ceramide (rice bran sphingoglycolipid) + Lipidure (polyquaternium-61)
- Roughness care: stearyl glycyrrhetinate + aminocaproic acid
- Fragrance-free, colourant-free, no added surfactants, alcohol-free, paraben-free
- Patch, allergy and stinging tests done with sensitive-skin volunteers (the maker notes this does not guarantee no irritation for everyone)

**Best suited for:** Dry, chapped or easily irritated lips; customers who want fragrance-free lip care for sensitive skin.

**Limitations:** Do not use on wounds, swelling or eczema. If redness, swelling, itching, irritation, white spots or darkening appears, stop use and consult a dermatologist. If your skin is very irritation-prone, the maker suggests testing a small amount on the inner arm first.

**Say to the customer:** “This is a lip serum with natural ceramide, made for dry and sensitive lips. No fragrance, no colour, no alcohol. It keeps lips moist for a long time.”

**Dose / how to use (`dose`):** Apply a small amount directly to the lips whenever they feel dry. (One 8g tube lasts about 65 days.)

##### Simplified Chinese (简体中文) (`sc`) — Arouge 保湿唇部精华（8g）

**Name:** Arouge 保湿唇部精华（8g）

**What it does:** 专为干燥、容易干裂的敏感嘴唇设计的唇部精华：天然神经酰胺带来持久保湿，帮助预防干裂，并淡化唇部纵纹的观感。无香料、无色素、无酒精。

**Why it is good:** 保湿成分为纳米化天然神经酰胺（米糠鞘糖脂）和Lipidure（聚季铵盐-61），另含甘草亭酸硬脂酯和氨基己酸护理粗糙。无香料、无色素、无添加表面活性剂、无酒精、无Paraben防腐剂。

**Key features:**

- 保湿成分：纳米化天然神经酰胺（米糠鞘糖脂）＋Lipidure（聚季铵盐-61）
- 粗糙护理成分：甘草亭酸硬脂酯、氨基己酸
- 无香料、无色素、无添加表面活性剂、无酒精、无Paraben
- 已在敏感肌志愿者中完成斑贴、过敏和刺痛测试（厂家说明：不保证所有人都不产生刺激）

**Best suited for:** 嘴唇干燥、容易干裂或敏感的顾客；想要无香料唇部护理的顾客。

**Limitations:** 伤口、肿胀或湿疹部位请勿使用。出现发红、肿胀、瘙痒、刺激、白斑或变黑时，请停用并咨询皮肤科医生。肌肤非常容易受刺激的人，厂家建议先在手臂内侧少量试用。

**Say to the customer:** “这是含天然神经酰胺的唇部精华，专为干燥敏感的嘴唇设计。无香料、无色素、无酒精。保湿持久。”

**Dose / how to use (`dose`):** 嘴唇觉得干燥时，取少量直接涂在嘴唇上。（一支8g约可用65天。）

##### Traditional Chinese (繁體中文) (`tc`) — Arouge 保濕唇部精華（8g）

**Name:** Arouge 保濕唇部精華（8g）

**What it does:** 專為乾燥、容易乾裂的敏感嘴唇設計的唇部精華：天然神經醯胺帶來持久保濕，幫助預防乾裂，並淡化唇部縱紋的觀感。無香料、無色素、無酒精。

**Why it is good:** 保濕成分為奈米化天然神經醯胺（米糠鞘糖脂）和Lipidure（聚季銨鹽-61），另含甘草亭酸硬脂酯和氨基己酸護理粗糙。無香料、無色素、無添加界面活性劑、無酒精、無Paraben防腐劑。

**Key features:**

- 保濕成分：奈米化天然神經醯胺（米糠鞘糖脂）＋Lipidure（聚季銨鹽-61）
- 粗糙護理成分：甘草亭酸硬脂酯、氨基己酸
- 無香料、無色素、無添加界面活性劑、無酒精、無Paraben
- 已在敏感肌志願者中完成貼布、過敏和刺痛測試（廠家說明：不保證所有人都不產生刺激）

**Best suited for:** 嘴唇乾燥、容易乾裂或敏感的顧客；想要無香料唇部護理的顧客。

**Limitations:** 傷口、腫脹或濕疹部位請勿使用。出現發紅、腫脹、搔癢、刺激、白斑或變黑時，請停用並諮詢皮膚科醫生。肌膚非常容易受刺激的人，廠家建議先在手臂內側少量試用。

**Say to the customer:** “這是含天然神經醯胺的唇部精華，專為乾燥敏感的嘴唇設計。無香料、無色素、無酒精。保濕持久。”

**Dose / how to use (`dose`):** 嘴唇覺得乾燥時，取少量直接塗在嘴唇上。（一支8g約可用65天。）

##### Japanese (日本語) (`ja`) — アルージェ モイスト リップエッセンス（8g）

**Name:** アルージェ モイスト リップエッセンス（8g）

**What it does:** 乾燥しやすく荒れやすい敏感な唇のためのリップ美容液です。天然セラミドでうるおいが長く続き、唇荒れを防ぎ、縦じわの印象もカバーします。無香料・無着色・アルコールフリーです。

**Why it is good:** 保湿成分として、ナノ化した天然セラミド（コメヌカスフィンゴ糖脂質）とリピジュア（ポリクオタニウム-61）を配合。荒れケア成分としてグリチルレチン酸ステアリルとアミノカプロン酸も入っています。無香料・無着色・界面活性剤フリー・アルコールフリー・パラベンフリーです。

**Key features:**

- 保湿成分：ナノ化天然セラミド（コメヌカスフィンゴ糖脂質）＋リピジュア（ポリクオタニウム-61）
- 荒れケア成分：グリチルレチン酸ステアリル、アミノカプロン酸
- 無香料・無着色・界面活性剤フリー・アルコールフリー・パラベンフリー
- 敏感肌の方の協力によるパッチテスト・アレルギーテスト・スティンギングテスト実施済み（すべての方に刺激が起きないわけではありません）

**Best suited for:** 唇の乾燥・荒れが気になる方、敏感肌で無香料のリップケアを探している方に。

**Limitations:** 傷・はれもの・湿疹がある部位には使えません。赤み・はれ・かゆみ・刺激・色抜け（白斑等）や黒ずみが出たら使用を中止し、皮膚科医に相談してください。刺激を感じやすい方は、腕の内側で少量試してから使うようメーカーが案内しています。

**Say to the customer:** 「こちらは天然セラミド配合のリップ美容液です。乾燥しやすい敏感な唇用で、無香料・無着色・アルコールフリーです。うるおいが長く続きます。」

**Dose / how to use (`dose`):** 唇が乾いたときに、少量を唇に直接塗ってください。（8gで約65日分です。）

### 5.9 薬日本堂 還元型CoQ10 300 — `coq10`

- **Japanese name:** 薬日本堂 還元型CoQ10 300
- **English name:** Yakunippondo Reduced CoQ10 300 (120 capsules)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 120粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/coq10-photo.jpg`
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** coq10 coenzyme q10 pqq 5-ala supplement コエンザイム 辅酶 輔酶 サプリ yakunippondo 薬日本堂 還元型

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂のサプリメント（食品）です。医薬品ではなく、承認された効能・効果はありません。1日4粒目安で約30日分。日本製です。

**Why:** メーカーによると、1日目安量4粒で還元型コエンザイムQ10を300mg摂取でき、PQQと5-ALAも配合しています。メーカーは、コエンザイムQ10はエネルギーを生み出す働きに関わる補酵素で、年齢とともに減少すると説明しています（メーカーの説明であり、承認された効能ではありません）。

**Features:**

- 1日目安量あたり還元型コエンザイムQ10 300mg（メーカー表示）
- PQQ・5-ALAも配合（メーカー表示）
- パッケージ記載の和漢素材：霊芝、高麗人参、棗、黒枸杞、発酵ウコン
- 日本製
- 120粒入り／1日4粒目安（約30日分）

**Best for:** 日本の漢方専門店ブランドで、1日量の多いCoQ10サプリを探している方に。

**Limits / cautions:** 食品（サプリメント）であり医薬品ではないため、承認された効能・効果はありません。効果に関する記述はメーカーの説明です。治療中・妊娠中・授乳中の方は使用前に医師に相談してください。食物アレルギーの方は原材料を確認し、1日の目安量を守ってください。

#### Also in this product (`SUPPORTS`)

**English:**

- PQQ — supports the body's energy production, in the mitochondria, the parts of your cells that make energy
- 5-ALA — supports your body's daily energy production
- Reishi — supports the immune system and helps keep your daily condition steady
- Korean ginseng — helps fight physical fatigue and keeps your energy up on tiring days
- Jujube, black goji berry and fermented turmeric — jujube supports calm and rest, black goji berry's anthocyanins support tired eyes, and fermented turmeric supports the liver

**Simplified Chinese (简体中文):**

- PQQ——帮助身体产生能量（作用于细胞中产生能量的线粒体）
- 5-ALA——帮助身体的日常能量生成
- 灵芝——帮助免疫系统，维持稳定的日常状态
- 高丽参——帮助对抗身体疲劳，让忙碌疲惫的日子也有精力
- 大枣、黑枸杞与发酵姜黄——大枣帮助平静和休息，黑枸杞中的花青素呵护疲劳的眼睛，发酵姜黄呵护肝脏

**Traditional Chinese (繁體中文):**

- PQQ——幫助身體產生能量（作用於細胞中產生能量的粒線體）
- 5-ALA——幫助身體的日常能量生成
- 靈芝——幫助免疫系統，維持穩定的日常狀態
- 高麗參——幫助對抗身體疲勞，讓忙碌疲憊的日子也有精力
- 大棗、黑枸杞與發酵薑黃——大棗幫助平靜和休息，黑枸杞中的花青素呵護疲勞的眼睛，發酵薑黃呵護肝臟

**Japanese (日本語):**

- PQQ — 細胞の中でエネルギーを生み出すミトコンドリアを支え、体のエネルギーづくりをサポートします
- 5-ALA — 体の毎日のエネルギーづくりを支える成分です
- 霊芝 — 免疫の働きを支え、毎日のコンディションを整えます
- 高麗人参 — 体の疲れに働きかけ、疲れを感じる日の活力を支えます
- 棗、黒枸杞、発酵ウコン — 棗は穏やかな休息を、黒枸杞のアントシアニンは疲れやすい目を、発酵ウコンは肝臓を支えます

#### Customer text by language

##### English (`en`) — Yakunippondo Reduced CoQ10 300 (120 capsules)

**Name:** Yakunippondo Reduced CoQ10 300 (120 capsules)

**What it does:** For energy and age-care: coenzyme Q10 is involved in the body's energy production, and the amount in the body falls with age. This gives you a full 300mg a day of the reduced (ready-to-use) form, with Kampo-style herbs such as red ginseng and reishi.

**Why it is good:** Made by Yakunippondo, a Japanese Kampo specialist shop — a generous daily amount of reduced CoQ10 in one simple routine.

**Key features:**

- 4 capsules a day (about 30 days per box)
- Reduced CoQ10 300mg a day
- Made in Japan

**Best suited for:** For people who feel their energy is not what it was, and want to start age-care from the inside.

**Limitations:** If you are under medical treatment or pregnant/breastfeeding, consult a doctor before use. Please keep to the daily guide amount.

**Say to the customer:** “This is a CoQ10 supplement from a Japanese Kampo shop. Four capsules a day give 300 milligrams of reduced CoQ10, with herbs like red ginseng and reishi. It is a supplement, not a medicine.”

**Dose / how to use (`dose`):** 4 capsules a day — one box is about 30 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 还原型CoQ10 300（120粒）

**Name:** 药日本堂 还原型CoQ10 300（120粒）

**What it does:** 为补充活力和年龄保养：辅酶Q10参与身体的能量生成，而体内的含量会随年龄增长而减少。本品每日提供300mg还原型（可直接利用的形式）辅酶Q10，并配合高丽参、灵芝等汉方草本。

**Why it is good:** 汉方专卖店药日本堂出品，每日用量充足的还原型辅酶Q10，服用方法简单。

**Key features:**

- 每日4粒（一盒约30天量）
- 每日还原型辅酶Q10 300mg
- 日本制造

**Best suited for:** 适合感觉活力不如从前、想从内在开始年龄保养的人。

**Limitations:** 正在接受治疗或怀孕、哺乳期的人，请先咨询医生。请遵守每日参考量。

**Say to the customer:** “这是日本汉方专卖店药日本堂的辅酶Q10保健品。每天4粒有300毫克还原型辅酶Q10，还含高丽参、灵芝等草本成分。它是保健品，不是药品。”

**Dose / how to use (`dose`):** 每日4粒 — 一盒约30天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 還原型CoQ10 300（120粒）

**Name:** 藥日本堂 還原型CoQ10 300（120粒）

**What it does:** 為補充活力和年齡保養：輔酶Q10參與身體的能量生成，而體內的含量會隨年齡增長而減少。本品每日提供300mg還原型（可直接利用的形式）輔酶Q10，並配合高麗參、靈芝等漢方草本。

**Why it is good:** 漢方專賣店藥日本堂出品，每日用量充足的還原型輔酶Q10，服用方法簡單。

**Key features:**

- 每日4粒（一盒約30天量）
- 每日還原型輔酶Q10 300mg
- 日本製造

**Best suited for:** 適合感覺活力不如從前、想從內在開始年齡保養的人。

**Limitations:** 正在接受治療或懷孕、哺乳期的人，請先諮詢醫生。請遵守每日參考量。

**Say to the customer:** “這是日本漢方專賣店藥日本堂的輔酶Q10保健品。每天4粒有300毫克還原型輔酶Q10，還含高麗參、靈芝等草本成分。它是保健品，不是藥品。”

**Dose / how to use (`dose`):** 每日4粒 — 一盒約30天量。

##### Japanese (日本語) (`ja`) — 薬日本堂 還元型CoQ10 300（120粒）

**Name:** 薬日本堂 還元型CoQ10 300（120粒）

**What it does:** 毎日の活力とエイジングケアに。コエンザイムQ10は体の中でエネルギーを生み出す働きに関わり、年齢とともに減っていく成分です。還元型を1日300mg、高麗人参や霊芝などの和漢素材と一緒に摂れます。

**Why it is good:** 漢方専門店・薬日本堂の商品です。還元型CoQ10を1日の目安量たっぷり配合しています。

**Key features:**

- 1日4粒目安（約30日分）
- 還元型コエンザイムQ10を1日300mg
- 日本製

**Best suited for:** 以前より活力の衰えを感じていて、内側からのエイジングケアを始めたい方に。

**Limitations:** 治療中・妊娠中・授乳中の方は、医師に相談してからお使いください。1日の目安量を守ってください。

**Say to the customer:** 「こちらは漢方専門店・薬日本堂のCoQ10サプリメントです。1日4粒で還元型コエンザイムQ10が300mg、高麗人参や霊芝などの和漢素材も入っています。医薬品ではなくサプリメントです。」

**Dose / how to use (`dose`):** 1日4粒が目安です（1箱で約30日分）。

### 5.10 デントヘルス薬用ハミガキ DXプレミアム — `denthealth`

- **Japanese name:** デントヘルス薬用ハミガキ DXプレミアム
- **English name:** Dent Health Medicated Toothpaste DX Premium (90g)
- **Brand key:** `lion`
- **Category:** `oralcare`
- **Maker:** LION ライオン
- **Size:** 90g
- **Quasi-drug:** yes (医薬部外品)
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/denthealth-photo.jpg`
- **Tags:** `effect`, `quality`
- **Concerns:** 
- **Search keywords (`kw`):** dent health toothpaste lion periodontal gum fluoride ハミガキ 歯磨き 牙膏 歯槽膿漏 歯周病 歯ぐき

#### Staff-only detail (Japanese)

**What it is:** ライオンの薬用ハミガキ（医薬部外品）で、歯槽膿漏トータルケアをうたう大容量90gサイズです。公式の効能は、歯槽膿漏（歯周病）・歯肉炎の予防、出血の予防、知覚過敏症状の予防、口臭の防止、むし歯の発生と進行の予防（高濃度フッ素1,450ppm）、歯を白くする、歯石の沈着を防ぐ、タバコのヤニ除去、口中を浄化する、口中を爽快にする、です。

**Why:** 抗炎症成分トラネキサム酸（TXA）と殺菌成分IPMPをはじめ、薬用成分をライオン史上最大濃度で配合（メーカー発表）。さらに高濃度フッ素1,450ppmでむし歯を防ぎます。

**Features:**

- 公式効能（11項目）：歯周病・歯肉炎の予防、出血の予防、知覚過敏の予防、口臭の防止、むし歯の予防、歯を白くする、歯石の沈着を防ぐ、ヤニ除去、口中の浄化、口中を爽快に
- 薬用成分：トラネキサム酸（TXA）・IPMP — ライオン史上最大濃度（メーカー発表）
- GK2（グリチルリチン酸ジカリウム）・ビタミンE（酢酸トコフェロール）で歯ぐきケア
- フッ化ナトリウム1,450ppm — むし歯予防
- 塩化ナトリウム — 歯ぐきを引きしめる
- 大容量90g

**Best for:** 歯ぐきの腫れ・出血・歯周病が気になる大人の方、むし歯予防とホワイトニングを1本で済ませたい方に。

**Limits / cautions:** 高濃度フッ素（1,450ppm）のため、6歳未満のお子様には使用しないでください。適量をお使いください。医薬部外品のハミガキであり、歯周病を治すものではありません。歯や歯ぐきの治療が必要な場合は歯科医にご相談ください。

#### Also in this product (`SUPPORTS`)

**English:**

- Tranexamic acid (TXA) — helps prevent gum bleeding and eases gum swelling
- IPMP (isopropyl methylphenol) — kills the bacteria that cause gum disease
- GK2 (dipotassium glycyrrhizate) — cares for inflamed gums, helping to prevent gingivitis
- Vitamin E (tocopherol acetate) — promotes blood flow in the gums, supporting gum health
- Sodium fluoride 1,450ppm — strengthens the teeth and prevents cavities
- Sodium chloride — helps tighten the gums

**Simplified Chinese (简体中文):**

- 氨甲环酸（TXA）——帮助预防牙龈出血，缓解牙龈肿胀
- IPMP（异丙基甲基苯酚）——杀灭引起牙周病的细菌
- GK2（甘草酸二钾）——护理发炎的牙龈，帮助预防牙龈炎
- 维生素E（醋酸生育酚）——促进牙龈血液循环，帮助牙龈健康
- 氟化钠1,450ppm——强化牙齿，预防蛀牙
- 氯化钠——帮助紧致牙龈

**Traditional Chinese (繁體中文):**

- 氨甲環酸（TXA）——幫助預防牙齦出血，緩解牙齦腫脹
- IPMP（異丙基甲基苯酚）——殺滅引起牙周病的細菌
- GK2（甘草酸二鉀）——護理發炎的牙齦，幫助預防牙齦炎
- 維生素E（醋酸生育酚）——促進牙齦血液循環，幫助牙齦健康
- 氟化鈉1,450ppm——強化牙齒，預防蛀牙
- 氯化鈉——幫助緊緻牙齦

**Japanese (日本語):**

- トラネキサム酸（TXA） — 歯ぐきの出血を防ぎ、腫れをケアします
- IPMP（イソプロピルメチルフェノール） — 歯周病の原因菌を殺菌します
- GK2（グリチルリチン酸ジカリウム） — 歯ぐきの炎症をケアし、歯肉炎を防ぎます
- ビタミンE（酢酸トコフェロール） — 歯ぐきの血行を促し、歯ぐきの健康を支えます
- フッ化ナトリウム1,450ppm — 歯を強くし、むし歯を防ぎます
- 塩化ナトリウム — 歯ぐきを引きしめます

#### Customer text by language

##### English (`en`) — Dent Health Medicated Toothpaste DX Premium (90g)

**Name:** Dent Health Medicated Toothpaste DX Premium (90g)

**What it does:** Total gum care in one toothpaste: it helps prevent periodontal disease and gingivitis, gum bleeding, sensitivity symptoms and bad breath, prevents cavities with high-concentration fluoride, whitens the teeth and helps prevent tartar build-up.

**Why it is good:** It contains tranexamic acid (TXA), which addresses gum swelling and bleeding, and the bactericidal ingredient IPMP — LION states the medicated ingredients are at the highest concentration in its history. High-concentration fluoride at 1,450ppm helps prevent cavities.

**Key features:**

- Official effects (11): periodontal disease & gingivitis prevention, bleeding prevention, hypersensitivity prevention, bad-breath prevention, cavity prevention, whitening, tartar prevention, tobacco-stain removal, mouth purification, refreshing
- Medicated ingredients: tranexamic acid (TXA) and IPMP — highest concentration in LION's history (maker claim)
- GK2 (dipotassium glycyrrhizate) and vitamin E (tocopherol acetate) — gum care
- Sodium fluoride 1,450ppm — cavity prevention
- Sodium chloride — helps tighten the gums
- 90g large size

**Best suited for:** Adults worried about gum swelling, bleeding or periodontal disease; customers who want cavity care and whitening in one toothpaste.

**Limitations:** Do NOT use for children under 6, because of the high-concentration fluoride (1,450ppm). Use an appropriate amount. It is a quasi-drug toothpaste and does not treat periodontal disease — for dental or gum problems, please see a dentist.

**Say to the customer:** “This is LION's premium medicated toothpaste. It cares for your gums and helps prevent gum disease, bleeding and cavities. It has high fluoride, so please do not use it for children under six.”

**Dose / how to use (`dose`):** Brush with an appropriate amount, as with a regular toothpaste. Do not use for children under 6 (high-concentration fluoride 1,450ppm).

##### Simplified Chinese (简体中文) (`sc`) — Dent Health 药用牙膏 DX Premium（90g）

**Name:** Dent Health 药用牙膏 DX Premium（90g）

**What it does:** 一支牙膏完成牙龈全面护理：帮助预防牙周病和牙龈炎、牙龈出血、敏感症状和口臭，用高浓度氟预防蛀牙，还能美白牙齿、预防牙石沉积。

**Why it is good:** 含有氨甲环酸（TXA），针对牙龈肿胀和出血，以及杀菌成分IPMP——LION表示药用成分为其历史最高浓度。高浓度氟1,450ppm帮助预防蛀牙。

**Key features:**

- 官方功效（11项）：预防牙周病与牙龈炎、预防出血、预防敏感、预防口臭、预防蛀牙、美白、预防牙石、去除烟渍、清洁口腔、清新口气
- 药用成分：氨甲环酸（TXA）和IPMP — LION历史最高浓度（厂家说法）
- GK2（甘草酸二钾）与维生素E（醋酸生育酚）护理牙龈
- 氟化钠1,450ppm，预防蛀牙
- 氯化钠，帮助紧致牙龈
- 90g大容量装

**Best suited for:** 在意牙龈肿胀、出血或牙周病的成年人；想一支兼顾防蛀和美白的顾客。

**Limitations:** 因含高浓度氟（1,450ppm），6岁以下儿童请勿使用。请使用适量。本品为医药部外品牙膏，不能治疗牙周病；牙齿或牙龈有问题时请咨询牙医。

**Say to the customer:** “这是LION的高端药用牙膏。可以护理牙龈，预防牙周病、出血和蛀牙。因为氟含量高，6岁以下儿童请不要使用。”

**Dose / how to use (`dose`):** 取适量像普通牙膏一样刷牙。因含高浓度氟（1,450ppm），6岁以下儿童请勿使用。

##### Traditional Chinese (繁體中文) (`tc`) — Dent Health 藥用牙膏 DX Premium（90g）

**Name:** Dent Health 藥用牙膏 DX Premium（90g）

**What it does:** 一支牙膏完成牙齦全面護理：幫助預防牙周病和牙齦炎、牙齦出血、敏感症狀和口臭，用高濃度氟預防蛀牙，還能美白牙齒、預防牙石沉積。

**Why it is good:** 含有氨甲環酸（TXA），針對牙齦腫脹和出血，以及殺菌成分IPMP——LION表示藥用成分為其歷史最高濃度。高濃度氟1,450ppm幫助預防蛀牙。

**Key features:**

- 官方功效（11項）：預防牙周病與牙齦炎、預防出血、預防敏感、預防口臭、預防蛀牙、美白、預防牙石、去除煙漬、清潔口腔、清新口氣
- 藥用成分：氨甲環酸（TXA）和IPMP — LION歷史最高濃度（廠家說法）
- GK2（甘草酸二鉀）與維生素E（醋酸生育酚）護理牙齦
- 氟化鈉1,450ppm，預防蛀牙
- 氯化鈉，幫助緊緻牙齦
- 90g大容量裝

**Best suited for:** 在意牙齦腫脹、出血或牙周病的成年人；想一支兼顧防蛀和美白的顧客。

**Limitations:** 因含高濃度氟（1,450ppm），6歲以下兒童請勿使用。請使用適量。本品為醫藥部外品牙膏，不能治療牙周病；牙齒或牙齦有問題時請諮詢牙醫。

**Say to the customer:** “這是LION的高端藥用牙膏。可以護理牙齦，預防牙周病、出血和蛀牙。因為氟含量高，6歲以下兒童請不要使用。”

**Dose / how to use (`dose`):** 取適量像普通牙膏一樣刷牙。因含高濃度氟（1,450ppm），6歲以下兒童請勿使用。

##### Japanese (日本語) (`ja`) — デントヘルス薬用ハミガキ DXプレミアム（90g）

**Name:** デントヘルス薬用ハミガキ DXプレミアム（90g）

**What it does:** 歯ぐきのトータルケアを1本で。歯周病・歯肉炎、出血、知覚過敏、口臭を防ぎ、高濃度フッ素でむし歯も予防。歯を白くし、歯石の沈着も防ぎます。

**Why it is good:** 抗炎症成分トラネキサム酸（TXA）と殺菌成分IPMPをはじめ、薬用成分をライオン史上最大濃度で配合（メーカー発表）。さらに高濃度フッ素1,450ppmでむし歯を防ぎます。

**Key features:**

- 公式効能（11項目）：歯周病・歯肉炎の予防、出血の予防、知覚過敏の予防、口臭の防止、むし歯の予防、歯を白くする、歯石の沈着を防ぐ、ヤニ除去、口中の浄化、口中を爽快に
- 薬用成分：トラネキサム酸（TXA）・IPMP — ライオン史上最大濃度（メーカー発表）
- GK2（グリチルリチン酸ジカリウム）・ビタミンE（酢酸トコフェロール）で歯ぐきケア
- フッ化ナトリウム1,450ppm — むし歯予防
- 塩化ナトリウム — 歯ぐきを引きしめる
- 大容量90g

**Best suited for:** 歯ぐきの腫れ・出血・歯周病が気になる大人の方、むし歯予防とホワイトニングを1本で済ませたい方に。

**Limitations:** 高濃度フッ素（1,450ppm）のため、6歳未満のお子様には使用しないでください。適量をお使いください。医薬部外品のハミガキであり、歯周病を治すものではありません。歯や歯ぐきの治療が必要な場合は歯科医にご相談ください。

**Say to the customer:** 「こちらはライオンの高機能な薬用ハミガキです。歯ぐきをケアして、歯周病・出血・むし歯を防ぎます。高濃度フッ素入りなので、6歳未満のお子様には使えません。」

**Dose / how to use (`dose`):** 適量を歯ブラシにとり、いつもの歯みがきと同じように磨いてください。高濃度フッ素（1,450ppm）のため、6歳未満のお子様には使用しないでください。

### 5.11 エスセレクト アクアマイルド UVカットジェル — `ss-uv-aqua`

- **Japanese name:** エスセレクト アクアマイルド UVカットジェル
- **English name:** S SELECT Aqua Mild UV Cut Gel
- **Brand key:** `sselect`
- **Category:** `sunscreen`
- **Maker:** S SELECT エスセレクト
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/uv-aqua-photo.jpg`
- **Tags:** `gentle`, `moisture`
- **Concerns:** `sunDaily`, `sensitive`
- **Search keywords (`kw`):** s select uv gel sunscreen sensitive baby soap off 日焼け止め 防晒 防曬 敏感肌 赤ちゃん せっけん 石けん エスセレクト

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「エスセレクト」の日やけ止めジェルです。顔・からだ用、SPF50+・PA++++、UV耐水性★。パッケージによれば、敏感肌のために作られ、赤ちゃんにも使え、せっけんで落とせます。

**Why:** 美容保湿成分として、4種のヒアルロン酸、3種のセラミド、CICA（ツボクサエキス）、水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチンを配合。紫外線吸収剤を含む7つの無添加が特徴です。

**Features:**

- SPF50+／PA++++・UV耐水性★
- せっけんで落とせる
- 敏感肌のために設計／パッケージでは赤ちゃんにも使えると案内（メーカー表示）
- 美容保湿成分：4種のヒアルロン酸、3種のセラミド、CICA、水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチン
- 7つの無添加：紫外線吸収剤、石油系界面活性剤、アルコール、パラベン、鉱物油、香料、着色料 不使用

**Best for:** 敏感肌の方、強い日やけ止めをせっけんで落としたい方、パッケージ表示どおり赤ちゃんにも使いたいご家族に。

**Limits / cautions:** 十分な量を塗り、汗をかいたりタオルで拭いた後は塗り直してください。傷や湿疹のある部位には使えません。肌に異常が出たら使用を中止してください。UV耐水性★は最高等級ではないため、屋外ではこまめな塗り直しをおすすめします。

#### Also in this product (`SUPPORTS`)

**English:**

- 4 types of hyaluronic acid — hold moisture in the skin, keeping it hydrated while it is protected from the sun
- 3 types of ceramide — support the skin's moisture barrier against dryness
- CICA (centella extract) — soothes and cares for skin that is prone to roughness
- Water-soluble collagen, placenta extract, squalane and hydrolysed elastin — collagen supports supple moisture, placenta extract supports a healthy glow, squalane keeps skin soft and prevents dryness, and hydrolysed elastin supports the skin's elasticity

**Simplified Chinese (简体中文):**

- 4种玻尿酸——把水分锁在肌肤里，防晒的同时保持水润
- 3种神经酰胺——帮助肌肤的保湿屏障，抵御干燥
- CICA（积雪草提取物）——舒缓护理容易粗糙的肌肤
- 水溶性胶原蛋白、胎盘提取物、角鲨烷和水解弹性蛋白——胶原蛋白帮助肌肤柔润保湿，胎盘提取物帮助健康光泽，角鲨烷让肌肤柔软、预防干燥，水解弹性蛋白帮助肌肤弹性

**Traditional Chinese (繁體中文):**

- 4種玻尿酸——把水分鎖在肌膚裡，防曬的同時保持水潤
- 3種神經醯胺——幫助肌膚的保濕屏障，抵禦乾燥
- CICA（積雪草萃取物）——舒緩護理容易粗糙的肌膚
- 水溶性膠原蛋白、胎盤萃取物、角鯊烷和水解彈性蛋白——膠原蛋白幫助肌膚柔潤保濕，胎盤萃取物幫助健康光澤，角鯊烷讓肌膚柔軟、預防乾燥，水解彈性蛋白幫助肌膚彈性

**Japanese (日本語):**

- ヒアルロン酸4種 — 肌に水分を抱え込み、紫外線から守りながらうるおいを保ちます
- セラミド3種 — 乾燥から肌を守る、うるおいのバリアを支えます
- CICA（ツボクサエキス） — 荒れがちな肌を整え、ケアします
- 水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチン — コラーゲンはしなやかなうるおいを、プラセンタエキスは健やかなツヤを、スクワランは肌をやわらかく保ち乾燥を防ぎ、加水分解エラスチンは肌の弾力を支えます

#### Customer text by language

##### English (`en`) — S SELECT Aqua Mild UV Cut Gel

**Name:** S SELECT Aqua Mild UV Cut Gel

**What it does:** Strong sun protection that stays gentle: SPF50+ PA++++ for face and body, made for sensitive skin — the package states it can even be used on babies — and it washes off with soap.

**Why it is good:** It contains beauty-moisturising ingredients — 4 types of hyaluronic acid, 3 types of ceramide, CICA (centella extract), water-soluble collagen, placenta extract, squalane and hydrolysed elastin — and is made without 7 additives, including UV absorbers.

**Key features:**

- SPF50+ / PA++++; UV water resistance ★
- Removable with soap
- Made for sensitive skin; package states it can be used on babies (maker's package wording)
- Beauty-moisturising ingredients: 4 types of hyaluronic acid, 3 types of ceramide, CICA, water-soluble collagen, placenta extract, squalane, hydrolysed elastin
- 7 additive-free: no UV absorbers, no petroleum surfactants, no alcohol, no parabens, no mineral oil, no fragrance, no colourants

**Best suited for:** Sensitive skin; customers who want a strong sunscreen that comes off with soap; families, including use on babies as stated on the package.

**Limitations:** Apply a sufficient amount and reapply after sweating or towelling. Do not use on wounds or eczema. Stop use if irritation appears. Water resistance ★ is not the highest level, so reapply often outdoors.

**Say to the customer:** “This is Sugi's own sunscreen gel. SPF50+, but gentle — it is made for sensitive skin and can be used on babies. It comes off with soap, and has no fragrance.”

**Dose / how to use (`dose`):** Apply a sufficient amount evenly to the face and body, and reapply after sweating or wiping with a towel. It washes off with soap.

##### Simplified Chinese (简体中文) (`sc`) — S SELECT Aqua Mild 温和防晒凝胶

**Name:** S SELECT Aqua Mild 温和防晒凝胶

**What it does:** 强效却温和的防晒：面部和身体可用，SPF50+ PA++++，专为敏感肌设计——包装标注婴儿也可使用——并可用香皂洗掉。

**Why it is good:** 含有美容保湿成分——4种玻尿酸、3种神经酰胺、CICA（积雪草提取物）、水溶性胶原蛋白、胎盘提取物、角鲨烷和水解弹性蛋白，并做到7种无添加，包括不添加紫外线吸收剂。

**Key features:**

- SPF50+ / PA++++；UV耐水性★
- 可用香皂卸除
- 专为敏感肌设计；包装标注婴儿也可使用（厂家包装说明）
- 美容保湿成分：4种玻尿酸、3种神经酰胺、CICA、水溶性胶原蛋白、胎盘提取物、角鲨烷、水解弹性蛋白
- 7种无添加：无紫外线吸收剂、无石油系表面活性剂、无酒精、无Paraben、无矿物油、无香料、无色素

**Best suited for:** 敏感肌；想要强效又能用香皂卸除的防晒的顾客；包括按包装说明给婴儿使用的家庭。

**Limitations:** 请涂抹足量，出汗或擦拭后请补涂。伤口或湿疹部位请勿使用。出现刺激时请停用。耐水性★并非最高等级，户外请勤补涂。

**Say to the customer:** “这是杉药局自有品牌的防晒凝胶。SPF50+，但很温和，专为敏感肌设计，宝宝也可以用。用香皂就能洗掉，无香料。”

**Dose / how to use (`dose`):** 在脸部和身体均匀涂抹足量，出汗或用毛巾擦拭后请补涂。可用香皂洗掉。

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT Aqua Mild 溫和防曬凝膠

**Name:** S SELECT Aqua Mild 溫和防曬凝膠

**What it does:** 強效卻溫和的防曬：面部和身體可用，SPF50+ PA++++，專為敏感肌設計——包裝標註嬰兒也可使用——並可用香皂洗掉。

**Why it is good:** 含有美容保濕成分——4種玻尿酸、3種神經醯胺、CICA（積雪草萃取物）、水溶性膠原蛋白、胎盤萃取物、角鯊烷和水解彈性蛋白，並做到7種無添加，包括不添加紫外線吸收劑。

**Key features:**

- SPF50+ / PA++++；UV耐水性★
- 可用香皂卸除
- 專為敏感肌設計；包裝標註嬰兒也可使用（廠家包裝說明）
- 美容保濕成分：4種玻尿酸、3種神經醯胺、CICA、水溶性膠原蛋白、胎盤萃取物、角鯊烷、水解彈性蛋白
- 7種無添加：無紫外線吸收劑、無石油系界面活性劑、無酒精、無Paraben、無礦物油、無香料、無色素

**Best suited for:** 敏感肌；想要強效又能用香皂卸除的防曬的顧客；包括按包裝說明給嬰兒使用的家庭。

**Limitations:** 請塗抹足量，出汗或擦拭後請補塗。傷口或濕疹部位請勿使用。出現刺激時請停用。耐水性★並非最高等級，戶外請勤補塗。

**Say to the customer:** “這是杉藥局自有品牌的防曬凝膠。SPF50+，但很溫和，專為敏感肌設計，寶寶也可以用。用香皂就能洗掉，無香料。”

**Dose / how to use (`dose`):** 在臉部和身體均勻塗抹足量，出汗或用毛巾擦拭後請補塗。可用香皂洗掉。

##### Japanese (日本語) (`ja`) — エスセレクト アクアマイルド UVカットジェル

**Name:** エスセレクト アクアマイルド UVカットジェル

**What it does:** 強いのにやさしい日やけ止めです。顔・からだ用SPF50+・PA++++で、敏感肌のために作られ、パッケージでは赤ちゃんにも使えると案内されています。せっけんで落とせます。

**Why it is good:** 美容保湿成分として、4種のヒアルロン酸、3種のセラミド、CICA（ツボクサエキス）、水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチンを配合。紫外線吸収剤を含む7つの無添加が特徴です。

**Key features:**

- SPF50+／PA++++・UV耐水性★
- せっけんで落とせる
- 敏感肌のために設計／パッケージでは赤ちゃんにも使えると案内（メーカー表示）
- 美容保湿成分：4種のヒアルロン酸、3種のセラミド、CICA、水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチン
- 7つの無添加：紫外線吸収剤、石油系界面活性剤、アルコール、パラベン、鉱物油、香料、着色料 不使用

**Best suited for:** 敏感肌の方、強い日やけ止めをせっけんで落としたい方、パッケージ表示どおり赤ちゃんにも使いたいご家族に。

**Limitations:** 十分な量を塗り、汗をかいたりタオルで拭いた後は塗り直してください。傷や湿疹のある部位には使えません。肌に異常が出たら使用を中止してください。UV耐水性★は最高等級ではないため、屋外ではこまめな塗り直しをおすすめします。

**Say to the customer:** 「こちらはスギ薬局のプライベートブランドの日やけ止めジェルです。SPF50+ですが、敏感肌向けに作られていて、赤ちゃんにも使えます。せっけんで落とせて、無香料です。」

**Dose / how to use (`dose`):** 顔とからだに十分な量をムラなく塗り、汗をかいたりタオルで拭いたあとは塗り直してください。せっけんで落とせます。

### 5.12 エスセレクト トーンアップ UVカットジェル ラベンダーピンク — `ss-uv-toneup`

- **Japanese name:** エスセレクト トーンアップ UVカットジェル ラベンダーピンク
- **English name:** S SELECT Tone Up UV Cut Gel — Lavender Pink
- **Brand key:** `sselect`
- **Category:** `sunscreen`
- **Maker:** S SELECT エスセレクト
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/uv-toneup-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `sunDaily`, `makeup`, `oily`
- **Search keywords (`kw`):** s select tone up uv gel lavender pink sunscreen 日焼け止め 防晒 防曬 トーンアップ 提亮 エスセレクト

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「エスセレクト」のトーンアップ日やけ止めジェルです。SPF50+・PA++++、UV耐水性★。ラベンダーピンクの色がなじんで透明感のある仕上がりになります（メイク効果）。せっけんで落とせます。

**Why:** 皮脂ブロックパウダー処方でテカリを防ぎます。美容保湿成分として、3種のヒアルロン酸、3種のビタミンC、CICA、水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチンも配合しています。

**Features:**

- SPF50+／PA++++・UV耐水性★
- ラベンダーピンクで肌を明るく見せる（メイク効果）
- 皮脂ブロックパウダー処方でテカリを防ぐ
- せっけんで落とせる
- 美容保湿成分：3種のヒアルロン酸、3種のビタミンC、CICA、水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチン
- 3つの無添加：アルコール、パラベン、鉱物油 不使用

**Best for:** 日やけ止めと同時に肌を明るく見せたい方、テカリが気になる脂性肌の方に。

**Limits / cautions:** トーンアップはメイク効果であり、肌そのものが変わるわけではありません。十分な量を塗り、汗をかいたりタオルで拭いた後は塗り直してください。傷や湿疹のある部位には使えません。肌に異常が出たら使用を中止してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Lavender-pink tint — blends into the skin for a brighter, translucent look (a makeup effect)
- Sebum-blocking powder — absorbs excess sebum to help prevent shine
- 3 types of hyaluronic acid — hold moisture in the skin, keeping it hydrated while it is protected from the sun
- 3 types of vitamin C — support a bright, clear look and care for dull-looking skin
- CICA (centella extract) — soothes and cares for skin that is prone to roughness
- Water-soluble collagen, placenta extract, squalane and hydrolysed elastin — collagen supports supple moisture, placenta extract supports a healthy glow, squalane keeps skin soft and prevents dryness, and hydrolysed elastin supports the skin's elasticity

**Simplified Chinese (简体中文):**

- 薰衣草粉色——贴合肤色，让肌肤看起来更明亮通透（妆效）
- 皮脂阻隔粉末——吸附多余皮脂，帮助减少油光
- 3种玻尿酸——把水分锁在肌肤里，防晒的同时保持水润
- 3种维生素C——帮助明亮透亮的观感，护理容易暗沉的肌肤
- CICA（积雪草提取物）——舒缓护理容易粗糙的肌肤
- 水溶性胶原蛋白、胎盘提取物、角鲨烷和水解弹性蛋白——胶原蛋白帮助肌肤柔润保湿，胎盘提取物帮助健康光泽，角鲨烷让肌肤柔软、预防干燥，水解弹性蛋白帮助肌肤弹性

**Traditional Chinese (繁體中文):**

- 薰衣草粉色——貼合膚色，讓肌膚看起來更明亮通透（妝效）
- 皮脂阻隔粉末——吸附多餘皮脂，幫助減少油光
- 3種玻尿酸——把水分鎖在肌膚裡，防曬的同時保持水潤
- 3種維生素C——幫助明亮透亮的觀感，護理容易暗沉的肌膚
- CICA（積雪草萃取物）——舒緩護理容易粗糙的肌膚
- 水溶性膠原蛋白、胎盤萃取物、角鯊烷和水解彈性蛋白——膠原蛋白幫助肌膚柔潤保濕，胎盤萃取物幫助健康光澤，角鯊烷讓肌膚柔軟、預防乾燥，水解彈性蛋白幫助肌膚彈性

**Japanese (日本語):**

- ラベンダーピンクの色 — 肌になじんで、明るく透明感のある仕上がりにします（メイク効果）
- 皮脂ブロックパウダー — 余分な皮脂を吸着し、テカリを防ぎます
- ヒアルロン酸3種 — 肌に水分を抱え込み、紫外線から守りながらうるおいを保ちます
- ビタミンC 3種 — 明るく澄んだ印象を支え、くすみがちな肌をケアします
- CICA（ツボクサエキス） — 荒れがちな肌を整え、ケアします
- 水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチン — コラーゲンはしなやかなうるおいを、プラセンタエキスは健やかなツヤを、スクワランは肌をやわらかく保ち乾燥を防ぎ、加水分解エラスチンは肌の弾力を支えます

#### Customer text by language

##### English (`en`) — S SELECT Tone Up UV Cut Gel — Lavender Pink

**Name:** S SELECT Tone Up UV Cut Gel — Lavender Pink

**What it does:** Sun protection plus a brighter look in one gel: SPF50+ PA++++, a lavender-pink tint for a translucent finish, and a sebum-blocking formula to help prevent shine. It washes off with soap.

**Why it is good:** A sebum-blocking powder formula helps prevent shine. It also contains beauty-moisturising ingredients: 3 types of hyaluronic acid, 3 types of vitamin C, CICA, water-soluble collagen, placenta extract, squalane and hydrolysed elastin.

**Key features:**

- SPF50+ / PA++++; UV water resistance ★
- Lavender-pink tint — brightens the look of the skin (makeup effect)
- Sebum-blocking powder formula for shine control
- Removable with soap
- Beauty-moisturising ingredients: 3 types of hyaluronic acid, 3 types of vitamin C, CICA, water-soluble collagen, placenta extract, squalane, hydrolysed elastin
- 3 additive-free: no alcohol, no parabens, no mineral oil

**Best suited for:** Customers who want sun protection plus a brighter-looking complexion; oily skin worried about shine.

**Limitations:** The tone-up is a makeup effect — it does not change the skin itself. Apply a sufficient amount and reapply after sweating or towelling. Do not use on wounds or eczema; stop use if irritation appears.

**Say to the customer:** “This sunscreen gel is lavender pink. It makes your skin look brighter and clearer, and stops shine. SPF50+, and it comes off with soap.”

**Dose / how to use (`dose`):** Apply a sufficient amount evenly to the face and body, and reapply after sweating or wiping with a towel. It washes off with soap.

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 提亮防晒凝胶（薰衣草粉）

**Name:** S SELECT 提亮防晒凝胶（薰衣草粉）

**What it does:** 防晒加提亮，一支完成：SPF50+ PA++++，薰衣草粉色带来通透感，皮脂阻隔配方帮助减少油光。可用香皂洗掉。

**Why it is good:** 采用皮脂阻隔粉末配方，帮助减少油光。还含有美容保湿成分：3种玻尿酸、3种维生素C、CICA、水溶性胶原蛋白、胎盘提取物、角鲨烷和水解弹性蛋白。

**Key features:**

- SPF50+ / PA++++；UV耐水性★
- 薰衣草粉色 — 提亮肤色观感（妆效）
- 皮脂阻隔粉末配方，抑制油光
- 可用香皂卸除
- 美容保湿成分：3种玻尿酸、3种维生素C、CICA、水溶性胶原蛋白、胎盘提取物、角鲨烷、水解弹性蛋白
- 3种无添加：无酒精、无Paraben、无矿物油

**Best suited for:** 想要防晒同时让肤色看起来更明亮通透的顾客；在意油光的油性肌肤。

**Limitations:** 提亮属于妆效，并不会改变皮肤本身。请涂抹足量，出汗或擦拭后补涂。伤口或湿疹部位请勿使用；出现刺激时请停用。

**Say to the customer:** “这款防晒凝胶是薰衣草粉色的。可以让皮肤看起来更亮、更通透，还能抑制油光。SPF50+，用香皂可以洗掉。”

**Dose / how to use (`dose`):** 在脸部和身体均匀涂抹足量，出汗或用毛巾擦拭后请补涂。可用香皂洗掉。

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 提亮防曬凝膠（薰衣草粉）

**Name:** S SELECT 提亮防曬凝膠（薰衣草粉）

**What it does:** 防曬加提亮，一支完成：SPF50+ PA++++，薰衣草粉色帶來通透感，皮脂阻隔配方幫助減少油光。可用香皂洗掉。

**Why it is good:** 採用皮脂阻隔粉末配方，幫助減少油光。還含有美容保濕成分：3種玻尿酸、3種維生素C、CICA、水溶性膠原蛋白、胎盤萃取物、角鯊烷和水解彈性蛋白。

**Key features:**

- SPF50+ / PA++++；UV耐水性★
- 薰衣草粉色 — 提亮膚色觀感（妝效）
- 皮脂阻隔粉末配方，抑制油光
- 可用香皂卸除
- 美容保濕成分：3種玻尿酸、3種維生素C、CICA、水溶性膠原蛋白、胎盤萃取物、角鯊烷、水解彈性蛋白
- 3種無添加：無酒精、無Paraben、無礦物油

**Best suited for:** 想要防曬同時讓膚色看起來更明亮通透的顧客；在意油光的油性肌膚。

**Limitations:** 提亮屬於妝效，並不會改變皮膚本身。請塗抹足量，出汗或擦拭後補塗。傷口或濕疹部位請勿使用；出現刺激時請停用。

**Say to the customer:** “這款防曬凝膠是薰衣草粉色的。可以讓皮膚看起來更亮、更通透，還能抑制油光。SPF50+，用香皂可以洗掉。”

**Dose / how to use (`dose`):** 在臉部和身體均勻塗抹足量，出汗或用毛巾擦拭後請補塗。可用香皂洗掉。

##### Japanese (日本語) (`ja`) — エスセレクト トーンアップ UVカットジェル ラベンダーピンク

**Name:** エスセレクト トーンアップ UVカットジェル ラベンダーピンク

**What it does:** 日やけ止めと明るい肌印象を1本で。SPF50+・PA++++、ラベンダーピンクで透明感のある仕上がりにし、皮脂ブロック処方でテカリも防ぎます。せっけんで落とせます。

**Why it is good:** 皮脂ブロックパウダー処方でテカリを防ぎます。美容保湿成分として、3種のヒアルロン酸、3種のビタミンC、CICA、水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチンも配合しています。

**Key features:**

- SPF50+／PA++++・UV耐水性★
- ラベンダーピンクで肌を明るく見せる（メイク効果）
- 皮脂ブロックパウダー処方でテカリを防ぐ
- せっけんで落とせる
- 美容保湿成分：3種のヒアルロン酸、3種のビタミンC、CICA、水溶性コラーゲン、プラセンタエキス、スクワラン、加水分解エラスチン
- 3つの無添加：アルコール、パラベン、鉱物油 不使用

**Best suited for:** 日やけ止めと同時に肌を明るく見せたい方、テカリが気になる脂性肌の方に。

**Limitations:** トーンアップはメイク効果であり、肌そのものが変わるわけではありません。十分な量を塗り、汗をかいたりタオルで拭いた後は塗り直してください。傷や湿疹のある部位には使えません。肌に異常が出たら使用を中止してください。

**Say to the customer:** 「こちらはラベンダーピンクの日やけ止めジェルです。肌を明るく透明感のある印象にして、テカリも防ぎます。SPF50+で、せっけんで落とせます。」

**Dose / how to use (`dose`):** 顔とからだに十分な量をムラなく塗り、汗をかいたりタオルで拭いたあとは塗り直してください。せっけんで落とせます。

### 5.13 エスセレクト パイルズEXα HIGH — `piles-exa`

- **Japanese name:** エスセレクト パイルズEXα HIGH
- **English name:** S SELECT Piles EXα HIGH (270 tablets)
- **Brand key:** `sselect`
- **Category:** `medicine`
- **Maker:** Kobayashi 小林薬品工業（S SELECT）
- **Size:** 270錠
- **OTC classification:** 第3類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/piles-photo.jpg`
- **Official source recorded in the Space:** https://s3-ap-northeast-1.amazonaws.com/medley-medicine/otcpdf/F01100067163_20230113.pdf
- **Tags:** `effect`
- **Concerns:** `joints`, `fatigue`
- **Search keywords (`kw`):** piles ex hai alpha kobayashi 小林薬品工業 パイルズEXハイα vitamin b eyestrain stiff shoulders back pain alinamin アリナミン アリナミンEX パイルズ 眼精疲労 肩こり 腰痛 眼疲劳 眼疲勞 肩こり 肩酸 ビタミンB エスセレクト

#### Staff-only detail (Japanese)

**What it is:** 第3類医薬品のビタミンB1・B6・B12主薬製剤です。PMDAでの販売名は「パイルズEXハイα」で、製造販売元は小林薬品工業。スギ薬局ではS SELECTブランドで販売されています（痔の薬ではありません）。公式の効能・効果は、次の諸症状の緩和：眼精疲労（慢性的な目の疲れ及びそれに伴う目のかすみ・目の奥の痛み）、筋肉痛・関節痛（肩・腰・肘・膝痛、肩こり、五十肩など）、手足のしびれ、神経痛。あわせて、肉体疲労時・妊娠授乳期・病中病後の体力低下時のビタミンB1・B2・B6・B12の補給にも使われます。

**Why:** 3錠中に8種の有効成分を配合した黄色のフィルムコーティング錠です。ビスベンチアミン（ビタミンB1誘導体）を中心に、B2・B6・B12、天然型ビタミンE、ニコチン酸アミド、パントテン酸カルシウム、ガンマ-オリザノールを組み合わせています。1日1回の服用で続けやすい設計です。

**Features:**

- 製造販売元：小林薬品工業株式会社（PMDA販売名：パイルズEXハイα）
- 成分・分量（3錠中）：ビスベンチアミン（ビタミンB1誘導体）114.28mg
- ピリドキシン塩酸塩（ビタミンB6）100mg／シアノコバラミン（ビタミンB12）1,500μg
- コハク酸d-α-トコフェロール（天然型ビタミンE）100mg
- ニコチン酸アミド60mg／パントテン酸カルシウム30mg
- リボフラビン（ビタミンB2）10mg／ガンマ-オリザノール10mg
- 用法・用量：成人（15歳以上）1回2〜3錠・1日1回、食後すぐに、水またはお湯でかまずに服用
- 15歳未満は服用しないこと
- 270錠入り（黄色のフィルムコーティング錠）

**Best for:** 眼精疲労・肩こり・腰痛・手足のしびれなどが気になり、1日1回のビタミン剤を探している15歳以上の方に。

**Limits / cautions:** 公式の注意事項：治療中の方、本剤や薬でアレルギーを起こしたことがある方は、服用前に医師・薬剤師・登録販売者に相談してください。発疹・かゆみ、吐き気・嘔吐、胃部不快感が現れたら服用を中止して相談してください。軟便・下痢・便秘が起こることがあります。ビタミンB2により尿が黄色くなることがありますが、心配ありません。上記の症状について約1ヶ月使っても改善しない場合は中止し、医師・薬剤師に相談してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Bisbentiamine (a vitamin B1 derivative) 114.28mg per 3 tablets — vitamin B1 that works on eyestrain, stiff shoulders and lower back pain
- Vitamin B6 100mg — works together with B1 and B12 on the nerves and muscles behind stiff shoulders and back pain
- Vitamin B12 1,500μg — supports nerve function, helping with eyestrain, stiff shoulders and back pain
- Natural-type vitamin E 100mg — promotes blood flow, helping to ease stiff shoulders and back pain
- Riboflavin (vitamin B2) 10mg — supports the body's energy metabolism alongside the other B vitamins
- Nicotinamide 60mg — a B-group vitamin that supports energy metabolism and the health of skin and mucous membranes
- Calcium pantothenate 30mg — vitamin B5, which supports energy metabolism
- γ-Oryzanol 10mg — a rice-bran component that supports the autonomic nerves

**Simplified Chinese (简体中文):**

- 双苯酰硫胺（维生素B1衍生物）114.28mg（每3片中）——作用于眼疲劳、肩酸和腰痛的维生素B1
- 维生素B6 100mg——与B1、B12一起，作用于与肩酸、腰痛相关的神经和肌肉
- 维生素B12 1,500μg——帮助维持神经功能，缓解眼疲劳、肩酸和腰痛
- 天然型维生素E 100mg——促进血液循环，帮助缓解肩酸和腰痛
- 核黄素（维生素B2）10mg——与其他B族维生素一起，帮助身体的能量代谢
- 烟酰胺60mg——帮助能量代谢和皮肤、黏膜健康的B族维生素
- 泛酸钙30mg——帮助能量代谢的维生素B5
- γ-谷维素10mg——源自米糠的成分，帮助自主神经功能

**Traditional Chinese (繁體中文):**

- 雙苯醯硫胺（維生素B1衍生物）114.28mg（每3片中）——作用於眼疲勞、肩酸和腰痛的維生素B1
- 維生素B6 100mg——與B1、B12一起，作用於與肩酸、腰痛相關的神經和肌肉
- 維生素B12 1,500μg——幫助維持神經功能，緩解眼疲勞、肩酸和腰痛
- 天然型維生素E 100mg——促進血液循環，幫助緩解肩酸和腰痛
- 核黃素（維生素B2）10mg——與其他B族維生素一起，幫助身體的能量代謝
- 菸鹼醯胺60mg——幫助能量代謝和皮膚、黏膜健康的B族維生素
- 泛酸鈣30mg——幫助能量代謝的維生素B5
- γ-穀維素10mg——源自米糠的成分，幫助自律神經功能

**Japanese (日本語):**

- ビスベンチアミン（ビタミンB1誘導体）114.28mg（3錠中） — 眼精疲労・肩こり・腰痛に働くビタミンB1です
- ビタミンB6 100mg — B1・B12とともに、肩こりや腰痛に関わる神経や筋肉に働きます
- ビタミンB12 1,500μg — 神経の機能を支え、眼精疲労・肩こり・腰痛を助けます
- 天然型ビタミンE 100mg — 血行を促し、肩こりや腰痛の緩和を助けます
- リボフラビン（ビタミンB2）10mg — 他のB群とともに、体のエネルギー代謝を支えます
- ニコチン酸アミド60mg — エネルギー代謝や皮膚・粘膜の健康を支えるビタミンB群です
- パントテン酸カルシウム30mg — エネルギー代謝を支えるビタミンB5です
- ガンマ-オリザノール10mg — 米ぬか由来の成分で、自律神経の働きを支えます

#### Customer text by language

##### English (`en`) — S SELECT Piles EXα HIGH (270 tablets)

**Name:** S SELECT Piles EXα HIGH (270 tablets)

**What it does:** A once-a-day vitamin B medicine for eyestrain, stiff shoulders and lower back pain — vitamin B1, B6 and B12 with vitamin E, in a schedule that is easy to keep up.

**Why it is good:** Made by Kobayashi Yakuhin (PMDA name: Piles EX Hai α) and sold at Sugi under the S SELECT brand — it is a vitamin B1/B6/B12 medicine, not a haemorrhoid treatment. Per 3 tablets it combines bisbentiamine 114.28mg with B6 100mg, B12 1,500μg, natural vitamin E 100mg, riboflavin (B2) 10mg, nicotinamide 60mg, calcium pantothenate 30mg and γ-oryzanol 10mg.

**Key features:**

- Vitamin B1/B6/B12 preparation (Class 3 OTC medicine)
- For eyestrain, muscle and joint pain (stiff shoulders, back pain), numbness in the hands and feet, and neuralgia
- Dosage: adults 15 and over — 2–3 tablets once a day, right after a meal, swallowed without chewing; under 15 — do NOT use
- Per 3 tablets: bisbentiamine 114.28mg, vitamin B6 100mg, vitamin B12 1,500μg, natural vitamin E 100mg, vitamin B2 10mg, nicotinamide 60mg, calcium pantothenate 30mg, γ-oryzanol 10mg
- 270 tablets

**Best suited for:** Customers aged 15 and over with eyestrain, stiff shoulders, lower back pain or numbness who want a once-a-day vitamin B medicine.

**Limitations:** From the official label: consult a doctor, pharmacist or registered seller before use if you are under treatment or have had an allergic reaction to a medicine. Stop and consult if a rash or itching, nausea or vomiting, or stomach discomfort appears. Loose stools, diarrhoea or constipation may occur. Vitamin B2 may turn urine yellow — this is harmless. If there is no improvement after about a month, stop and consult a doctor or pharmacist.

**Say to the customer:** “This is a vitamin B medicine for tired eyes, stiff shoulders and back pain. Adults take 2 or 3 tablets once a day, right after a meal. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Adults (15 and over): 2–3 tablets, once a day, right after a meal, with water or warm water, swallowed without chewing. Under 15: do not use. (270 tablets.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT Piles EXα HIGH（270片）

**Name:** S SELECT Piles EXα HIGH（270片）

**What it does:** 针对眼疲劳、肩酸和腰痛的维生素B类药品，每天只需服用1次——含维生素B1、B6、B12和维生素E，容易坚持。

**Why it is good:** 由小林药品工业制造（PMDA登记名为 Piles EX Hai α），在SUGI以S SELECT品牌销售——这是维生素B1/B6/B12制剂，并非痔疮药。每3片含双苯酰硫胺114.28mg、维生素B6 100mg、维生素B12 1,500μg、天然型维生素E 100mg、核黄素（B2）10mg、烟酰胺60mg、泛酸钙30mg、γ-谷维素10mg。

**Key features:**

- 维生素B1/B6/B12制剂（第3类医药品）
- 适用于眼疲劳、肌肉痛・关节痛（肩酸、腰痛等）、手脚麻木、神经痛
- 用法用量：15岁以上成人 每次2–3片、每日1次，饭后立即用水或温水送服，请勿嚼碎；15岁以下请勿服用
- 每3片：双苯酰硫胺114.28mg、维生素B6 100mg、维生素B12 1,500μg、天然型维生素E 100mg、维生素B2 10mg、烟酰胺60mg、泛酸钙30mg、γ-谷维素10mg
- 270片

**Best suited for:** 15岁以上、有眼疲劳、肩酸、腰痛或手脚麻木困扰，想选每日1次维生素B类药品的顾客。

**Limitations:** 官方注意事项：正在接受治疗，或曾对药物过敏的人，服用前请咨询医生、药剂师或登录贩卖者。出现皮疹、瘙痒、恶心呕吐或胃部不适时，请停用并咨询。可能会出现软便、腹泻或便秘。维生素B2可能使尿液变黄，无需担心。服用约1个月仍无改善，请停用并咨询医生或药剂师。

**Say to the customer:** “这是维生素B类药品，针对眼疲劳、肩酸和腰痛。成人每次2到3片，每天1次，饭后立即服用。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 15岁以上成人：每次2–3片、每日1次，饭后立即用水或温水送服，请勿嚼碎。15岁以下请勿服用。（270片。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT Piles EXα HIGH（270片）

**Name:** S SELECT Piles EXα HIGH（270片）

**What it does:** 針對眼疲勞、肩酸和腰痛的維生素B類藥品，每天只需服用1次——含維生素B1、B6、B12和維生素E，容易堅持。

**Why it is good:** 由小林藥品工業製造（PMDA登記名為 Piles EX Hai α），在SUGI以S SELECT品牌銷售——這是維生素B1/B6/B12製劑，並非痔瘡藥。每3片含雙苯醯硫胺114.28mg、維生素B6 100mg、維生素B12 1,500μg、天然型維生素E 100mg、核黃素（B2）10mg、菸鹼醯胺60mg、泛酸鈣30mg、γ-穀維素10mg。

**Key features:**

- 維生素B1/B6/B12製劑（第3類醫藥品）
- 適用於眼疲勞、肌肉痛・關節痛（肩酸、腰痛等）、手腳麻木、神經痛
- 用法用量：15歲以上成人 每次2–3片、每日1次，飯後立即用水或溫水送服，請勿嚼碎；15歲以下請勿服用
- 每3片：雙苯醯硫胺114.28mg、維生素B6 100mg、維生素B12 1,500μg、天然型維生素E 100mg、維生素B2 10mg、菸鹼醯胺60mg、泛酸鈣30mg、γ-穀維素10mg
- 270片

**Best suited for:** 15歲以上、有眼疲勞、肩酸、腰痛或手腳麻木困擾，想選每日1次維生素B類藥品的顧客。

**Limitations:** 官方注意事項：正在接受治療，或曾對藥物過敏的人，服用前請諮詢醫生、藥劑師或登錄販賣者。出現皮疹、搔癢、噁心嘔吐或胃部不適時，請停用並諮詢。可能會出現軟便、腹瀉或便秘。維生素B2可能使尿液變黃，無需擔心。服用約1個月仍無改善，請停用並諮詢醫生或藥劑師。

**Say to the customer:** “這是維生素B類藥品，針對眼疲勞、肩酸和腰痛。成人每次2到3片，每天1次，飯後立即服用。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 15歲以上成人：每次2–3片、每日1次，飯後立即用水或溫水送服，請勿嚼碎。15歲以下請勿服用。（270片。）

##### Japanese (日本語) (`ja`) — エスセレクト パイルズEXα HIGH（270錠）

**Name:** エスセレクト パイルズEXα HIGH（270錠）

**What it does:** 眼精疲労・肩こり・腰痛のための、1日1回のビタミンBのお薬です。ビタミンB1・B6・B12にビタミンEなどを組み合わせ、続けやすい服用回数です。

**Why it is good:** 製造販売元は小林薬品工業で、PMDAでの販売名は「パイルズEXハイα」です（痔の薬ではありません）。3錠中に、ビスベンチアミン114.28mg、ビタミンB6 100mg、ビタミンB12 1,500μg、天然型ビタミンE 100mg、リボフラビン（B2）10mg、ニコチン酸アミド60mg、パントテン酸カルシウム30mg、ガンマ-オリザノール10mgを配合しています。

**Key features:**

- ビタミンB1・B6・B12製剤（第3類医薬品）
- 眼精疲労、筋肉痛・関節痛（肩こり・腰痛など）、手足のしびれ、神経痛の緩和に
- 用法・用量：成人（15歳以上）1回2〜3錠・1日1回、食後すぐに、かまずに服用／15歳未満は服用しない
- 3錠中：ビスベンチアミン114.28mg、ビタミンB6 100mg、ビタミンB12 1,500μg、天然型ビタミンE 100mg、ビタミンB2 10mg、ニコチン酸アミド60mg、パントテン酸カルシウム30mg、ガンマ-オリザノール10mg
- 270錠入り

**Best suited for:** 眼精疲労・肩こり・腰痛・手足のしびれが気になり、1日1回のビタミン剤を探している15歳以上の方に。

**Limitations:** 公式の注意事項：治療中の方、薬でアレルギーを起こしたことがある方は、服用前に医師・薬剤師・登録販売者に相談してください。発疹・かゆみ、吐き気・嘔吐、胃部不快感が現れたら服用を中止して相談してください。軟便・下痢・便秘が起こることがあります。ビタミンB2により尿が黄色くなることがありますが、心配ありません。約1ヶ月使っても改善しない場合は中止し、医師・薬剤師に相談してください。ご購入前に薬剤師または登録販売者にご相談ください。

**Say to the customer:** 「こちらは眼精疲労・肩こり・腰痛のためのビタミンBのお薬です。15歳以上は1回2〜3錠を1日1回、食後すぐに飲みます。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 成人（15歳以上）：1回2〜3錠・1日1回、食後すぐに、水またはお湯でかまずに服用してください。15歳未満は服用しないでください。（270錠入り。）

### 5.14 エリクシール デーケアレボリューション ＋ ba — `elixir-std`

- **Japanese name:** エリクシール デーケアレボリューション ＋ ba
- **English name:** ELIXIR Day Care Revolution + ba (35mL)
- **Brand key:** `elixir`
- **Category:** `sunscreen`
- **Maker:** Shiseido 資生堂
- **Size:** 35mL
- **Quasi-drug:** yes (医薬部外品)
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/elixir-std-photo.jpg`
- **Tags:** `moisture`, `quality`
- **Concerns:** `sunDaily`, `drySkin`, `makeup`
- **Search keywords (`kw`):** elixir day care revolution uv emulsion shiseido エリクシール 資生堂 资生堂 資生堂 乳液 spf aging エイジング

#### Staff-only detail (Japanese)

**What it is:** 資生堂エリクシールの朝用UV乳液（医薬部外品）です。SPF50+・PA++++。朝、化粧水のあとにこれ1本で、乳液・化粧下地・UVプロテクターの3役を果たします。

**Why:** 有効成分トラネキサム酸が肌荒れを防ぎます。美容成分として、ハリとうるおいのためのミトケアエッセンス、コラーゲンGL、イノシトールGLを配合。資生堂の微粒子UV美容処方です。1回量は1円玉大が目安で、1本で約2ヶ月使えます。

**Features:**

- 乳液・化粧下地・UVプロテクターの3役＋化粧もち効果
- 有効成分：トラネキサム酸（肌荒れ防止）
- 美容成分：ミトケアエッセンス、コラーゲンGL、イノシトールGL
- 資生堂の微粒子UV美容処方
- アクアフローラルの香り
- 単品使用時は洗顔料・せっけんで落とせる
- 35mL／1回1円玉大が目安、約2ヶ月分

**Best for:** 朝の1ステップでエイジングケアと強い紫外線対策を済ませたい方、ハリとうるおいが気になる乾燥肌の方に。

**Limits / cautions:** 使用量が少ないと十分な紫外線防御効果が得られません。目安量をお使いください。単品で使う場合は、洗顔料・せっけんで落とせます。肌に異常が出たら使用を中止し、傷のある部位には使わないでください。

#### Also in this product (`SUPPORTS`)

**English:**

- Tranexamic acid — the active ingredient; it helps prevent skin roughness
- Mito-Care Essence — supports firmness and moisture for plump, firm-looking skin
- Collagen GL — supports moisture and firmness
- Inositol GL — helps keep the skin moisturised and in good condition

**Simplified Chinese (简体中文):**

- 氨甲环酸——有效成分，帮助预防肌肤粗糙
- Mito-Care精华——帮助紧致和保湿，让肌肤看起来饱满有弹性
- 胶原蛋白GL——帮助保湿和紧致
- 肌醇GL——帮助肌肤保持水润和健康状态

**Traditional Chinese (繁體中文):**

- 氨甲環酸——有效成分，幫助預防肌膚粗糙
- Mito-Care精華——幫助緊緻和保濕，讓肌膚看起來飽滿有彈性
- 膠原蛋白GL——幫助保濕和緊緻
- 肌醇GL——幫助肌膚保持水潤和健康狀態

**Japanese (日本語):**

- トラネキサム酸 — 有効成分で、肌荒れを防ぎます
- ミトケアエッセンス — ハリとうるおいを支え、ふっくらしたハリ感を助けます
- コラーゲンGL — うるおいとハリを支えます
- イノシトールGL — 肌のうるおいと健やかな状態を保ちます

#### Customer text by language

##### English (`en`) — ELIXIR Day Care Revolution + ba (35mL)

**Name:** ELIXIR Day Care Revolution + ba (35mL)

**What it does:** One morning tube that does three jobs: emulsion, makeup base and SPF50+ UV protector in one, with care for firmness and moisture and a long-lasting makeup-hold effect.

**Why it is good:** Its active ingredient is tranexamic acid, which helps prevent skin roughness. Beauty ingredients include Mito-Care Essence (for firmness and moisture), Collagen GL and inositol GL, in Shiseido's micro-UV beauty formula. Use about a 1-yen-coin amount — one tube lasts about 2 months.

**Key features:**

- 3-in-1: emulsion + makeup base + UV protector, with long-lasting makeup-hold effect
- Active ingredient: tranexamic acid (roughness prevention)
- Beauty ingredients: Mito-Care Essence, Collagen GL, inositol GL
- Micro-UV beauty formula (Shiseido)
- Aqua floral fragrance
- Removable with facial cleanser or soap when worn on its own
- 35mL — about a 1-yen-coin amount per use, roughly 2 months per tube

**Best suited for:** Customers who want aging care and strong UV protection in one morning step; dry skin that wants firmness and moisture.

**Limitations:** Using too little gives insufficient UV protection — use the full recommended amount. When worn on its own, it can be removed with facial cleanser or soap. Stop use if irritation appears; do not use on wounds.

**Say to the customer:** “This is ELIXIR from Shiseido. In the morning it is your moisturizer, makeup base and sunscreen in one, SPF50+. It also cares for firmness. Please use about a coin-sized amount.”

**Dose / how to use (`dose`):** In the morning, after lotion, apply about a 1-yen-coin amount over the whole face. Using too little gives insufficient UV protection. (One tube lasts about 2 months.)

##### Simplified Chinese (简体中文) (`sc`) — ELIXIR 怡丽丝尔 日间护理UV乳液（标准款，35mL）

**Name:** ELIXIR 怡丽丝尔 日间护理UV乳液（标准款，35mL）

**What it does:** 早晨一支完成三件事：乳液、妆前乳和SPF50+防晒三合一，兼顾紧致和保湿护理，持妆效果持久。

**Why it is good:** 有效成分为氨甲环酸，帮助预防肌肤粗糙。美容成分包括Mito-Care精华（弹润保湿）、胶原蛋白GL和肌醇GL，采用资生堂微米UV美容配方。每次约使用1日元硬币大小，一支约可用2个月。

**Key features:**

- 三合一：乳液＋妆前乳＋防晒，并有持久持妆效果
- 有效成分：氨甲环酸（预防肌肤粗糙）
- 美容成分：Mito-Care精华、胶原蛋白GL、肌醇GL
- 资生堂微米UV美容配方
- 水生花香
- 单独使用时可用洁面产品或香皂卸除
- 35mL — 每次约1日元硬币量，一支约2个月

**Best suited for:** 想在早晨一步完成抗老护理和强效防晒的顾客；在意紧致和保湿的干性肌肤。

**Limitations:** 用量不足会导致防晒效果不足，请使用足量。单独使用时，可用洁面产品或香皂卸除。出现刺激时请停用；伤口部位请勿使用。

**Say to the customer:** “这是资生堂的ELIXIR。早上用这一支，就是乳液、妆前和防晒三合一，SPF50+。还能护理紧致。请用约一枚硬币大小的量。”

**Dose / how to use (`dose`):** 早晨在化妆水之后，取约1日元硬币大小涂满全脸。用量太少防晒效果不足。（一支约可用2个月。）

##### Traditional Chinese (繁體中文) (`tc`) — ELIXIR 怡麗絲爾 日間護理UV乳液（標準款，35mL）

**Name:** ELIXIR 怡麗絲爾 日間護理UV乳液（標準款，35mL）

**What it does:** 早晨一支完成三件事：乳液、妝前乳和SPF50+防曬三合一，兼顧緊緻和保濕護理，持妝效果持久。

**Why it is good:** 有效成分為氨甲環酸，幫助預防肌膚粗糙。美容成分包括Mito-Care精華（彈潤保濕）、膠原蛋白GL和肌醇GL，採用資生堂微米UV美容配方。每次約使用1日圓硬幣大小，一支約可用2個月。

**Key features:**

- 三合一：乳液＋妝前乳＋防曬，並有持久持妝效果
- 有效成分：氨甲環酸（預防肌膚粗糙）
- 美容成分：Mito-Care精華、膠原蛋白GL、肌醇GL
- 資生堂微米UV美容配方
- 水生花香
- 單獨使用時可用潔面產品或香皂卸除
- 35mL — 每次約1日圓硬幣量，一支約2個月

**Best suited for:** 想在早晨一步完成抗老護理和強效防曬的顧客；在意緊緻和保濕的乾性肌膚。

**Limitations:** 用量不足會導致防曬效果不足，請使用足量。單獨使用時，可用潔面產品或香皂卸除。出現刺激時請停用；傷口部位請勿使用。

**Say to the customer:** “這是資生堂的ELIXIR。早上用這一支，就是乳液、妝前和防曬三合一，SPF50+。還能護理緊緻。請用約一枚硬幣大小的量。”

**Dose / how to use (`dose`):** 早晨在化妝水之後，取約1日圓硬幣大小塗滿全臉。用量太少防曬效果不足。（一支約可用2個月。）

##### Japanese (日本語) (`ja`) — エリクシール デーケアレボリューション ＋ ba（35mL）

**Name:** エリクシール デーケアレボリューション ＋ ba（35mL）

**What it does:** 朝の1本で3役です。乳液・化粧下地・SPF50+のUVプロテクターが1本で済み、ハリとうるおいのケアと、化粧もちの良さも備えています。

**Why it is good:** 有効成分トラネキサム酸が肌荒れを防ぎます。美容成分として、ハリとうるおいのためのミトケアエッセンス、コラーゲンGL、イノシトールGLを配合。資生堂の微粒子UV美容処方です。1回量は1円玉大が目安で、1本で約2ヶ月使えます。

**Key features:**

- 乳液・化粧下地・UVプロテクターの3役＋化粧もち効果
- 有効成分：トラネキサム酸（肌荒れ防止）
- 美容成分：ミトケアエッセンス、コラーゲンGL、イノシトールGL
- 資生堂の微粒子UV美容処方
- アクアフローラルの香り
- 単品使用時は洗顔料・せっけんで落とせる
- 35mL／1回1円玉大が目安、約2ヶ月分

**Best suited for:** 朝の1ステップでエイジングケアと強い紫外線対策を済ませたい方、ハリとうるおいが気になる乾燥肌の方に。

**Limitations:** 使用量が少ないと十分な紫外線防御効果が得られません。目安量をお使いください。単品で使う場合は、洗顔料・せっけんで落とせます。肌に異常が出たら使用を中止し、傷のある部位には使わないでください。

**Say to the customer:** 「こちらは資生堂エリクシールの朝用乳液です。乳液・下地・日やけ止めが1本で済み、SPF50+です。ハリのケアもできます。1円玉くらいの量をしっかり塗ってください。」

**Dose / how to use (`dose`):** 朝、化粧水のあとに、1円玉大ほどを顔全体にのばします。量が少ないと紫外線防御効果が不十分になります。（1本で約2ヶ月分です。）

### 5.15 エリクシール ホワイト デーケアレボリューション ブライトニング ＋ ba — `elixir-bright`

- **Japanese name:** エリクシール ホワイト デーケアレボリューション ブライトニング ＋ ba
- **English name:** ELIXIR White Day Care Revolution Brightening + ba (35mL)
- **Brand key:** `elixir`
- **Category:** `sunscreen`
- **Maker:** Shiseido 資生堂
- **Size:** 35mL
- **Quasi-drug:** yes (医薬部外品)
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/elixir-bright-photo.jpg`
- **Tags:** `effect`, `quality`
- **Concerns:** `sunDaily`, `spots`, `makeup`
- **Search keywords (`kw`):** elixir white brightening uv emulsion shiseido エリクシール 資生堂 资生堂 資生堂 美白 whitening 乳液 spf

#### Staff-only detail (Japanese)

**What it is:** 資生堂エリクシールの薬用美白UV乳液（医薬部外品）です。SPF50+・PA++++。朝にこれ1本で乳液・化粧下地・UVプロテクターの3役を果たします。

**Why:** 美白有効成分m-トラネキサム酸がメラニンの生成を抑え、シミ・そばかすを防ぎます（これが公式の「美白」の意味です）。クリアコラEXで透明感とハリをサポートし、ミトケアエッセンスとコラーゲンGLも配合しています。

**Features:**

- 乳液・化粧下地・UVプロテクターの3役
- 美白有効成分：m-トラネキサム酸 — メラニンの生成を抑え、シミ・そばかすを防ぐ
- クリアコラEXで透明感とハリ
- ミトケアエッセンス・コラーゲンGL配合（美容成分）
- 資生堂の微粒子UV美容処方
- 単品使用時は洗顔料・せっけんで落とせる
- アクアフローラルの香り／35mL

**Best for:** シミやくすみが気になり、美白ケア・ハリケア・SPF50+を朝の1ステップで済ませたい方に。

**Limits / cautions:** 使用量が少ないと表示どおりのSPFが得られません。十分な量をお使いください。単品で使う場合は、洗顔料・せっけんで落とせます。美白とは、メラニンの生成を抑えてシミ・そばかすを防ぐことで、肌を漂白するものではありません。肌に異常が出たら使用を中止し、傷のある部位には使わないでください。

#### Also in this product (`SUPPORTS`)

**English:**

- m-Tranexamic acid — suppresses melanin production to prevent spots and freckles
- Clear Colla EX — supports a clear, translucent look and firmness
- Mito-Care Essence — supports firmness and moisture for plump, firm-looking skin
- Collagen GL — supports moisture and firmness

**Simplified Chinese (简体中文):**

- m-氨甲环酸——抑制黑色素生成，预防色斑和雀斑
- Clear Colla EX——帮助通透感和紧致感
- Mito-Care精华——帮助紧致和保湿，让肌肤看起来饱满有弹性
- 胶原蛋白GL——帮助保湿和紧致

**Traditional Chinese (繁體中文):**

- m-氨甲環酸——抑制黑色素生成，預防色斑和雀斑
- Clear Colla EX——幫助通透感和緊緻感
- Mito-Care精華——幫助緊緻和保濕，讓肌膚看起來飽滿有彈性
- 膠原蛋白GL——幫助保濕和緊緻

**Japanese (日本語):**

- m-トラネキサム酸 — メラニンの生成を抑え、シミ・そばかすを防ぎます
- クリアコラEX — 透明感とハリを支えます
- ミトケアエッセンス — ハリとうるおいを支え、ふっくらしたハリ感を助けます
- コラーゲンGL — うるおいとハリを支えます

#### Customer text by language

##### English (`en`) — ELIXIR White Day Care Revolution Brightening + ba (35mL)

**Name:** ELIXIR White Day Care Revolution Brightening + ba (35mL)

**What it does:** Whitening care, firmness care and SPF50+ in one morning tube: it is your emulsion, makeup base and sunscreen in one, and its whitening active ingredient suppresses melanin to prevent spots and freckles.

**Why it is good:** Its whitening active ingredient, m-tranexamic acid, suppresses melanin production to help prevent spots and freckles — that is the official meaning of “whitening” (美白) in Japan. Clear Colla EX supports transparency and firmness, together with Mito-Care Essence and Collagen GL.

**Key features:**

- 3-in-1: emulsion + makeup base + UV protector
- Whitening active: m-tranexamic acid — suppresses melanin, prevents spots and freckles
- Clear Colla EX for transparency and firmness
- Mito-Care Essence and Collagen GL (beauty ingredients)
- Micro-UV beauty formula (Shiseido)
- Removable with facial cleanser or soap when worn on its own
- Aqua floral fragrance; 35mL

**Best suited for:** Customers worried about spots and dullness who want whitening care, firmness care and SPF50+ in one morning step.

**Limitations:** Use a sufficient amount, or the labelled SPF will not be reached. When worn on its own, it can be removed with facial cleanser or soap. “Whitening” means preventing spots and freckles by suppressing melanin — it does not bleach the skin. Stop use if irritation appears; do not use on wounds.

**Say to the customer:** “This is ELIXIR's brightening type. It is a moisturizer, makeup base and SPF50+ sunscreen in one, and its active ingredient helps prevent dark spots. Please use a coin-sized amount.”

**Dose / how to use (`dose`):** In the morning, after lotion, apply about a 1-yen-coin amount over the whole face. Using too little will not give the labelled SPF. (One tube lasts about 2 months.)

##### Simplified Chinese (简体中文) (`sc`) — ELIXIR 怡丽丝尔 美白日间护理UV乳液（35mL）

**Name:** ELIXIR 怡丽丝尔 美白日间护理UV乳液（35mL）

**What it does:** 美白护理、紧致护理和SPF50+，一支搞定早晨：乳液、妆前乳、防晒三合一，美白有效成分抑制黑色素生成，预防色斑和雀斑。

**Why it is good:** 美白有效成分m-氨甲环酸能抑制黑色素生成，预防色斑和雀斑——这正是日本“美白”的官方含义。Clear Colla EX带来通透感和紧致感，另含Mito-Care精华和胶原蛋白GL。

**Key features:**

- 三合一：乳液＋妆前乳＋防晒
- 美白有效成分：m-氨甲环酸 — 抑制黑色素，预防色斑和雀斑
- Clear Colla EX，兼顾通透感与紧致
- 含Mito-Care精华和胶原蛋白GL（美容成分）
- 资生堂微米UV美容配方
- 单独使用时可用洁面产品或香皂卸除
- 水生花香；35mL

**Best suited for:** 在意色斑和暗沉，想在早晨一步完成美白护理、紧致护理和SPF50+防晒的顾客。

**Limitations:** 用量不足达不到标示的SPF值，请使用足量。单独使用时可用洁面产品或香皂卸除。所谓美白是指抑制黑色素、预防色斑雀斑，并非漂白皮肤。出现刺激时请停用；伤口部位请勿使用。

**Say to the customer:** “这是ELIXIR的美白款。乳液、妆前和SPF50+防晒三合一，有效成分可以帮助预防色斑。请用约一枚硬币大小的量。”

**Dose / how to use (`dose`):** 早晨在化妆水之后，取约1日元硬币大小涂满全脸。用量不足达不到标示的SPF。（一支约可用2个月。）

##### Traditional Chinese (繁體中文) (`tc`) — ELIXIR 怡麗絲爾 美白日間護理UV乳液（35mL）

**Name:** ELIXIR 怡麗絲爾 美白日間護理UV乳液（35mL）

**What it does:** 美白護理、緊緻護理和SPF50+，一支搞定早晨：乳液、妝前乳、防曬三合一，美白有效成分抑制黑色素生成，預防色斑和雀斑。

**Why it is good:** 美白有效成分m-氨甲環酸能抑制黑色素生成，預防色斑和雀斑——這正是日本「美白」的官方含義。Clear Colla EX帶來通透感和緊緻感，另含Mito-Care精華和膠原蛋白GL。

**Key features:**

- 三合一：乳液＋妝前乳＋防曬
- 美白有效成分：m-氨甲環酸 — 抑制黑色素，預防色斑和雀斑
- Clear Colla EX，兼顧通透感與緊緻
- 含Mito-Care精華和膠原蛋白GL（美容成分）
- 資生堂微米UV美容配方
- 單獨使用時可用潔面產品或香皂卸除
- 水生花香；35mL

**Best suited for:** 在意色斑和暗沉，想在早晨一步完成美白護理、緊緻護理和SPF50+防曬的顧客。

**Limitations:** 用量不足達不到標示的SPF值，請使用足量。單獨使用時可用潔面產品或香皂卸除。所謂美白是指抑制黑色素、預防色斑雀斑，並非漂白皮膚。出現刺激時請停用；傷口部位請勿使用。

**Say to the customer:** “這是ELIXIR的美白款。乳液、妝前和SPF50+防曬三合一，有效成分可以幫助預防色斑。請用約一枚硬幣大小的量。”

**Dose / how to use (`dose`):** 早晨在化妝水之後，取約1日圓硬幣大小塗滿全臉。用量不足達不到標示的SPF。（一支約可用2個月。）

##### Japanese (日本語) (`ja`) — エリクシール ホワイト デーケアレボリューション ブライトニング ＋ ba（35mL）

**Name:** エリクシール ホワイト デーケアレボリューション ブライトニング ＋ ba（35mL）

**What it does:** 美白ケア、ハリケア、SPF50+を朝の1本で。乳液・化粧下地・日やけ止めが1本で済み、美白有効成分がメラニンの生成を抑えてシミ・そばかすを防ぎます。

**Why it is good:** 美白有効成分m-トラネキサム酸がメラニンの生成を抑え、シミ・そばかすを防ぎます（これが公式の「美白」の意味です）。クリアコラEXで透明感とハリをサポートし、ミトケアエッセンスとコラーゲンGLも配合しています。

**Key features:**

- 乳液・化粧下地・UVプロテクターの3役
- 美白有効成分：m-トラネキサム酸 — メラニンの生成を抑え、シミ・そばかすを防ぐ
- クリアコラEXで透明感とハリ
- ミトケアエッセンス・コラーゲンGL配合（美容成分）
- 資生堂の微粒子UV美容処方
- 単品使用時は洗顔料・せっけんで落とせる
- アクアフローラルの香り／35mL

**Best suited for:** シミやくすみが気になり、美白ケア・ハリケア・SPF50+を朝の1ステップで済ませたい方に。

**Limitations:** 使用量が少ないと表示どおりのSPFが得られません。十分な量をお使いください。単品で使う場合は、洗顔料・せっけんで落とせます。美白とは、メラニンの生成を抑えてシミ・そばかすを防ぐことで、肌を漂白するものではありません。肌に異常が出たら使用を中止し、傷のある部位には使わないでください。

**Say to the customer:** 「こちらはエリクシールの美白タイプです。乳液・下地・SPF50+の日やけ止めが1本で済み、有効成分がシミを防ぎます。1円玉くらいの量をしっかり塗ってください。」

**Dose / how to use (`dose`):** 朝、化粧水のあとに、1円玉大ほどを顔全体にのばします。量が少ないと表示どおりのSPFが得られません。（1本で約2ヶ月分です。）

### 5.16 エリクシール デーケアレボリューション トーンアップ SP＋ aa ベビーピンク — `elixir-pink`

- **Japanese name:** エリクシール デーケアレボリューション トーンアップ SP＋ aa ベビーピンク
- **English name:** ELIXIR Day Care Revolution Tone Up SP + aa — Baby Pink (35g)
- **Brand key:** `elixir`
- **Category:** `sunscreen`
- **Maker:** Shiseido 資生堂
- **Size:** 35g
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/elixir-pink-photo.jpg`
- **Tags:** `effect`, `quality`
- **Concerns:** `sunDaily`, `makeup`
- **Search keywords (`kw`):** elixir tone up pink uv emulsion shiseido エリクシール 資生堂 资生堂 資生堂 トーンアップ 提亮 乳液 spf

#### Staff-only detail (Japanese)

**What it is:** 資生堂エリクシールの朝用乳液（化粧品）です。SPF50+・PA++++。乳液・化粧下地・UVカット・トーンアップが1本で済みます。

**Why:** ベビーピンクの色が、くすみや影の印象を瞬時に補正し（メイク効果）、明るくハリのある仕上がりにします。乾燥による小じわを目立たなくする効果がメーカーの効能評価試験で確認されています。みずみずしい感触で、洗顔料・せっけんで落とせます。

**Features:**

- 乳液・化粧下地・UVカット・トーンアップの4役
- ベビーピンクでくすみ・影を補正（メイク効果）
- 乾燥による小じわを目立たなくする（メーカー効能評価試験済み）
- みずみずしいテクスチャー
- 洗顔料・せっけんで落とせる（単品使用時）
- アクアフローラルの香り／35g

**Best for:** くすみや疲れた印象が気になり、朝の下地で明るく見せたい方、SPF50+も欲しい方に。

**Limits / cautions:** 使用量が少ないと十分な紫外線防御効果が得られません。トーンアップはメイク効果であり、肌そのものが変わるわけではありません。肌に異常が出たら使用を中止してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Baby-pink tint — instantly corrects the look of dullness and shadows, for a bright, firm-looking finish (a makeup effect); it also makes fine lines from dryness less noticeable (maker efficacy-tested)

**Simplified Chinese (简体中文):**

- 婴儿粉色——即刻修饰暗沉和阴影的观感，呈现明亮紧致的印象（妆效）；也能让干燥引起的细纹不明显（经厂家功效测试）

**Traditional Chinese (繁體中文):**

- 嬰兒粉色——即刻修飾暗沉和陰影的觀感，呈現明亮緊緻的印象（妝效）；也能讓乾燥引起的細紋不明顯（經廠家功效測試）

**Japanese (日本語):**

- ベビーピンクの色 — くすみや影の印象を瞬時に補正し、明るくハリのある仕上がりにします（メイク効果）。乾燥による小じわも目立たなくします（メーカーの効能評価試験済み）

#### Customer text by language

##### English (`en`) — ELIXIR Day Care Revolution Tone Up SP + aa — Baby Pink (35g)

**Name:** ELIXIR Day Care Revolution Tone Up SP + aa — Baby Pink (35g)

**What it does:** A brighter morning face in one tube: emulsion, makeup base, SPF50+ UV protection and tone-up in one, with a baby-pink tint that lifts the look of dullness and shadows for a bright, firm-looking finish.

**Why it is good:** The baby-pink tint instantly corrects the look of dullness and shadows (a makeup effect) for a bright, firm look. The maker states it makes fine lines from dryness less noticeable (efficacy-tested by the maker). It has a fresh texture and can be removed with facial cleanser or soap.

**Key features:**

- Emulsion + makeup base + UV cut + tone-up in one
- Baby-pink tint corrects dullness and shadows (makeup effect)
- Makes dryness fine lines less noticeable (maker efficacy-tested)
- Fresh texture
- Removable with facial cleanser / soap when worn on its own
- Aqua floral fragrance; 35g

**Best suited for:** Customers whose skin looks dull or tired and want a brighter finish plus SPF50+ in their morning base.

**Limitations:** Using too little gives insufficient UV protection. The tone-up is a makeup effect — it does not change the skin itself. Stop use if irritation appears.

**Say to the customer:** “This ELIXIR is the pink tone-up type. It makes dull skin look bright and healthy, with SPF50+ protection. It comes off with your normal face wash.”

**Dose / how to use (`dose`):** In the morning, after lotion, apply an appropriate amount over the whole face as your emulsion and makeup base. Reapply as needed for UV protection.

##### Simplified Chinese (简体中文) (`sc`) — ELIXIR 怡丽丝尔 提亮日间乳液（婴儿粉，35g）

**Name:** ELIXIR 怡丽丝尔 提亮日间乳液（婴儿粉，35g）

**What it does:** 一支让早晨的脸色更明亮：乳液、妆前乳、SPF50+防晒和提亮四合一，婴儿粉色修饰暗沉和阴影的观感，呈现明亮紧致的印象。

**Why it is good:** 婴儿粉色能即刻修饰暗沉和阴影的观感（妆效），呈现明亮紧致的印象。厂家表示可让干燥引起的细纹不明显（经厂家功效测试）。质地清爽，可用洁面产品或香皂卸除。

**Key features:**

- 乳液＋妆前乳＋防晒＋提亮四合一
- 婴儿粉色修饰暗沉与阴影（妆效）
- 让干燥细纹不明显（厂家功效测试）
- 清爽质地
- 可用洁面／香皂卸除（单独使用时）
- 水生花香；35g

**Best suited for:** 肤色看起来暗沉疲惫、想在早晨妆前一步提亮并获得SPF50+防护的顾客。

**Limitations:** 用量不足会导致防晒效果不足。提亮属于妆效，不会改变皮肤本身。出现刺激时请停用。

**Say to the customer:** “这是ELIXIR的粉色提亮款。可以让暗沉的皮肤看起来明亮有气色，还有SPF50+防晒。用普通洁面就能洗掉。”

**Dose / how to use (`dose`):** 早晨在化妆水之后，取适量涂满全脸，作为乳液和妆前乳使用。为了防晒效果，请按需补涂。

##### Traditional Chinese (繁體中文) (`tc`) — ELIXIR 怡麗絲爾 提亮日間乳液（嬰兒粉，35g）

**Name:** ELIXIR 怡麗絲爾 提亮日間乳液（嬰兒粉，35g）

**What it does:** 一支讓早晨的臉色更明亮：乳液、妝前乳、SPF50+防曬和提亮四合一，嬰兒粉色修飾暗沉和陰影的觀感，呈現明亮緊緻的印象。

**Why it is good:** 嬰兒粉色能即刻修飾暗沉和陰影的觀感（妝效），呈現明亮緊緻的印象。廠家表示可讓乾燥引起的細紋不明顯（經廠家功效測試）。質地清爽，可用潔面產品或香皂卸除。

**Key features:**

- 乳液＋妝前乳＋防曬＋提亮四合一
- 嬰兒粉色修飾暗沉與陰影（妝效）
- 讓乾燥細紋不明顯（廠家功效測試）
- 清爽質地
- 可用潔面／香皂卸除（單獨使用時）
- 水生花香；35g

**Best suited for:** 膚色看起來暗沉疲憊、想在早晨妝前一步提亮並獲得SPF50+防護的顧客。

**Limitations:** 用量不足會導致防曬效果不足。提亮屬於妝效，不會改變皮膚本身。出現刺激時請停用。

**Say to the customer:** “這是ELIXIR的粉色提亮款。可以讓暗沉的皮膚看起來明亮有氣色，還有SPF50+防曬。用普通潔面就能洗掉。”

**Dose / how to use (`dose`):** 早晨在化妝水之後，取適量塗滿全臉，作為乳液和妝前乳使用。為了防曬效果，請按需補塗。

##### Japanese (日本語) (`ja`) — エリクシール デーケアレボリューション トーンアップ SP＋ aa ベビーピンク（35g）

**Name:** エリクシール デーケアレボリューション トーンアップ SP＋ aa ベビーピンク（35g）

**What it does:** 朝の顔を明るく見せる1本です。乳液・化粧下地・SPF50+のUVカット・トーンアップが1本で済み、ベビーピンクの色がくすみや影の印象を補正して、明るくハリのある仕上がりにします。

**Why it is good:** ベビーピンクの色が、くすみや影の印象を瞬時に補正し（メイク効果）、明るくハリのある仕上がりにします。乾燥による小じわを目立たなくする効果がメーカーの効能評価試験で確認されています。みずみずしい感触で、洗顔料・せっけんで落とせます。

**Key features:**

- 乳液・化粧下地・UVカット・トーンアップの4役
- ベビーピンクでくすみ・影を補正（メイク効果）
- 乾燥による小じわを目立たなくする（メーカー効能評価試験済み）
- みずみずしいテクスチャー
- 洗顔料・せっけんで落とせる（単品使用時）
- アクアフローラルの香り／35g

**Best suited for:** くすみや疲れた印象が気になり、朝の下地で明るく見せたい方、SPF50+も欲しい方に。

**Limitations:** 使用量が少ないと十分な紫外線防御効果が得られません。トーンアップはメイク効果であり、肌そのものが変わるわけではありません。肌に異常が出たら使用を中止してください。

**Say to the customer:** 「こちらはエリクシールのピンクのトーンアップタイプです。くすんだ肌を明るく見せて、SPF50+で紫外線も防ぎます。いつもの洗顔で落とせます。」

**Dose / how to use (`dose`):** 朝、化粧水のあとに、適量を顔全体にのばし、乳液と化粧下地として使います。紫外線対策として、必要に応じて塗り直してください。

### 5.17 エリクシール デーケアレボリューション トーンアップ BE ＋ ca ピュアベージュ — `elixir-beige`

- **Japanese name:** エリクシール デーケアレボリューション トーンアップ BE ＋ ca ピュアベージュ
- **English name:** ELIXIR Day Care Revolution Tone Up BE + ca — Pure Beige (35g)
- **Brand key:** `elixir`
- **Category:** `sunscreen`
- **Maker:** Shiseido 資生堂
- **Size:** 35g
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/elixir-beige-photo.jpg`
- **Tags:** `effect`, `quality`
- **Concerns:** `sunDaily`, `makeup`, `spots`
- **Search keywords (`kw`):** elixir tone up beige uv emulsion shiseido エリクシール 資生堂 资生堂 資生堂 トーンアップ 提亮 乳液 spf シミ

#### Staff-only detail (Japanese)

**What it is:** 資生堂エリクシールの朝用乳液（化粧品）です。SPF50+・PA++++。ピュアベージュは2026年3月発売の新色です。乳液・化粧下地・UVカット・トーンアップが1本で済みます。

**Why:** ピュアベージュの色に、トーンアップゴールドパールと3Dトーンアップ処方を組み合わせ、シミ・色ムラ・影の印象を補正します（メイク効果）。甘草フラボノイドGL配合で、ハリとうるおいのエイジングケアも。下地効果が長持ちします。

**Features:**

- 乳液・化粧下地・UVカット・トーンアップの4役
- ピュアベージュ＋トーンアップゴールドパール＋3Dトーンアップ処方 — シミ・色ムラ・影を補正（メイク効果）
- 甘草フラボノイドGL配合
- ハリ・うるおいのエイジングケア
- 下地効果が長持ち
- 洗顔料・せっけんで落とせる（単品使用時）／35g

**Best for:** 朝の下地でシミや色ムラの印象をカバーしたい方、SPF50+とハリケアも求める方に。

**Limits / cautions:** 使用量が少ないと十分な紫外線防御効果が得られません。トーンアップやシミカバーはメイク効果であり、シミが消えたり肌そのものが変わるわけではありません。肌に異常が出たら使用を中止してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Pure-beige tint with tone-up gold pearl — corrects the look of spots, uneven colour and shadows for a brighter finish (a makeup effect)
- Liquorice flavonoid GL — supports firmness and moisture, for aging care

**Simplified Chinese (简体中文):**

- 纯米色＋提亮金色珠光——修饰色斑、肤色不均和阴影的观感，呈现明亮的妆效
- 甘草类黄酮GL——帮助紧致和保湿，进行抗老护理

**Traditional Chinese (繁體中文):**

- 純米色＋提亮金色珠光——修飾色斑、膚色不均和陰影的觀感，呈現明亮的妝效
- 甘草類黃酮GL——幫助緊緻和保濕，進行抗老護理

**Japanese (日本語):**

- ピュアベージュの色＋トーンアップゴールドパール — シミ・色ムラ・影の印象を補正し、明るい仕上がりにします（メイク効果）
- 甘草フラボノイドGL — ハリとうるおいを支え、エイジングケアを助けます

#### Customer text by language

##### English (`en`) — ELIXIR Day Care Revolution Tone Up BE + ca — Pure Beige (35g)

**Name:** ELIXIR Day Care Revolution Tone Up BE + ca — Pure Beige (35g)

**What it does:** Cover the look of spots and uneven colour while you protect your skin: emulsion, makeup base, SPF50+ UV protection and a pure-beige tone-up in one tube, with aging care for firmness and moisture and a long-lasting base effect.

**Why it is good:** The pure-beige tint, with tone-up gold pearl and a 3D tone-up formula, corrects the look of spots, uneven colour and shadows (a makeup effect). It contains liquorice flavonoid GL, gives aging care for firmness and moisture, and has a long-lasting makeup-base effect.

**Key features:**

- Emulsion + makeup base + UV cut + tone-up in one
- Pure-beige tint with tone-up gold pearl and 3D tone-up formula — corrects spots, uneven colour and shadows (makeup effect)
- Contains liquorice flavonoid GL
- Aging care for firmness and moisture
- Long-lasting base effect
- Removable with facial cleanser / soap when worn on its own; 35g

**Best suited for:** Customers who want to cover the look of spots and uneven colour in their morning base, with SPF50+ and firmness care.

**Limitations:** Using too little gives insufficient UV protection. The tone-up and spot coverage are makeup effects — they do not remove spots or change the skin. Stop use if irritation appears.

**Say to the customer:** “This is ELIXIR's new beige tone-up. It covers dark spots and uneven colour while it protects you with SPF50+. It comes off with your normal face wash.”

**Dose / how to use (`dose`):** In the morning, after lotion, apply an appropriate amount over the whole face as your emulsion and makeup base. Reapply as needed for UV protection.

##### Simplified Chinese (简体中文) (`sc`) — ELIXIR 怡丽丝尔 提亮日间乳液（纯米色，35g）

**Name:** ELIXIR 怡丽丝尔 提亮日间乳液（纯米色，35g）

**What it does:** 一边修饰色斑和肤色不均的观感，一边防晒：乳液、妆前乳、SPF50+防晒和纯米色提亮四合一，兼顾紧致保湿的抗老护理，妆前效果持久。

**Why it is good:** 纯米色配合提亮金色珠光和3D提亮配方，修饰色斑、肤色不均和阴影的观感（妆效）。含有甘草类黄酮GL，兼顾紧致保湿的抗老护理，并有持久的妆前效果。

**Key features:**

- 乳液＋妆前乳＋防晒＋提亮四合一
- 纯米色＋提亮金色珠光＋3D提亮配方 — 修饰色斑、肤色不均和阴影（妆效）
- 含有甘草类黄酮GL
- 紧致保湿的抗老护理
- 持久妆前效果
- 可用洁面／香皂卸除（单独使用时）；35g

**Best suited for:** 想在早晨妆前一步修饰色斑和肤色不均观感、同时要SPF50+和紧致护理的顾客。

**Limitations:** 用量不足会导致防晒效果不足。提亮和遮盖均为妆效，不能去除色斑或改变皮肤本身。出现刺激时请停用。

**Say to the customer:** “这是ELIXIR新出的米色提亮款。可以修饰色斑和肤色不均，同时有SPF50+防晒。用普通洁面就能洗掉。”

**Dose / how to use (`dose`):** 早晨在化妆水之后，取适量涂满全脸，作为乳液和妆前乳使用。为了防晒效果，请按需补涂。

##### Traditional Chinese (繁體中文) (`tc`) — ELIXIR 怡麗絲爾 提亮日間乳液（純米色，35g）

**Name:** ELIXIR 怡麗絲爾 提亮日間乳液（純米色，35g）

**What it does:** 一邊修飾色斑和膚色不均的觀感，一邊防曬：乳液、妝前乳、SPF50+防曬和純米色提亮四合一，兼顧緊緻保濕的抗老護理，妝前效果持久。

**Why it is good:** 純米色配合提亮金色珠光和3D提亮配方，修飾色斑、膚色不均和陰影的觀感（妝效）。含有甘草類黃酮GL，兼顧緊緻保濕的抗老護理，並有持久的妝前效果。

**Key features:**

- 乳液＋妝前乳＋防曬＋提亮四合一
- 純米色＋提亮金色珠光＋3D提亮配方 — 修飾色斑、膚色不均和陰影（妝效）
- 含有甘草類黃酮GL
- 緊緻保濕的抗老護理
- 持久妝前效果
- 可用潔面／香皂卸除（單獨使用時）；35g

**Best suited for:** 想在早晨妝前一步修飾色斑和膚色不均觀感、同時要SPF50+和緊緻護理的顧客。

**Limitations:** 用量不足會導致防曬效果不足。提亮和遮蓋均為妝效，不能去除色斑或改變皮膚本身。出現刺激時請停用。

**Say to the customer:** “這是ELIXIR新出的米色提亮款。可以修飾色斑和膚色不均，同時有SPF50+防曬。用普通潔面就能洗掉。”

**Dose / how to use (`dose`):** 早晨在化妝水之後，取適量塗滿全臉，作為乳液和妝前乳使用。為了防曬效果，請按需補塗。

##### Japanese (日本語) (`ja`) — エリクシール デーケアレボリューション トーンアップ BE ＋ ca ピュアベージュ（35g）

**Name:** エリクシール デーケアレボリューション トーンアップ BE ＋ ca ピュアベージュ（35g）

**What it does:** シミや色ムラの印象をカバーしながら紫外線も防ぎます。乳液・化粧下地・SPF50+のUVカット・ピュアベージュのトーンアップが1本で済み、ハリとうるおいのエイジングケアと、長持ちする下地効果も備えています。

**Why it is good:** ピュアベージュの色に、トーンアップゴールドパールと3Dトーンアップ処方を組み合わせ、シミ・色ムラ・影の印象を補正します（メイク効果）。甘草フラボノイドGL配合で、ハリとうるおいのエイジングケアも。下地効果が長持ちします。

**Key features:**

- 乳液・化粧下地・UVカット・トーンアップの4役
- ピュアベージュ＋トーンアップゴールドパール＋3Dトーンアップ処方 — シミ・色ムラ・影を補正（メイク効果）
- 甘草フラボノイドGL配合
- ハリ・うるおいのエイジングケア
- 下地効果が長持ち
- 洗顔料・せっけんで落とせる（単品使用時）／35g

**Best suited for:** 朝の下地でシミや色ムラの印象をカバーしたい方、SPF50+とハリケアも求める方に。

**Limitations:** 使用量が少ないと十分な紫外線防御効果が得られません。トーンアップやシミカバーはメイク効果であり、シミが消えたり肌そのものが変わるわけではありません。肌に異常が出たら使用を中止してください。

**Say to the customer:** 「こちらはエリクシールの新しいベージュのトーンアップです。シミや色ムラをカバーしながら、SPF50+で紫外線も防ぎます。いつもの洗顔で落とせます。」

**Dose / how to use (`dose`):** 朝、化粧水のあとに、適量を顔全体にのばし、乳液と化粧下地として使います。紫外線対策として、必要に応じて塗り直してください。

### 5.18 エスセレクト ユーグレナ＋乳酸菌 健康サポート — `euglena`

- **Japanese name:** エスセレクト ユーグレナ＋乳酸菌 健康サポート
- **English name:** S SELECT Euglena + Lactic Acid Bacteria Health Support (150 tablets)
- **Brand key:** `sselect`
- **Category:** `supplement`
- **Maker:** S SELECT エスセレクト
- **Size:** 150粒
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/euglena-photo.jpg`
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** euglena lactic acid bacteria supplement ユーグレナ 乳酸菌 裸藻 緑虫藻 サプリ spirulina chlorella エスセレクト 栄養

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「エスセレクト」とユーグレナ社のサプリメント（食品）です。医薬品ではありません。1日5〜6粒目安、150粒入りです。

**Why:** パッケージによると、6粒あたり石垣島ユーグレナ10億個と乳酸菌500億個が入り、ユーグレナには59種類の栄養素が含まれます。メーカーは「野菜・魚・肉に含まれる栄養素をこれ1つで」と案内しています。ユーグレナ社によると、ユーグレナには細胞壁がないため消化しやすいとされています（メーカーの説明）。

**Features:**

- 6粒あたり（パッケージ表示）：石垣島ユーグレナ10億個、乳酸菌500億個
- 59種類の栄養素（メーカーのユーグレナ標準説明：ビタミン、ミネラル、アミノ酸、DHAを含む不飽和脂肪酸、パラミロンなど）
- スピルリナ、クロレラ、ガラクトオリゴ糖も配合
- ユーグレナには細胞壁がなく消化しやすい（ユーグレナ社の説明）
- 150粒入り／1日5〜6粒目安

**Best for:** 栄養素をまとめて摂りたい方、野菜や魚が不足しがちだと感じる方に。

**Limits / cautions:** 食品であり医薬品ではないため、承認された効能・効果はありません。効果に関する記述はメーカーの説明です。1日の目安量を守ってください。食物アレルギーがある方や治療中の方は原材料を確認し、体に合わない場合は使用を中止してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Euglena (from Ishigaki Island) — a microalgae containing 59 types of nutrients — vitamins, minerals, amino acids, unsaturated fats including DHA, and paramylon; with no cell wall, its nutrients are easy for the body to digest and absorb
- Lactic acid bacteria — good bacteria that support a healthy balance in the intestines
- Spirulina and chlorella — nutrient-rich algae that top up daily nutrition alongside the euglena
- Galacto-oligosaccharide — food for the good bacteria in the gut, supporting intestinal balance

**Simplified Chinese (简体中文):**

- 裸藻（石垣岛产）——含有59种营养素的藻类，包括维生素、矿物质、氨基酸、含DHA的不饱和脂肪酸和裸藻淀粉等；没有细胞壁，营养容易被身体消化吸收
- 乳酸菌——帮助维持肠道环境平衡的好菌
- 螺旋藻和小球藻——营养丰富的藻类，与裸藻一起补充每日营养
- 低聚半乳糖——肠道好菌的食物，帮助维持肠道平衡

**Traditional Chinese (繁體中文):**

- 裸藻（石垣島產）——含有59種營養素的藻類，包括維生素、礦物質、氨基酸、含DHA的不飽和脂肪酸和裸藻澱粉等；沒有細胞壁，營養容易被身體消化吸收
- 乳酸菌——幫助維持腸道環境平衡的好菌
- 螺旋藻和小球藻——營養豐富的藻類，與裸藻一起補充每日營養
- 低聚半乳糖——腸道好菌的食物，幫助維持腸道平衡

**Japanese (日本語):**

- ユーグレナ（石垣島産） — ビタミン、ミネラル、アミノ酸、DHAを含む不飽和脂肪酸、パラミロンなど59種類の栄養素を含む藻です。細胞壁がないため、栄養素を消化・吸収しやすいのが特徴です
- 乳酸菌 — 腸内の環境のバランスを支える善玉菌です
- スピルリナ・クロレラ — 栄養豊富な藻で、ユーグレナとともに毎日の栄養を補います
- ガラクトオリゴ糖 — 腸内の善玉菌のエサになり、腸内環境を支えます

#### Customer text by language

##### English (`en`) — S SELECT Euglena + Lactic Acid Bacteria Health Support (150 tablets)

**Name:** S SELECT Euglena + Lactic Acid Bacteria Health Support (150 tablets)

**What it does:** The nutrients of vegetables, fish and meat in one supplement: Ishigaki Island euglena, a microalgae with 59 types of nutrients, plus lactic acid bacteria for your gut — made by Sugi's S SELECT brand with Euglena Co.

**Why it is good:** Per the package, 6 tablets provide 1 billion Ishigaki Island euglena cells and 50 billion lactic acid bacteria, and euglena contains 59 types of nutrients — the maker presents it as the nutrients of vegetables, fish and meat in one product. Euglena Co. states that euglena has no cell wall, which aids digestion (maker statement).

**Key features:**

- Per 6 tablets (package): Ishigaki Island euglena 1 billion cells, lactic acid bacteria 50 billion
- 59 types of nutrients (maker's standard euglena claim: vitamins, minerals, amino acids, unsaturated fatty acids including DHA, and paramylon)
- Also contains spirulina, chlorella and galacto-oligosaccharide
- Euglena has no cell wall, aiding digestion (Euglena Co. statement)
- 150 tablets; guide 5–6 tablets a day

**Best suited for:** Customers who want an all-in-one nutrient supplement — especially people who feel they do not eat enough vegetables or fish.

**Limitations:** Keep to the daily guide amount. Check the ingredients if you have food allergies or are under treatment, and stop if it does not agree with you.

**Say to the customer:** “This supplement has euglena, a Japanese superfood algae with many kinds of nutrients, plus lactic acid bacteria. Five or six tablets a day. It is a supplement, not a medicine.”

**Dose / how to use (`dose`):** Take 5–6 tablets a day, with water. (150 tablets per pack.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 裸藻＋乳酸菌 健康支持（150粒）

**Name:** S SELECT 裸藻＋乳酸菌 健康支持（150粒）

**What it does:** 把蔬菜、鱼、肉的营养浓缩在一款补充剂里：含59种营养素的石垣岛裸藻，再加乳酸菌呵护肠道——由Sugi的S SELECT品牌与Euglena公司合作出品。

**Why it is good:** 据包装说明，6粒含石垣岛产裸藻（绿虫藻）10亿个和乳酸菌500亿个，裸藻含有59种营养素——厂家将其定位为一包集齐蔬菜、鱼、肉的营养。Euglena公司表示裸藻没有细胞壁，有助于消化吸收（厂家说明）。

**Key features:**

- 每6粒（包装标示）：石垣岛裸藻10亿个、乳酸菌500亿个
- 59种营养素（厂家的裸藻标准说明：维生素、矿物质、氨基酸、含DHA的不饱和脂肪酸、裸藻淀粉等）
- 另含螺旋藻、小球藻和低聚半乳糖
- 裸藻无细胞壁，有助于消化（Euglena公司说明）
- 150粒；每日参考量5–6粒

**Best suited for:** 想一次性补充多种营养的顾客，尤其是自觉蔬菜和鱼吃得不够的顾客。

**Limitations:** 请遵守每日参考量。有食物过敏或正在接受治疗的人请确认成分，如身体不适请停用。

**Say to the customer:** “这款保健品含日本的超级食物裸藻，有很多种营养素，还加了乳酸菌。每天5到6粒。它是保健品，不是药品。”

**Dose / how to use (`dose`):** 每日5–6粒，用水送服。（一包150粒。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 裸藻＋乳酸菌 健康支持（150粒）

**Name:** S SELECT 裸藻＋乳酸菌 健康支持（150粒）

**What it does:** 把蔬菜、魚、肉的營養濃縮在一款補充劑裡：含59種營養素的石垣島裸藻，再加乳酸菌呵護腸道——由Sugi的S SELECT品牌與Euglena公司合作出品。

**Why it is good:** 據包裝說明，6粒含石垣島產裸藻（綠蟲藻）10億個和乳酸菌500億個，裸藻含有59種營養素——廠家將其定位為一包集齊蔬菜、魚、肉的營養。Euglena公司表示裸藻沒有細胞壁，有助於消化吸收（廠家說明）。

**Key features:**

- 每6粒（包裝標示）：石垣島裸藻10億個、乳酸菌500億個
- 59種營養素（廠家的裸藻標準說明：維生素、礦物質、氨基酸、含DHA的不飽和脂肪酸、裸藻澱粉等）
- 另含螺旋藻、小球藻和低聚半乳糖
- 裸藻無細胞壁，有助於消化（Euglena公司說明）
- 150粒；每日參考量5–6粒

**Best suited for:** 想一次性補充多種營養的顧客，尤其是自覺蔬菜和魚吃得不夠的顧客。

**Limitations:** 請遵守每日參考量。有食物過敏或正在接受治療的人請確認成分，如身體不適請停用。

**Say to the customer:** “這款保健品含日本的超級食物裸藻，有很多種營養素，還加了乳酸菌。每天5到6粒。它是保健品，不是藥品。”

**Dose / how to use (`dose`):** 每日5–6粒，用水送服。（一包150粒。）

##### Japanese (日本語) (`ja`) — エスセレクト ユーグレナ＋乳酸菌 健康サポート（150粒）

**Name:** エスセレクト ユーグレナ＋乳酸菌 健康サポート（150粒）

**What it does:** 野菜・魚・肉の栄養素をこれ1つで。59種類の栄養素を含む藻・石垣島ユーグレナに、乳酸菌を組み合わせた、スギ薬局S SELECTとユーグレナ社のサプリメントです。

**Why it is good:** パッケージによると、6粒あたり石垣島ユーグレナ10億個と乳酸菌500億個が入り、ユーグレナには59種類の栄養素が含まれます。メーカーは「野菜・魚・肉に含まれる栄養素をこれ1つで」と案内しています。ユーグレナ社によると、ユーグレナには細胞壁がないため消化しやすいとされています（メーカーの説明）。

**Key features:**

- 6粒あたり（パッケージ表示）：石垣島ユーグレナ10億個、乳酸菌500億個
- 59種類の栄養素（メーカーのユーグレナ標準説明：ビタミン、ミネラル、アミノ酸、DHAを含む不飽和脂肪酸、パラミロンなど）
- スピルリナ、クロレラ、ガラクトオリゴ糖も配合
- ユーグレナには細胞壁がなく消化しやすい（ユーグレナ社の説明）
- 150粒入り／1日5〜6粒目安

**Best suited for:** 栄養素をまとめて摂りたい方、野菜や魚が不足しがちだと感じる方に。

**Limitations:** 1日の目安量を守ってください。食物アレルギーがある方や治療中の方は原材料を確認し、体に合わない場合は使用を中止してください。

**Say to the customer:** 「こちらはユーグレナのサプリメントです。栄養素が59種類含まれる藻の一種で、乳酸菌も入っています。1日5〜6粒が目安です。医薬品ではなくサプリメントです。」

**Dose / how to use (`dose`):** 1日5〜6粒を目安に、水と一緒にどうぞ。（150粒入りです。）

### 5.19 ユンケルゾンネロイヤルEX — `yunker-zonne`

- **Japanese name:** ユンケルゾンネロイヤルEX
- **English name:** Yunker Zonne Royal EX (84 tablets)
- **Brand key:** `sato`
- **Category:** `medicine`
- **Maker:** Sato 佐藤製薬
- **Size:** 84錠
- **OTC classification:** 第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/yunker-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** yunker zonne royal tonic fatigue ユンケル 滋養強壮 疲劳 疲勞 栄養補給 サトウ 佐藤 royal jelly ローヤルゼリー

#### Staff-only detail (Japanese)

**What it is:** 佐藤製薬の第2類医薬品の滋養強壮剤（錠剤）です。公式の効能・効果は、滋養強壮、虚弱体質、病中病後・肉体疲労・食欲不振・栄養障害・発熱性消耗性疾患・妊娠授乳期などの場合の栄養補給です。

**Why:** エレウテロコック、イカリソウ、ローヤルゼリー乾燥末など12種の生薬成分に、ビタミンB1・B2、ビタミンE、デヒドロコール酸を組み合わせた、ドリンクではなく錠剤タイプの滋養強壮剤です。

**Features:**

- 4錠（1日量）中：エレウテロコック乾燥エキス60mg、イカリソウ乾燥エキス100mg、オウセイエキス（遠志）45.05mg、リュウガンニクエキス60mg
- サンザシ乾燥エキス40mg、オウギ乾燥エキス30mg、カシュウ乾燥エキス40mg、タイソウエキス60mg
- ジオウ末40mg、ヤクチ末100mg、ゲンチアナ末50mg、ローヤルゼリー乾燥末100mg（生薬成分は計12種）
- ベンフォチアミン（ビタミンB1誘導体）10mg、リボフラビン（B2）10mg、酢酸トコフェロール（E）5mg、デヒドロコール酸20mg
- 用法・用量：成人（15歳以上）1回2錠・1日2回／15歳未満は服用しない／用法・用量を厳守

**Best for:** 肉体疲労を感じる方、虚弱体質・食欲不振の方、ドリンクではなく錠剤の滋養強壮剤を探している方に。

**Limits / cautions:** 公式の注意事項：発疹・発赤・かゆみが出た場合、また胃の不快感・膨満感・食欲不振・吐き気がある場合は使用を中止し、医師・薬剤師に相談してください。しばらく使っても改善しない場合も中止して相談してください。ビタミンB2により尿が黄色くなることがあります。15歳未満は服用できません。ご購入前に薬剤師または登録販売者にご相談ください。

#### Also in this product (`SUPPORTS`)

**English:**

- Eleutherococcus dry extract 60mg and epimedium dry extract 100mg (in the daily 4 tablets) — eleutherococcus supports stamina and helps the body resist fatigue; epimedium is a traditional vitality herb that supports physical strength
- Polygala extract 45.05mg and longan flesh extract 60mg — polygala supports a clear mind and memory; longan nourishes the body and supports restful recovery from fatigue
- Hawthorn dry extract 40mg, astragalus dry extract 30mg, kasyu dry extract 40mg and jujube extract 60mg — hawthorn supports digestion after rich meals; astragalus supports energy and the body's defences; kasyu is a traditional nourishing herb for vitality as you age; jujube nourishes the body and supports digestion and calm
- Rehmannia powder 40mg, yakuchi powder 100mg, gentian powder 50mg and dried royal jelly 100mg — rehmannia nourishes and supports recovery from weakness; yakuchi is a warming herb supporting digestion and vitality; gentian supports stomach function and appetite; royal jelly is a nutrient-rich bee product that supports energy and nourishment
- Benfotiamine (vitamin B1 derivative) 10mg — vitamin B1 that helps turn food into energy, easing physical fatigue
- Riboflavin (vitamin B2) 10mg — supports energy metabolism and healthy skin and mucous membranes
- Vitamin E (tocopherol acetate) 5mg — promotes blood flow and has antioxidant action
- Dehydrocholic acid 20mg — promotes bile flow, supporting digestion

**Simplified Chinese (简体中文):**

- 刺五加干燥提取物60mg、淫羊藿干燥提取物100mg（每日4片中）——刺五加帮助耐力和抗疲劳；淫羊藿是帮助体力的传统强壮生药
- 远志提取物45.05mg、龙眼肉提取物60mg——远志帮助头脑清晰和记忆；龙眼肉滋养身体，帮助疲劳时休息和恢复
- 山楂干燥提取物40mg、黄芪干燥提取物30mg、何首乌干燥提取物40mg、大枣提取物60mg——山楂帮助消化油腻食物；黄芪帮助元气和身体的防御力；何首乌是帮助随年龄保持活力的滋养生药；大枣滋养身体，帮助消化和安定
- 地黄末40mg、益智末100mg、龙胆末50mg、蜂王浆干粉100mg——地黄滋养身体、帮助虚弱时恢复；益智温暖身体、帮助消化和活力；龙胆帮助胃部功能和食欲；蜂王浆是营养丰富的蜂产品，帮助元气和滋养
- 苯磷硫胺（维生素B1衍生物）10mg——帮助把食物转化为能量的维生素B1，缓解身体疲劳
- 核黄素（维生素B2）10mg——帮助能量代谢和皮肤、黏膜健康
- 醋酸生育酚（维生素E）5mg——促进血液循环，并具有抗氧化作用
- 脱氢胆酸20mg——促进胆汁流动，帮助消化

**Traditional Chinese (繁體中文):**

- 刺五加乾燥萃取物60mg、淫羊藿乾燥萃取物100mg（每日4片中）——刺五加幫助耐力和抗疲勞；淫羊藿是幫助體力的傳統強壯生藥
- 遠志萃取物45.05mg、龍眼肉萃取物60mg——遠志幫助頭腦清晰和記憶；龍眼肉滋養身體，幫助疲勞時休息和恢復
- 山楂乾燥萃取物40mg、黃芪乾燥萃取物30mg、何首烏乾燥萃取物40mg、大棗萃取物60mg——山楂幫助消化油膩食物；黃芪幫助元氣和身體的防禦力；何首烏是幫助隨年齡保持活力的滋養生藥；大棗滋養身體，幫助消化和安定
- 地黃末40mg、益智末100mg、龍膽末50mg、蜂王漿乾粉100mg——地黃滋養身體、幫助虛弱時恢復；益智溫暖身體、幫助消化和活力；龍膽幫助胃部功能和食慾；蜂王漿是營養豐富的蜂產品，幫助元氣和滋養
- 苯磷硫胺（維生素B1衍生物）10mg——幫助把食物轉化為能量的維生素B1，緩解身體疲勞
- 核黃素（維生素B2）10mg——幫助能量代謝和皮膚、黏膜健康
- 醋酸生育酚（維生素E）5mg——促進血液循環，並具有抗氧化作用
- 脫氫膽酸20mg——促進膽汁流動，幫助消化

**Japanese (日本語):**

- エレウテロコック乾燥エキス60mg・イカリソウ乾燥エキス100mg（1日量4錠中） — エレウテロコックは持久力を支え、疲れにくい体を助けます。イカリソウは体力を支える伝統的な強壮生薬です
- オウセイエキス（遠志）45.05mg・リュウガンニクエキス60mg — 遠志は頭の働きや物忘れを支え、竜眼肉は体を滋養し、疲れたときの休息と回復を支えます
- サンザシ乾燥エキス40mg・オウギ乾燥エキス30mg・カシュウ乾燥エキス40mg・タイソウエキス60mg — 山査子は脂っこい食事のあとの消化を助け、黄耆は元気と体の守る力を支え、何首烏は年齢に伴う活力を支える滋養生薬、大棗は体を滋養し消化と落ち着きを支えます
- ジオウ末40mg・ヤクチ末100mg・ゲンチアナ末50mg・ローヤルゼリー乾燥末100mg — 地黄は体を滋養し弱ったときの回復を支え、益智は体を温め消化と活力を支え、ゲンチアナは胃の働きと食欲を支え、ローヤルゼリーは栄養豊富な蜂産品で元気と滋養を支えます
- ベンフォチアミン（ビタミンB1誘導体）10mg — 食べ物をエネルギーに変えるのを助け、肉体疲労をやわらげるビタミンB1です
- リボフラビン（ビタミンB2）10mg — エネルギー代謝と、皮膚や粘膜の健康を支えます
- 酢酸トコフェロール（ビタミンE）5mg — 血行を促し、抗酸化作用を持ちます
- デヒドロコール酸20mg — 胆汁の流れを促し、消化を支えます

#### Customer text by language

##### English (`en`) — Yunker Zonne Royal EX (84 tablets)

**Name:** Yunker Zonne Royal EX (84 tablets)

**What it does:** A tonic in tablet form for tired, run-down days: 12 herbal ingredients with royal jelly and vitamins support physical strength and weak constitutions, and top up nutrition during and after illness, physical fatigue, poor appetite and pregnancy/breastfeeding.

**Why it is good:** It combines 12 herbal ingredients — including eleutherococcus, epimedium and dried royal jelly — with vitamins B1 and B2, vitamin E and dehydrocholic acid, in a tablet form that needs no drink bottle.

**Key features:**

- Per 4 tablets (daily amount): eleutherococcus dry extract 60mg, epimedium dry extract 100mg, polygala (ousei) extract 45.05mg, longan flesh extract 60mg
- Hawthorn dry extract 40mg, astragalus dry extract 30mg, kasyu dry extract 40mg, jujube extract 60mg
- Rehmannia powder 40mg, yakuchi powder 100mg, gentian powder 50mg, dried royal jelly 100mg (12 herbal ingredients in total)
- Benfotiamine (vitamin B1 derivative) 10mg, riboflavin (B2) 10mg, tocopherol acetate (E) 5mg, dehydrocholic acid 20mg
- Dosage: adults 15+ — 2 tablets twice a day; under 15 — do not use; strictly follow the dosage

**Best suited for:** Customers who feel physically tired or run down, have a weak constitution or poor appetite, and want a tonic medicine in tablet form.

**Limitations:** From the label: stop and consult a doctor or pharmacist if rash, redness or itching appears, or if you have stomach discomfort, bloating, loss of appetite or nausea. If there is no improvement after a while, stop and consult. Vitamin B2 in the formula can colour the urine yellow. Do not give to children under 15. Please ask the pharmacist or a registered seller before purchase.

**Say to the customer:** “This is a Japanese tonic medicine with herbs and royal jelly. It is for tiredness and weak appetite. Take 2 tablets, twice a day. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Adults (15 and over): 2 tablets, twice a day. Under 15: do not use. Follow the dosage strictly.

##### Simplified Chinese (简体中文) (`sc`) — Yunker Zonne Royal EX（84片）

**Name:** Yunker Zonne Royal EX（84片）

**What it does:** 片剂型的滋补药，适合疲劳、身体虚弱的时候：含蜂王浆的12种生药加上维生素，帮助体力和虚弱体质，也适合在病中病后、身体疲劳、食欲不振、怀孕哺乳期等情况下补充营养。

**Why it is good:** 配合刺五加、淫羊藿、蜂王浆干粉等12种生药成分，并添加维生素B1、B2、维生素E和脱氢胆酸，片剂形式无需瓶装饮料。

**Key features:**

- 每4片（1日量）：刺五加干燥提取物60mg、淫羊藿干燥提取物100mg、远志提取物45.05mg、龙眼肉提取物60mg
- 山楂干燥提取物40mg、黄芪干燥提取物30mg、何首乌干燥提取物40mg、大枣提取物60mg
- 地黄末40mg、益智末100mg、龙胆末50mg、蜂王浆干粉100mg（共12种生药成分）
- 苯磷硫胺（维生素B1衍生物）10mg、核黄素（B2）10mg、醋酸生育酚（E）5mg、脱氢胆酸20mg
- 用法用量：15岁以上 每次2片、每日2次；15岁以下请勿服用；请严格遵守用量

**Best suited for:** 感觉身体疲劳、体质虚弱或食欲不振，想选片剂型滋补药的顾客。

**Limitations:** 官方注意事项：出现皮疹、发红、瘙痒，或胃部不适、腹胀、食欲不振、恶心时，请停用并咨询医生或药剂师。服用一段时间仍无改善，请停用并咨询。因含维生素B2，尿液可能变黄。15岁以下请勿服用。购买前请咨询药剂师或登录贩卖者。

**Say to the customer:** “这是日本的滋补药，含生药和蜂王浆。针对疲劳和食欲不振。每次2片、每天2次。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 成人（15岁以上）：每次2片、每日2次。15岁以下请勿服用。请严格遵守用法用量。

##### Traditional Chinese (繁體中文) (`tc`) — Yunker Zonne Royal EX（84片）

**Name:** Yunker Zonne Royal EX（84片）

**What it does:** 片劑型的滋補藥，適合疲勞、身體虛弱的時候：含蜂王漿的12種生藥加上維生素，幫助體力和虛弱體質，也適合在病中病後、身體疲勞、食慾不振、懷孕哺乳期等情況下補充營養。

**Why it is good:** 配合刺五加、淫羊藿、蜂王漿乾粉等12種生藥成分，並添加維生素B1、B2、維生素E和脫氫膽酸，片劑形式無需瓶裝飲料。

**Key features:**

- 每4片（1日量）：刺五加乾燥萃取物60mg、淫羊藿乾燥萃取物100mg、遠志萃取物45.05mg、龍眼肉萃取物60mg
- 山楂乾燥萃取物40mg、黃芪乾燥萃取物30mg、何首烏乾燥萃取物40mg、大棗萃取物60mg
- 地黃末40mg、益智末100mg、龍膽末50mg、蜂王漿乾粉100mg（共12種生藥成分）
- 苯磷硫胺（維生素B1衍生物）10mg、核黃素（B2）10mg、醋酸生育酚（E）5mg、脫氫膽酸20mg
- 用法用量：15歲以上 每次2片、每日2次；15歲以下請勿服用；請嚴格遵守用量

**Best suited for:** 感覺身體疲勞、體質虛弱或食慾不振，想選片劑型滋補藥的顧客。

**Limitations:** 官方注意事項：出現皮疹、發紅、搔癢，或胃部不適、腹脹、食慾不振、噁心時，請停用並諮詢醫生或藥劑師。服用一段時間仍無改善，請停用並諮詢。因含維生素B2，尿液可能變黃。15歲以下請勿服用。購買前請諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是日本的滋補藥，含生藥和蜂王漿。針對疲勞和食慾不振。每次2片、每天2次。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 成人（15歲以上）：每次2片、每日2次。15歲以下請勿服用。請嚴格遵守用法用量。

##### Japanese (日本語) (`ja`) — ユンケルゾンネロイヤルEX（84錠）

**Name:** ユンケルゾンネロイヤルEX（84錠）

**What it does:** 疲れて弱った日のための、錠剤タイプの滋養強壮剤です。ローヤルゼリーを含む12種の生薬とビタミンが、体力や虚弱体質を支え、病中病後・肉体疲労・食欲不振・妊娠授乳期などの栄養補給に使われます。

**Why it is good:** エレウテロコック、イカリソウ、ローヤルゼリー乾燥末など12種の生薬成分に、ビタミンB1・B2、ビタミンE、デヒドロコール酸を組み合わせた、ドリンクではなく錠剤タイプの滋養強壮剤です。

**Key features:**

- 4錠（1日量）中：エレウテロコック乾燥エキス60mg、イカリソウ乾燥エキス100mg、オウセイエキス（遠志）45.05mg、リュウガンニクエキス60mg
- サンザシ乾燥エキス40mg、オウギ乾燥エキス30mg、カシュウ乾燥エキス40mg、タイソウエキス60mg
- ジオウ末40mg、ヤクチ末100mg、ゲンチアナ末50mg、ローヤルゼリー乾燥末100mg（生薬成分は計12種）
- ベンフォチアミン（ビタミンB1誘導体）10mg、リボフラビン（B2）10mg、酢酸トコフェロール（E）5mg、デヒドロコール酸20mg
- 用法・用量：成人（15歳以上）1回2錠・1日2回／15歳未満は服用しない／用法・用量を厳守

**Best suited for:** 肉体疲労を感じる方、虚弱体質・食欲不振の方、ドリンクではなく錠剤の滋養強壮剤を探している方に。

**Limitations:** 公式の注意事項：発疹・発赤・かゆみが出た場合、また胃の不快感・膨満感・食欲不振・吐き気がある場合は使用を中止し、医師・薬剤師に相談してください。しばらく使っても改善しない場合も中止して相談してください。ビタミンB2により尿が黄色くなることがあります。15歳未満は服用できません。ご購入前に薬剤師または登録販売者にご相談ください。

**Say to the customer:** 「こちらは生薬とローヤルゼリー入りの滋養強壮のお薬です。疲れや食欲不振のときに。1回2錠を1日2回飲みます。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 成人（15歳以上）：1回2錠・1日2回。15歳未満は服用しないでください。用法・用量を厳守してください。

### 5.20 ヘパリーゼEX — `hepalyse-ex`

- **Japanese name:** ヘパリーゼEX
- **English name:** Hepalyse EX (240 tablets)
- **Brand key:** `zeria`
- **Category:** `medicine`
- **Maker:** Zeria ゼリア新薬
- **Size:** 240錠
- **OTC classification:** 第3類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/hepalyse-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** hepalyse liver hydrolysate tonic fatigue zeria ヘパリーゼ 肝臓水解物 滋養強壮 疲劳 疲勞 栄養補給 ゼリア

#### Staff-only detail (Japanese)

**What it is:** ゼリア新薬の第3類医薬品で、S SELECT for MEDICALブランドの滋養強壮剤（錠剤）です。公式の効能・効果は、滋養強壮、胃腸障害時・栄養障害時・病中病後・肉体疲労時・発熱性消耗性疾患・妊娠授乳期などの場合の栄養補給、虚弱体質です。

**Why:** 主成分の肝臓水解物に、ゴミシエキス、カンゾウエキス末、リュウタン末、ビタミンB2・Eを組み合わせた、疲れたときの栄養補給を考えた処方です。赤褐色の糖衣錠です。

**Features:**

- 1日量6錠中：肝臓水解物600mg
- ゴミシエキス50mg、カンゾウエキス末71.5mg、リュウタン末50mg
- リボフラビン（ビタミンB2）12mg、酢酸トコフェロール（ビタミンE）60mg
- 用法・用量：成人（15歳以上）1回2錠・1日3回／15歳未満は服用しない／用法・用量を守ること
- 赤褐色の糖衣錠／240錠入り

**Best for:** 肉体疲労を感じる方、虚弱体質の方、胃腸の調子がよくないときや病中病後の栄養補給を考える方に。

**Limits / cautions:** 公式の注意事項：発疹が出た場合、またはしばらく服用しても症状がよくならない場合は服用を中止し、医師・薬剤師・登録販売者に相談してください。糖衣錠のため、ぬれた手で触れないでください。開封時に肝臓水解物特有のにおいがすることがありますが、異常ではありません。ご購入前に薬剤師または登録販売者にご相談ください。

#### Also in this product (`SUPPORTS`)

**English:**

- Liver hydrolysate 600mg (in the daily 6 tablets) — amino acids and peptides from liver, for nutritional support when the body is tired or recovering
- Gomishi (schisandra) extract 50mg — a traditional berry extract that supports the liver and recovery from fatigue
- Liquorice extract powder 71.5mg — supports stomach health and helps the formula work gently
- Gentian powder 50mg — a bitter herb that supports stomach function and appetite
- Riboflavin (vitamin B2) 12mg — supports the body's energy metabolism
- Vitamin E (tocopherol acetate) 60mg — promotes blood flow and has antioxidant action

**Simplified Chinese (简体中文):**

- 肝脏水解物600mg（每日6片中）——来自肝脏的氨基酸和肽，为身体疲劳或恢复期提供营养支持
- 五味子提取物50mg——传统的果实提取物，帮助肝脏和疲劳恢复
- 甘草提取物末71.5mg——帮助胃部健康，让配方温和地发挥作用
- 龙胆末50mg——带苦味的生药，帮助胃部功能和食欲
- 核黄素（维生素B2）12mg——帮助身体的能量代谢
- 维生素E（醋酸生育酚）60mg——促进血液循环，并具有抗氧化作用

**Traditional Chinese (繁體中文):**

- 肝臟水解物600mg（每日6片中）——來自肝臟的氨基酸和肽，為身體疲勞或恢復期提供營養支持
- 五味子萃取物50mg——傳統的果實萃取物，幫助肝臟和疲勞恢復
- 甘草萃取物末71.5mg——幫助胃部健康，讓配方溫和地發揮作用
- 龍膽末50mg——帶苦味的生藥，幫助胃部功能和食慾
- 核黃素（維生素B2）12mg——幫助身體的能量代謝
- 維生素E（醋酸生育酚）60mg——促進血液循環，並具有抗氧化作用

**Japanese (日本語):**

- 肝臓水解物600mg（1日量6錠中） — 肝臓由来のアミノ酸やペプチドで、疲れたときや回復期の栄養補給を支えます
- ゴミシエキス50mg — 肝臓を支え、疲労からの回復を助ける伝統的な果実のエキスです
- カンゾウエキス末71.5mg — 胃の健康を支え、処方全体を穏やかに働かせます
- リュウタン末50mg — 胃の働きと食欲を支える苦味の生薬です
- リボフラビン（ビタミンB2）12mg — 体のエネルギー代謝を支えます
- ビタミンE（酢酸トコフェロール）60mg — 血行を促し、抗酸化作用を持ちます

#### Customer text by language

##### English (`en`) — Hepalyse EX (240 tablets)

**Name:** Hepalyse EX (240 tablets)

**What it does:** Nutritional support for tired bodies, built on liver hydrolysate: a tonic for physical fatigue and weak constitutions, and for topping up nutrition when your stomach and intestines are not well, during and after illness, or in pregnancy and breastfeeding.

**Why it is good:** Its main ingredient is liver hydrolysate, combined with gomishi (schisandra) extract, liquorice extract, gentian powder, and vitamins B2 and E — a formula built around nutritional support for tired bodies. The tablets are reddish-brown sugar-coated tablets.

**Key features:**

- Per daily amount of 6 tablets: liver hydrolysate 600mg
- Gomishi (schisandra) extract 50mg, kanzo (liquorice) extract powder 71.5mg, ryutan (gentian) powder 50mg
- Riboflavin (vitamin B2) 12mg, tocopherol acetate (vitamin E) 60mg
- Dosage: adults 15 and over — 2 tablets, 3 times a day; under 15 — do not use; follow the dosage strictly
- Reddish-brown sugar-coated tablets; 240 tablets

**Best suited for:** Customers who feel physically tired, have a weak constitution, or want nutritional support when their stomach is not well or while recovering from illness.

**Limitations:** From the official label: stop use and consult a doctor, pharmacist or registered seller if a rash appears, or if symptoms do not improve after a while. Handle the sugar-coated tablets with dry hands. A characteristic liver-hydrolysate smell when you open the bottle is normal. Please ask the pharmacist or a registered seller before purchase.

**Say to the customer:** “This is Hepalyse EX, a Japanese tonic medicine with liver extract. It is for tiredness and for nutrition when your stomach is not well. Take 2 tablets, three times a day. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Adults (15 and over): 2 tablets, 3 times a day. Under 15: do not use. Handle the sugar-coated tablets with dry hands.

##### Simplified Chinese (简体中文) (`sc`) — Hepalyse EX 肝脏滋补片（240片）

**Name:** Hepalyse EX 肝脏滋补片（240片）

**What it does:** 以肝脏水解物为核心，为疲劳的身体补充营养：用于滋养强壮和虚弱体质，也适合在胃肠不佳、病中病后、怀孕哺乳期等情况下补充营养。

**Why it is good:** 主要成分是肝脏水解物，并配合五味子提取物、甘草提取物末、龙胆末和维生素B2、E，是以疲劳时营养补充为核心的配方。药片为红棕色糖衣片。

**Key features:**

- 每6片（1日量）：肝脏水解物600mg
- 五味子提取物50mg、甘草提取物末71.5mg、龙胆末50mg
- 核黄素（维生素B2）12mg、醋酸生育酚（维生素E）60mg
- 用法用量：15岁以上成人 每次2片、每日3次；15岁以下请勿服用；请严格遵守用法用量
- 红棕色糖衣片；240片

**Best suited for:** 感觉身体疲劳、体质虚弱，或想在胃肠不佳、病后恢复期补充营养的顾客。

**Limitations:** 官方注意事项：出现皮疹，或使用一段时间后症状仍无改善时，请停用并咨询医生、药剂师或登录贩卖者。糖衣片请用干燥的手拿取。开瓶时有肝脏水解物特有的气味，属于正常现象。购买前请咨询药剂师或登录贩卖者。

**Say to the customer:** “这是Hepalyse EX，日本的滋补药，含有肝脏水解物。适合疲劳时、胃肠不佳时补充营养。每次2片，每天3次。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 成人（15岁以上）：每次2片、每日3次。15岁以下请勿服用。糖衣片请用干燥的手拿取。

##### Traditional Chinese (繁體中文) (`tc`) — Hepalyse EX 肝臟滋補片（240片）

**Name:** Hepalyse EX 肝臟滋補片（240片）

**What it does:** 以肝臟水解物為核心，為疲勞的身體補充營養：用於滋養強壯和虛弱體質，也適合在胃腸不佳、病中病後、懷孕哺乳期等情況下補充營養。

**Why it is good:** 主要成分是肝臟水解物，並配合五味子萃取物、甘草萃取物末、龍膽末和維生素B2、E，是以疲勞時營養補充為核心的配方。藥片為紅棕色糖衣片。

**Key features:**

- 每6片（1日量）：肝臟水解物600mg
- 五味子萃取物50mg、甘草萃取物末71.5mg、龍膽末50mg
- 核黃素（維生素B2）12mg、醋酸生育酚（維生素E）60mg
- 用法用量：15歲以上成人 每次2片、每日3次；15歲以下請勿服用；請嚴格遵守用法用量
- 紅棕色糖衣片；240片

**Best suited for:** 感覺身體疲勞、體質虛弱，或想在胃腸不佳、病後恢復期補充營養的顧客。

**Limitations:** 官方注意事項：出現皮疹，或使用一段時間後症狀仍無改善時，請停用並諮詢醫生、藥劑師或登錄販賣者。糖衣片請用乾燥的手拿取。開瓶時有肝臟水解物特有的氣味，屬於正常現象。購買前請諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是Hepalyse EX，日本的滋補藥，含有肝臟水解物。適合疲勞時、胃腸不佳時補充營養。每次2片，每天3次。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 成人（15歲以上）：每次2片、每日3次。15歲以下請勿服用。糖衣片請用乾燥的手拿取。

##### Japanese (日本語) (`ja`) — ヘパリーゼEX（240錠）

**Name:** ヘパリーゼEX（240錠）

**What it does:** 肝臓水解物を中心にした、疲れたときの栄養補給のお薬です。滋養強壮や虚弱体質に、また胃腸の調子がよくないとき、病中病後、妊娠授乳期などの栄養補給に使われます。

**Why it is good:** 主成分の肝臓水解物に、ゴミシエキス、カンゾウエキス末、リュウタン末、ビタミンB2・Eを組み合わせた、疲れたときの栄養補給を考えた処方です。赤褐色の糖衣錠です。

**Key features:**

- 1日量6錠中：肝臓水解物600mg
- ゴミシエキス50mg、カンゾウエキス末71.5mg、リュウタン末50mg
- リボフラビン（ビタミンB2）12mg、酢酸トコフェロール（ビタミンE）60mg
- 用法・用量：成人（15歳以上）1回2錠・1日3回／15歳未満は服用しない／用法・用量を守ること
- 赤褐色の糖衣錠／240錠入り

**Best suited for:** 肉体疲労を感じる方、虚弱体質の方、胃腸の調子がよくないときや病中病後の栄養補給を考える方に。

**Limitations:** 公式の注意事項：発疹が出た場合、またはしばらく服用しても症状がよくならない場合は服用を中止し、医師・薬剤師・登録販売者に相談してください。糖衣錠のため、ぬれた手で触れないでください。開封時に肝臓水解物特有のにおいがすることがありますが、異常ではありません。ご購入前に薬剤師または登録販売者にご相談ください。

**Say to the customer:** 「こちらは肝臓水解物配合の滋養強壮のお薬、ヘパリーゼEXです。疲れたときや胃腸の調子がよくないときの栄養補給に。1回2錠を1日3回飲みます。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 成人（15歳以上）：1回2錠・1日3回。15歳未満は服用しないでください。糖衣錠のため、ぬれた手で触れないでください。

### 5.21 薬日本堂 NMN 50000 — `nmn50000`

- **Japanese name:** 薬日本堂 NMN 50000
- **English name:** Yakunippondo NMN 50000 (180 capsules)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 180粒（約90日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/nmn-photo.jpg`
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** nmn supplement yakunippondo 薬日本堂 サプリ 50000 ニコチンアミド

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂のNMNサプリメント（食品）です。医薬品ではなく、承認された効能・効果はありません。1日2粒目安で約90日分。日本製です。

**Why:** 商品名の「50000」は、メーカー表示の1箱あたりの総量50,000mgです（180粒入り、1日2粒目安、約90日分。VC60000と同じ1箱総量の命名）。1日あたりの量はメーカーが表示していません。パッケージには和漢素材として、霊芝、高麗人参、棗、鶏血藤、橘皮、肉蓯蓉が記載されています。

**Features:**

- NMNサプリメント — 「50000」はメーカーの1箱総量表記の命名
- パッケージ記載の和漢素材：霊芝、高麗人参、棗、鶏血藤（ケイケットウ）、橘皮、肉蓯蓉（ニクジュヨウ）
- 日本製
- 180粒入り／1日2粒目安（約90日分）

**Best for:** 日本の漢方専門店ブランドのNMNサプリを、90日分の大容量で探している方に。

**Limits / cautions:** 承認された効能・効果のない食品であり、若返りや健康への効果を約束するものではありません。治療中・妊娠中・授乳中の方は使用前に医師に相談してください。食物アレルギーの方は原材料を確認し、体に合わない場合は使用を中止してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Reishi — supports the immune system and helps keep your daily condition steady
- Korean ginseng — helps fight fatigue and keeps you active and full of drive through the day
- Cistanche — supports physical energy and stamina as you age
- Chicken-blood vine and citrus peel — chicken-blood vine supports smooth blood flow, and citrus peel supports digestion and a comfortable stomach
- Jujube — supports a calm feeling and restful sleep at night

**Simplified Chinese (简体中文):**

- 灵芝——帮助免疫系统，维持稳定的日常状态
- 高丽参——帮助对抗疲劳，让您整天保持活力和干劲
- 肉苁蓉——随着年龄增长，帮助维持体力和耐力
- 鸡血藤与橘皮——鸡血藤帮助血液顺畅流动，橘皮帮助消化，让肠胃更舒适
- 大枣——帮助心情平静，支持安稳的睡眠

**Traditional Chinese (繁體中文):**

- 靈芝——幫助免疫系統，維持穩定的日常狀態
- 高麗參——幫助對抗疲勞，讓您整天保持活力和幹勁
- 肉蓯蓉——隨著年齡增長，幫助維持體力和耐力
- 雞血藤與橘皮——雞血藤幫助血液順暢流動，橘皮幫助消化，讓腸胃更舒適
- 大棗——幫助心情平靜，支持安穩的睡眠

**Japanese (日本語):**

- 霊芝 — 免疫の働きを支え、毎日のコンディションを整えます
- 高麗人参 — 疲れに働きかけ、一日アクティブに過ごす活力を支えます
- 肉蓯蓉（ニクジュヨウ）— 年齢とともに気になる体力とスタミナを支えます
- 鶏血藤・橘皮 — 鶏血藤は血のめぐりを、橘皮は消化を助けておなかの心地よさを支えます
- 棗 — 穏やかな気持ちと、夜の休息を支えます

#### Customer text by language

##### English (`en`) — Yakunippondo NMN 50000 (180 capsules)

**Name:** Yakunippondo NMN 50000 (180 capsules)

**What it does:** For youthful daily vitality: NMN is the ingredient people choose when they want to stay active and feel like themselves as the years go on. This is a generous 90-day supply from a Japanese Kampo specialist, with Kampo-style herbs such as reishi and red ginseng.

**Why it is good:** Made in Japan by Yakunippondo, a Kampo specialist shop — one box covers about three months.

**Key features:**

- 2 capsules a day (about 90 days per box)
- Made in Japan
- Large 90-day box

**Best suited for:** For people who want to keep feeling youthful and active as they age.

**Limitations:** If you are under medical treatment or pregnant/breastfeeding, consult a doctor before use.

**Say to the customer:** “This is an NMN supplement from a Japanese Kampo shop. Two capsules a day, and one box lasts about three months. The 50000 is the total for the whole box. It is a supplement, not a medicine.”

**Dose / how to use (`dose`):** 2 capsules a day — one box is about 90 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 NMN 50000（180粒）

**Name:** 药日本堂 NMN 50000（180粒）

**What it does:** 为保持年轻活力的每一天：NMN是许多人为了随着年龄增长仍保持活力、维持良好状态而选择的成分。本品是汉方专卖店出品的90天大容量装，并配合灵芝、高丽参等汉方草本。

**Why it is good:** 日本制造，汉方专卖店药日本堂出品，一盒约三个月量。

**Key features:**

- 每日2粒（一盒约90天量）
- 日本制造
- 90天大容量装

**Best suited for:** 适合想随着年龄增长仍保持年轻活力和良好状态的人。

**Limitations:** 正在接受治疗或怀孕、哺乳期的人，请先咨询医生。

**Say to the customer:** “这是日本汉方专卖店药日本堂的NMN保健品。每天2粒，一盒约三个月量。50000是整盒的总量。它是保健品，不是药品。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒约90天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 NMN 50000（180粒）

**Name:** 藥日本堂 NMN 50000（180粒）

**What it does:** 為保持年輕活力的每一天：NMN是許多人為了隨著年齡增長仍保持活力、維持良好狀態而選擇的成分。本品是漢方專賣店出品的90天大容量裝，並配合靈芝、高麗參等漢方草本。

**Why it is good:** 日本製造，漢方專賣店藥日本堂出品，一盒約三個月量。

**Key features:**

- 每日2粒（一盒約90天量）
- 日本製造
- 90天大容量裝

**Best suited for:** 適合想隨著年齡增長仍保持年輕活力和良好狀態的人。

**Limitations:** 正在接受治療或懷孕、哺乳期的人，請先諮詢醫生。

**Say to the customer:** “這是日本漢方專賣店藥日本堂的NMN保健品。每天2粒，一盒約三個月量。50000是整盒的總量。它是保健品，不是藥品。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒約90天量。

##### Japanese (日本語) (`ja`) — 薬日本堂 NMN 50000（180粒）

**Name:** 薬日本堂 NMN 50000（180粒）

**What it does:** 若々しい毎日の活力のために。年齢を重ねてもいきいきと過ごしたい方が選ぶ成分・NMNを、漢方専門店が90日分の大容量で。霊芝や高麗人参などの和漢素材も配合しています。

**Why it is good:** 漢方専門店・薬日本堂の日本製サプリメントです。1箱で約3ヶ月分あります。

**Key features:**

- 1日2粒目安（1箱約90日分）
- 日本製
- 約3ヶ月分の大容量

**Best suited for:** 年齢を重ねても、若々しくいきいき過ごしたい方に。

**Limitations:** 治療中・妊娠中・授乳中の方は、医師に相談してからお使いください。

**Say to the customer:** 「こちらは漢方専門店・薬日本堂のNMNサプリメントです。1日2粒で、1箱約3ヶ月分です。50000は1箱全体の総量の表記です。医薬品ではなくサプリメントです。」

**Dose / how to use (`dose`):** 1日2粒が目安です（1箱で約90日分）。

### 5.22 クレバー コラーゲン×プロテイン — `clever`

- **Japanese name:** クレバー コラーゲン×プロテイン
- **English name:** CLEVER Collagen × Protein (157g)
- **Brand key:** `naturelab`
- **Category:** `supplement`
- **Maker:** NatureLab ネイチャーラボ
- **Size:** 157g（約28回分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/clever-photo.jpg`
- **Tags:** `quality`
- **Concerns:** 
- **Search keywords (`kw`):** clever collagen protein powder クレバー コラーゲン プロテイン 胶原蛋白 膠原蛋白 蛋白粉 naturelab whey ホエイ

#### Staff-only detail (Japanese)

**What it is:** ネイチャーラボの、コラーゲンとプロテインを組み合わせたパウダーです。食品（サプリメント）であり、医薬品ではありません。1食分は5.6g（大さじ約1杯）で、飲み物や料理に混ぜて使います。1袋で約28回分です。

**Why:** メーカーによると、1食分にグラスフェッド（牧草飼育牛由来）のコラーゲンペプチド5,000mg（ほぼ無味無臭）、WPIホエイプロテインアイソレート500mg、ヒアルロン酸10mg、20種のアミノ酸、20種の乳酸菌が含まれます。

**Features:**

- 1食分（5.6g）あたり：グラスフェッドコラーゲンペプチド5,000mg、WPIホエイプロテインアイソレート500mg
- ヒアルロン酸10mg、20種のアミノ酸、20種の乳酸菌（メーカー表示）
- 脂質0／糖質0（表示基準の閾値未満）
- 無香料・無着色
- 温かい・冷たい飲み物や料理にサッと溶ける

**Best for:** コラーゲンとプロテインを、味を変えずに毎日の飲み物や食事で一緒に摂りたい方に。

**Limits / cautions:** 食品であり医薬品ではないため、承認された効能・効果はありません。乳成分と牛由来コラーゲンを含むため、アレルギーの方は原材料を確認してください。目安量（1食分大さじ約1杯）を守ってください。

#### Also in this product (`SUPPORTS`)

**English:**

- Grass-fed collagen peptide — collagen supports the skin's firmness and moisture and the joints; the peptide form dissolves easily and is nearly tasteless
- WPI whey protein isolate — a high-purity protein that supports muscle maintenance and daily protein intake
- Hyaluronic acid — holds many times its weight in water, supporting skin hydration
- 20 types of amino acids — the building blocks of the body's proteins, supporting skin, hair and muscle
- 20 types of lactic acid bacteria — good bacteria that support a healthy balance in the intestines

**Simplified Chinese (简体中文):**

- 草饲胶原蛋白肽——胶原蛋白帮助肌肤的紧致和保湿，也关乎关节；肽的形式容易溶解，几乎无味无臭
- WPI分离乳清蛋白——高纯度蛋白质，帮助维持肌肉和每日蛋白质摄入
- 玻尿酸——能锁住大量水分，帮助肌肤保湿
- 20种氨基酸——构成身体蛋白质的基础，帮助皮肤、头发和肌肉
- 20种乳酸菌——帮助维持肠道环境平衡的好菌

**Traditional Chinese (繁體中文):**

- 草飼膠原蛋白肽——膠原蛋白幫助肌膚的緊緻和保濕，也關乎關節；肽的形式容易溶解，幾乎無味無臭
- WPI分離乳清蛋白——高純度蛋白質，幫助維持肌肉和每日蛋白質攝入
- 玻尿酸——能鎖住大量水分，幫助肌膚保濕
- 20種氨基酸——構成身體蛋白質的基礎，幫助皮膚、頭髮和肌肉
- 20種乳酸菌——幫助維持腸道環境平衡的好菌

**Japanese (日本語):**

- グラスフェッドコラーゲンペプチド — コラーゲンは肌のハリとうるおい、関節を支えます。ペプチドの形で溶けやすく、ほぼ無味無臭です
- WPIホエイプロテインアイソレート — 純度の高いプロテインで、筋肉の維持と毎日のたんぱく質補給を支えます
- ヒアルロン酸 — 多くの水分を抱え込み、肌のうるおいを支えます
- アミノ酸20種 — 体のたんぱく質のもとになり、肌・髪・筋肉を支えます
- 乳酸菌20種 — 腸内の環境のバランスを支える善玉菌です

#### Customer text by language

##### English (`en`) — CLEVER Collagen × Protein (157g)

**Name:** CLEVER Collagen × Protein (157g)

**What it does:** Collagen and protein in one spoon: a nearly tasteless, unscented powder with grass-fed collagen peptide and whey protein, to support skin firmness and your daily protein at the same time. Just mix it into your usual drink or food.

**Why it is good:** Per serving, the maker states it provides 5,000mg of grass-fed collagen peptide from pasture-raised cattle — nearly tasteless and odourless — plus 500mg of WPI whey protein isolate, 10mg of hyaluronic acid, 20 types of amino acids and 20 types of lactic acid bacteria.

**Key features:**

- Per serving (5.6g): grass-fed collagen peptide 5,000mg, WPI whey protein isolate 500mg
- Hyaluronic acid 10mg, 20 types of amino acids, 20 types of lactic acid bacteria (maker-stated)
- Fat 0 / sugar 0 (under the labelling standard thresholds)
- No fragrance, no colouring
- Dissolves quickly in drinks or food, hot or cold

**Best suited for:** Customers who want collagen and protein together in one nearly tasteless powder for their daily drink or meal.

**Limitations:** Contains milk and beef-derived collagen — check the ingredients if you have allergies. Keep to the guide amount (about 1 tablespoon per serving).

**Say to the customer:** “This powder has 5,000 milligrams of collagen and whey protein in one spoon. It has almost no taste, so you can mix it in coffee or soup. It is a food supplement, not a medicine.”

**Dose / how to use (`dose`):** Mix 1 serving (5.6g, about 1 tablespoon) into a drink or food — it dissolves in hot or cold drinks. (About 28 servings per bag.)

##### Simplified Chinese (简体中文) (`sc`) — CLEVER 胶原蛋白×蛋白粉（157g）

**Name:** CLEVER 胶原蛋白×蛋白粉（157g）

**What it does:** 一勺同时补充胶原蛋白和蛋白质：含草饲胶原蛋白肽和乳清蛋白的粉末，几乎无味无臭，帮助肌肤紧致和每日蛋白质摄入。混入平时的饮料或食物即可。

**Why it is good:** 据厂家说明，每次含草饲胶原蛋白肽5,000mg（来自放牧牛，几乎无味无臭）、WPI分离乳清蛋白500mg、玻尿酸10mg、20种氨基酸和20种乳酸菌。

**Key features:**

- 每次（5.6g）：草饲胶原蛋白肽5,000mg、WPI分离乳清蛋白500mg
- 玻尿酸10mg、20种氨基酸、20种乳酸菌（厂家标注）
- 脂肪0／糖质0（按标示标准阈值）
- 无香料、无着色
- 冷热饮品或食物中都能快速溶解

**Best suited for:** 想在一勺粉里同时补充胶原蛋白和蛋白质、又不想改变饮品味道的顾客。

**Limitations:** 含有牛奶和牛源胶原蛋白，有过敏的人请确认成分。请遵守参考量（每次约1汤匙）。

**Say to the customer:** “这款粉一勺有5,000毫克胶原蛋白和乳清蛋白。几乎没有味道，可以加进咖啡或汤里。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 将1份（5.6g，约1汤匙）混入饮料或食物中——冷热都能快速溶解。（一袋约28份。）

##### Traditional Chinese (繁體中文) (`tc`) — CLEVER 膠原蛋白×蛋白粉（157g）

**Name:** CLEVER 膠原蛋白×蛋白粉（157g）

**What it does:** 一勺同時補充膠原蛋白和蛋白質：含草飼膠原蛋白肽和乳清蛋白的粉末，幾乎無味無臭，幫助肌膚緊緻和每日蛋白質攝入。混入平時的飲料或食物即可。

**Why it is good:** 據廠家說明，每次含草飼膠原蛋白肽5,000mg（來自放牧牛，幾乎無味無臭）、WPI分離乳清蛋白500mg、玻尿酸10mg、20種氨基酸和20種乳酸菌。

**Key features:**

- 每次（5.6g）：草飼膠原蛋白肽5,000mg、WPI分離乳清蛋白500mg
- 玻尿酸10mg、20種氨基酸、20種乳酸菌（廠家標註）
- 脂肪0／糖質0（按標示標準閾值）
- 無香料、無著色
- 冷熱飲品或食物中都能快速溶解

**Best suited for:** 想在一勺粉裡同時補充膠原蛋白和蛋白質、又不想改變飲品味道的顧客。

**Limitations:** 含有牛奶和牛源膠原蛋白，有過敏的人請確認成分。請遵守參考量（每次約1湯匙）。

**Say to the customer:** “這款粉一勺有5,000毫克膠原蛋白和乳清蛋白。幾乎沒有味道，可以加進咖啡或湯裡。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 將1份（5.6g，約1湯匙）混入飲料或食物中——冷熱都能快速溶解。（一袋約28份。）

##### Japanese (日本語) (`ja`) — クレバー コラーゲン×プロテイン（157g）

**Name:** クレバー コラーゲン×プロテイン（157g）

**What it does:** コラーゲンとプロテインを大さじ1杯で一緒に。グラスフェッドコラーゲンペプチドとホエイプロテイン入りの、ほぼ無味無臭のパウダーで、肌のハリと毎日のたんぱく質を同時に支えます。いつもの飲み物や料理に混ぜるだけです。

**Why it is good:** メーカーによると、1食分にグラスフェッド（牧草飼育牛由来）のコラーゲンペプチド5,000mg（ほぼ無味無臭）、WPIホエイプロテインアイソレート500mg、ヒアルロン酸10mg、20種のアミノ酸、20種の乳酸菌が含まれます。

**Key features:**

- 1食分（5.6g）あたり：グラスフェッドコラーゲンペプチド5,000mg、WPIホエイプロテインアイソレート500mg
- ヒアルロン酸10mg、20種のアミノ酸、20種の乳酸菌（メーカー表示）
- 脂質0／糖質0（表示基準の閾値未満）
- 無香料・無着色
- 温かい・冷たい飲み物や料理にサッと溶ける

**Best suited for:** コラーゲンとプロテインを、味を変えずに毎日の飲み物や食事で一緒に摂りたい方に。

**Limitations:** 乳成分と牛由来コラーゲンを含むため、アレルギーの方は原材料を確認してください。目安量（1食分大さじ約1杯）を守ってください。

**Say to the customer:** 「こちらはコラーゲン5,000mgとホエイプロテインが1杯で摂れるパウダーです。ほぼ無味無臭なので、コーヒーやスープに混ぜられます。医薬品ではなく食品のサプリメントです。」

**Dose / how to use (`dose`):** 1食分（5.6g、大さじ約1杯）を飲み物や料理に混ぜてください。温かいものにも冷たいものにもサッと溶けます。（1袋で約28回分。）

### 5.23 アルージェ スキントラブルケア リキッド — `arouge-liquid`

- **Japanese name:** アルージェ スキントラブルケア リキッド
- **English name:** Arouge Skin Trouble Care Liquid (45mL)
- **Brand key:** `arouge`
- **Category:** `skincare`
- **Maker:** Zenyaku 全薬工業
- **Size:** 45mL
- **Quasi-drug:** yes (医薬部外品)
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/arouge-liquid-photo.jpg`
- **Official source recorded in the Space:** https://www.arouge.com/
- **Tags:** `moisture`, `gentle`, `nofragrance`
- **Concerns:** `drySkin`, `sensitive`, `acne`
- **Search keywords (`kw`):** arouge skin trouble liquid ceramide sensitive essence アルージェ 化粧液 プレローション セラミド 敏感肌 乾燥肌 神经酰胺 神經醯胺 低刺激

#### Staff-only detail (Japanese)

**What it is:** 全薬工業の薬用化粧液（プレローション）で、医薬部外品です。赤み・ザラつき・カサつき・ヒリつきなど、くり返す肌トラブルが気になる敏感肌・乾燥肌のために。洗顔の直後、化粧水の前に使い、目安は顔全体で約2プッシュです。

**Why:** 抗炎症有効成分のグリチルリチン酸2Kとε-アミノカプロン酸が肌トラブルをケアし、ニキビ・吹き出物の予防にも。ナノ化天然セラミド（ビオセラミド／コメヌカスフィンゴ糖脂質）、濃グリセリン、植物性スクワラン、コメヌカエキスがバリア機能をサポートし、5種の植物エキスも配合。弱酸性で、無香料・無着色・鉱物油不使用・界面活性剤無添加・アルコールフリー・パラベンフリー。敏感肌の方を対象に、パッチテスト・アレルギーテスト・スティンギングテスト・ノンコメドジェニックテスト済みです。

**Features:**

- 有効成分：グリチルリチン酸2K＋ε-アミノカプロン酸（抗炎症）
- ナノ化天然セラミド（ビオセラミド）＋濃グリセリン・植物性スクワラン・コメヌカエキス配合
- 弱酸性／無香料・無着色・鉱物油不使用・界面活性剤無添加・アルコールフリー・パラベンフリー
- 敏感肌の方によるパッチ・アレルギー・スティンギング・ノンコメドジェニックテスト済み
- 洗顔後・化粧水の前に使用／顔全体で約2プッシュ／45mL

**Best for:** 赤み・ザラつき・カサつき・ヒリつきをくり返す敏感肌・乾燥肌の方、ニキビ・吹き出物を防ぎたい方、無香料でやさしいケアを求める方に。

**Limits / cautions:** テスト済みでも、すべての方に刺激やニキビが起きないわけではありません（メーカー注記）。傷・はれもの・湿疹のある部位には使えません。赤み・はれ・かゆみ・刺激・色抜け（白斑等）・黒ずみなどが現れたら使用を中止し、皮膚科医に相談してください。刺激に非常に弱い方は、腕の内側で試してからお使いください。目に入らないよう注意してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Glycyrrhizic acid 2K — an anti-inflammatory active ingredient that calms redness and roughness in troubled skin
- ε-Aminocaproic acid — an anti-inflammatory active ingredient that cares for troubled skin and helps prevent acne and breakouts
- Nano-sized natural ceramide (Bioceramide; rice-bran sphingoglycolipid) — replenishes the skin's barrier to lock in moisture
- Concentrated glycerin, plant squalane and rice-bran extract — glycerin draws in moisture, squalane keeps skin soft and protects it from dryness, and rice-bran extract supports the skin barrier
- Five plant extracts — plant extracts that soothe and condition sensitive, troubled skin

**Simplified Chinese (简体中文):**

- 甘草酸二钾——抗炎有效成分，镇静问题肌肤的泛红和粗糙
- ε-氨基己酸——抗炎有效成分，护理问题肌肤，帮助预防痘痘和粉刺
- 纳米化天然神经酰胺（Bioceramide，米糠鞘糖脂）——补充肌肤屏障，锁住水分
- 浓甘油、植物角鲨烷和米糠提取物——甘油吸收水分，角鲨烷让肌肤柔软并预防干燥，米糠提取物帮助肌肤屏障
- 5种植物提取物——舒缓、调理敏感问题肌肤的植物提取物

**Traditional Chinese (繁體中文):**

- 甘草酸二鉀——抗炎有效成分，鎮靜問題肌膚的泛紅和粗糙
- ε-氨基己酸——抗炎有效成分，護理問題肌膚，幫助預防痘痘和粉刺
- 奈米化天然神經醯胺（Bioceramide，米糠鞘糖脂）——補充肌膚屏障，鎖住水分
- 濃甘油、植物角鯊烷和米糠萃取物——甘油吸收水分，角鯊烷讓肌膚柔軟並預防乾燥，米糠萃取物幫助肌膚屏障
- 5種植物萃取物——舒緩、調理敏感問題肌膚的植物萃取物

**Japanese (日本語):**

- グリチルリチン酸2K — 肌トラブルの赤みや荒れを鎮める抗炎症有効成分です
- ε-アミノカプロン酸 — 肌トラブルをケアし、ニキビ・吹き出物の予防を助ける抗炎症有効成分です
- ナノ化天然セラミド（ビオセラミド／コメヌカスフィンゴ糖脂質） — 肌のバリアを補い、うるおいを閉じ込めます
- 濃グリセリン、植物性スクワラン、コメヌカエキス — 濃グリセリンが水分を引き寄せ、スクワランが肌をやわらかく保ち乾燥から守り、コメヌカエキスがバリア機能を支えます
- 植物エキス5種 — 敏感でトラブルの起きやすい肌を整え、ケアする植物エキスです

#### Customer text by language

##### English (`en`) — Arouge Skin Trouble Care Liquid (45mL)

**Name:** Arouge Skin Trouble Care Liquid (45mL)

**What it does:** A medicated pre-lotion essence for sensitive skin that keeps having trouble — redness, roughness, dryness and stinging. Used right after washing your face, it calms troubled skin, supports the barrier with nano-sized ceramide, and helps prevent acne and breakouts. Fragrance-free and alcohol-free.

**Why it is good:** Its two anti-inflammatory active ingredients, glycyrrhizic acid 2K and ε-aminocaproic acid, care for troubled skin, and it is formulated to help prevent acne and breakouts. Nano-sized natural ceramide (Bioceramide; rice-bran sphingoglycolipid), concentrated glycerin, plant squalane and rice-bran extract support the skin barrier, with five plant extracts. Weakly acidic; fragrance-free, colourant-free, no mineral oil, no added surfactants, alcohol-free, paraben-free. Patch-, allergy-, stinging- and non-comedogenic-tested with sensitive-skin volunteers.

**Key features:**

- Active ingredients: glycyrrhizic acid 2K + ε-aminocaproic acid (anti-inflammatory)
- Nano-sized natural ceramide (Bioceramide) + concentrated glycerin, plant squalane, rice-bran extract
- Weakly acidic; fragrance-free, colourant-free, mineral-oil-free, no added surfactants, alcohol-free, paraben-free
- Patch / allergy / stinging / non-comedogenic tested with sensitive-skin volunteers
- After face washing, before lotion — about 2 pushes for the whole face; 45mL

**Best suited for:** Sensitive or dry skin with recurring redness, roughness, dryness or stinging; customers who want gentle, fragrance-free care that also helps prevent breakouts.

**Limitations:** The maker notes the tests do not guarantee no irritation or acne for everyone. Do not use on wounds, swelling or eczema. If redness, swelling, itching, irritation, white spots or darkening appear, stop and consult a dermatologist. If your skin is very irritation-prone, test on the inner arm first. Keep out of the eyes.

**Say to the customer:** “This is Arouge, a Japanese medicated essence for sensitive skin. Use it right after washing your face, before your lotion. It has ceramide and anti-inflammatory ingredients — no fragrance, no alcohol.”

**Dose / how to use (`dose`):** Right after washing your face, before your usual lotion: apply about 2 pushes over the whole face.

##### Simplified Chinese (简体中文) (`sc`) — Arouge 敏感肌修护化妆液（45mL）

**Name:** Arouge 敏感肌修护化妆液（45mL）

**What it does:** 专为反复出现问题的敏感肌设计的药用前导化妆液——针对泛红、粗糙、干燥和刺痛。洗脸后立即使用，护理问题肌肤，用纳米化神经酰胺帮助肌肤屏障，并帮助预防痘痘和粉刺。无香料、无酒精。

**Why it is good:** 两种抗炎有效成分——甘草酸二钾和ε-氨基己酸——护理问题肌肤，并有助于预防痘痘和粉刺。纳米化天然神经酰胺（Bioceramide，米糠鞘糖脂）、浓甘油、植物角鲨烷和米糠提取物帮助维护肌肤屏障，另含5种植物提取物。弱酸性，无香料、无色素、无矿物油、无添加表面活性剂、无酒精、无Paraben防腐剂。已在敏感肌志愿者中完成斑贴、过敏、刺痛和非致粉刺测试。

**Key features:**

- 有效成分：甘草酸二钾＋ε-氨基己酸（抗炎）
- 纳米化天然神经酰胺（Bioceramide）＋浓甘油、植物角鲨烷、米糠提取物
- 弱酸性；无香料、无色素、无矿物油、无添加表面活性剂、无酒精、无Paraben防腐剂
- 已做敏感肌斑贴／过敏／刺痛／非致粉刺测试
- 洗脸后、化妆水前使用；全脸约2泵；45mL

**Best suited for:** 反复泛红、粗糙、干燥、刺痛的敏感肌和干性肌；想要温和无香料护理、同时预防痘痘的顾客。

**Limitations:** 厂家注明：即使通过测试，也不能保证所有人都不产生刺激或痘痘。伤口、肿胀或湿疹部位请勿使用。如出现泛红、肿胀、瘙痒、刺激、白斑或色素沉着，请停用并咨询皮肤科医生。肌肤特别容易受刺激的人，请先在手臂内侧试用。注意不要入眼。

**Say to the customer:** “这是Arouge，日本专为敏感肌做的药用精华液。洗脸后、化妆水之前用。含神经酰胺和抗炎成分，无香料、无酒精。”

**Dose / how to use (`dose`):** 洗脸后立即、化妆水之前使用：全脸约2泵。

##### Traditional Chinese (繁體中文) (`tc`) — Arouge 敏感肌修護化妝液（45mL）

**Name:** Arouge 敏感肌修護化妝液（45mL）

**What it does:** 專為反覆出現問題的敏感肌設計的藥用前導化妝液——針對泛紅、粗糙、乾燥和刺痛。洗臉後立即使用，護理問題肌膚，用奈米化神經醯胺幫助肌膚屏障，並幫助預防痘痘和粉刺。無香料、無酒精。

**Why it is good:** 兩種抗炎有效成分——甘草酸二鉀和ε-氨基己酸——護理問題肌膚，並有助於預防痘痘和粉刺。奈米化天然神經醯胺（Bioceramide，米糠鞘糖脂）、濃甘油、植物角鯊烷和米糠萃取物幫助維護肌膚屏障，另含5種植物萃取物。弱酸性，無香料、無色素、無礦物油、無添加界面活性劑、無酒精、無Paraben防腐劑。已在敏感肌志願者中完成貼布、過敏、刺痛和非致粉刺測試。

**Key features:**

- 有效成分：甘草酸二鉀＋ε-氨基己酸（抗炎）
- 奈米化天然神經醯胺（Bioceramide）＋濃甘油、植物角鯊烷、米糠萃取物
- 弱酸性；無香料、無色素、無礦物油、無添加界面活性劑、無酒精、無Paraben防腐劑
- 已做敏感肌貼布／過敏／刺痛／非致粉刺測試
- 洗臉後、化妝水前使用；全臉約2泵；45mL

**Best suited for:** 反覆泛紅、粗糙、乾燥、刺痛的敏感肌和乾性肌；想要溫和無香料護理、同時預防痘痘的顧客。

**Limitations:** 廠家註明：即使通過測試，也不能保證所有人都不產生刺激或痘痘。傷口、腫脹或濕疹部位請勿使用。如出現泛紅、腫脹、搔癢、刺激、白斑或色素沉澱，請停用並諮詢皮膚科醫生。肌膚特別容易受刺激的人，請先在手臂內側試用。注意不要入眼。

**Say to the customer:** “這是Arouge，日本專為敏感肌做的藥用精華液。洗臉後、化妝水之前用。含神經醯胺和抗炎成分，無香料、無酒精。”

**Dose / how to use (`dose`):** 洗臉後立即、化妝水之前使用：全臉約2泵。

##### Japanese (日本語) (`ja`) — アルージェ スキントラブルケア リキッド（化粧液）

**Name:** アルージェ スキントラブルケア リキッド（化粧液）

**What it does:** 赤み・ザラつき・カサつき・ヒリつきなど、くり返す肌トラブルが気になる敏感肌のための薬用化粧液です。洗顔の直後に使うと、トラブルの起きた肌をケアし、ナノ化セラミドでバリアを支え、ニキビ・吹き出物の予防も助けます。無香料・アルコールフリーです。

**Why it is good:** 抗炎症有効成分のグリチルリチン酸2Kとε-アミノカプロン酸が肌トラブルをケアし、ニキビ・吹き出物の予防にも。ナノ化天然セラミド（ビオセラミド／コメヌカスフィンゴ糖脂質）、濃グリセリン、植物性スクワラン、コメヌカエキスがバリア機能をサポートし、5種の植物エキスも配合。弱酸性で、無香料・無着色・鉱物油不使用・界面活性剤無添加・アルコールフリー・パラベンフリー。敏感肌の方を対象に、パッチテスト・アレルギーテスト・スティンギングテスト・ノンコメドジェニックテスト済みです。

**Key features:**

- 有効成分：グリチルリチン酸2K＋ε-アミノカプロン酸（抗炎症）
- ナノ化天然セラミド（ビオセラミド）＋濃グリセリン・植物性スクワラン・コメヌカエキス配合
- 弱酸性／無香料・無着色・鉱物油不使用・界面活性剤無添加・アルコールフリー・パラベンフリー
- 敏感肌の方によるパッチ・アレルギー・スティンギング・ノンコメドジェニックテスト済み
- 洗顔後・化粧水の前に使用／顔全体で約2プッシュ／45mL

**Best suited for:** 赤み・ザラつき・カサつき・ヒリつきをくり返す敏感肌・乾燥肌の方、ニキビ・吹き出物を防ぎたい方、無香料でやさしいケアを求める方に。

**Limitations:** テスト済みでも、すべての方に刺激やニキビが起きないわけではありません（メーカー注記）。傷・はれもの・湿疹のある部位には使えません。赤み・はれ・かゆみ・刺激・色抜け（白斑等）・黒ずみなどが現れたら使用を中止し、皮膚科医に相談してください。刺激に非常に弱い方は、腕の内側で試してからお使いください。目に入らないよう注意してください。

**Say to the customer:** 「こちらはアルージェの薬用化粧液です。洗顔の直後、化粧水の前に使います。セラミドと抗炎症成分配合で、無香料・アルコールフリーです。」

**Dose / how to use (`dose`):** 洗顔の直後、化粧水の前に、顔全体で約2プッシュを使います。

### 5.24 エスセレクト 極み 緑寶青汁 — `ss-aojiru`

- **Japanese name:** エスセレクト 極み 緑寶青汁
- **English name:** S SELECT Kiwami Ryokuhou Aojiru (60 sticks)
- **Brand key:** `sselect`
- **Category:** `supplement`
- **Maker:** S SELECT エスセレクト
- **Size:** 3g×60包
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/aojiru-photo.jpg`
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** aojiru barley grass green juice vegetables 青汁 大麦若叶 大麥若葉 野菜不足 乳酸菌 エスセレクト sugi supplement サプリ

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「S SELECT」の青汁（食品）です。医薬品ではありません。1箱に3g×60包入りで、1包を飲み物に溶かして飲みます。スギ薬局の管理栄養士推奨の商品です。

**Why:** 主原料は九州産の大麦若葉で、ケールを含む国産野菜35種を配合。原材料表示によると、乳酸菌、ビフィズス菌、植物発酵粉末・発酵エキス、グルコサミン、パン酵母、蜂蜜固形分、卵殻カルシウムも含み、ビタミンC、ナイアシン、ビタミンE、パントテン酸、B2、B1、B6、A、葉酸、D、B12が添加されています。

**Features:**

- 九州産大麦若葉ベース＋国産野菜35種（ケール含む）
- 乳酸菌・ビフィズス菌配合（原材料表示による）
- 植物発酵粉末・発酵エキス、グルコサミン、パン酵母、卵殻カルシウムも配合
- 添加ビタミン：C、ナイアシン、E、パントテン酸、B2、B1、B6、A、葉酸、D、B12
- 3g×60包／1包を飲み物に溶かして

**Best for:** 野菜不足を感じている方、スギのプライベートブランドで手軽に青汁習慣を始めたい方に。

**Limits / cautions:** 食品であり医薬品ではないため、承認された効能・効果はありません。蜂蜜を含むため、1歳未満の乳児には絶対に与えないでください。食物アレルギーの方は原材料を確認してください。粉末をそのまま飲まず、必ず飲み物に溶かしてください。

#### Also in this product (`SUPPORTS`)

**English:**

- Kyushu barley grass and 35 kinds of Japanese vegetables (including kale) — the green base that tops up the vegetables daily meals lack, with dietary fibre and the nutrients of green vegetables
- Lactic acid bacteria and bifidobacteria — good bacteria that support a healthy balance in the intestines and regular bowel habits
- Fermented plant powder and extract — fermented plant nutrients that support digestion and daily condition
- Glucosamine — supports comfortable movement in the joints
- Egg-shell calcium — provides calcium to support the bones
- Honey — adds a mild natural sweetness, making the green juice easy to keep drinking
- Added vitamins (C, niacin, E, pantothenic acid, B2, B1, B6, A, folic acid, D and B12) — top up the vitamins daily meals often lack, supporting skin, energy and bones

**Simplified Chinese (简体中文):**

- 九州产大麦若叶和35种日本国产蔬菜（含羽衣甘蓝）——青汁的绿色基础，补充日常饮食缺少的蔬菜，含膳食纤维和绿色蔬菜的营养
- 乳酸菌和双歧杆菌——帮助维持肠道环境平衡和规律排便的好菌
- 植物发酵粉末和提取物——发酵植物的营养，帮助消化和日常状态
- 氨基葡萄糖——帮助关节活动顺畅
- 蛋壳钙——补充钙质，帮助骨骼
- 蜂蜜——带来淡淡的天然甜味，让青汁更容易坚持喝
- 添加维生素（C、烟酸、E、泛酸、B2、B1、B6、A、叶酸、D、B12）——补充日常饮食容易缺少的维生素，帮助皮肤、元气和骨骼

**Traditional Chinese (繁體中文):**

- 九州產大麥若葉和35種日本國產蔬菜（含羽衣甘藍）——青汁的綠色基礎，補充日常飲食缺少的蔬菜，含膳食纖維和綠色蔬菜的營養
- 乳酸菌和雙歧桿菌——幫助維持腸道環境平衡和規律排便的好菌
- 植物發酵粉末和萃取物——發酵植物的營養，幫助消化和日常狀態
- 葡萄糖胺——幫助關節活動順暢
- 蛋殼鈣——補充鈣質，幫助骨骼
- 蜂蜜——帶來淡淡的天然甜味，讓青汁更容易堅持喝
- 添加維生素（C、菸鹼酸、E、泛酸、B2、B1、B6、A、葉酸、D、B12）——補充日常飲食容易缺少的維生素，幫助皮膚、元氣和骨骼

**Japanese (日本語):**

- 九州産大麦若葉と国産野菜35種（ケール含む） — 食事で不足しがちな野菜を補う青汁のベースで、食物繊維と緑黄色野菜の栄養が摂れます
- 乳酸菌・ビフィズス菌 — 腸内の環境のバランスと、毎日のお通じのリズムを支える善玉菌です
- 植物発酵粉末・発酵エキス — 発酵した植物の栄養で、消化と毎日のコンディションを支えます
- グルコサミン — 関節のスムーズな動きを支えます
- 卵殻カルシウム — 骨を支えるカルシウムを補います
- 蜂蜜 — ほのかな自然の甘さで、青汁を飲みやすくします
- 添加ビタミン（C、ナイアシン、E、パントテン酸、B2、B1、B6、A、葉酸、D、B12） — 食事で不足しがちなビタミンを補い、肌・元気・骨を支えます

#### Customer text by language

##### English (`en`) — S SELECT Kiwami Ryokuhou Aojiru (60 sticks)

**Name:** S SELECT Kiwami Ryokuhou Aojiru (60 sticks)

**What it does:** Your daily vegetables in one glass: Kyushu barley grass blended with 35 kinds of Japanese vegetables, plus lactic acid bacteria, bifidobacteria and added vitamins — Sugi's own green juice, recommended by its registered dietitians.

**Why it is good:** The base is barley grass grown in Kyushu, blended with 35 kinds of Japanese-grown vegetables including kale. Per the ingredient list, it also contains lactic acid bacteria, bifidobacteria, fermented plant powder and extract, glucosamine, bread yeast, honey solids, egg-shell calcium, and added vitamins C, niacin, E, pantothenic acid, B2, B1, B6, A, folic acid, D and B12.

**Key features:**

- Kyushu-grown barley grass base + 35 kinds of domestic vegetables (incl. kale)
- Contains lactic acid bacteria and bifidobacteria (per the ingredient list)
- Also fermented plant powder/extract, glucosamine, bread yeast, egg-shell calcium
- Added vitamins: C, niacin, E, pantothenic acid, B2, B1, B6, A, folic acid, D, B12
- 3g × 60 sticks; mix 1 stick into a drink

**Best suited for:** Customers who feel they do not eat enough vegetables and want an easy daily green-juice habit from Sugi's own brand.

**Limitations:** Contains honey — never give it to infants under 1 year old. Check the ingredients if you have food allergies. Do not swallow the powder dry; always mix it into a drink.

**Say to the customer:** “This is Sugi's own green juice, from Kyushu barley grass and 35 Japanese vegetables. Mix one stick in water or milk each day. It is a food supplement, not a medicine.”

**Dose / how to use (`dose`):** Mix 1 stick into water, milk or another drink. Never swallow the powder dry.

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 极致绿宝青汁（60包）

**Name:** S SELECT 极致绿宝青汁（60包）

**What it does:** 一杯补足每天的蔬菜：九州产大麦若叶混合35种日本国产蔬菜，再加乳酸菌、双歧杆菌和多种维生素——这是Sugi自有品牌、由其注册营养师推荐的青汁。

**Why it is good:** 以九州产大麦若叶为基础，混合了包括羽衣甘蓝在内的35种日本国产蔬菜。据成分表，还含有乳酸菌、双歧杆菌、植物发酵粉末及提取物、氨基葡萄糖、面包酵母、蜂蜜固体、蛋壳钙，并添加了维生素C、烟酸、维生素E、泛酸、B2、B1、B6、A、叶酸、D、B12。

**Key features:**

- 九州产大麦若叶＋35种国产蔬菜（含羽衣甘蓝）
- 含乳酸菌和双歧杆菌（据成分表）
- 另含植物发酵粉末／提取物、氨基葡萄糖、面包酵母、蛋壳钙
- 添加维生素C、烟酸、E、泛酸、B2、B1、B6、A、叶酸、D、B12
- 3g×60包；每次1包溶入饮料

**Best suited for:** 觉得平时蔬菜吃得不够、想用Sugi自有品牌青汁轻松补充的顾客。

**Limitations:** 含有蜂蜜，1岁以下婴儿绝对不能食用。有食物过敏的人请确认成分。请勿干吞粉末，务必溶入饮料中饮用。

**Say to the customer:** “这是Sugi自有品牌的青汁，用九州大麦若叶和35种日本蔬菜做的。每天1包，溶在水或牛奶里。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 将1包溶入水、牛奶或其他饮料中饮用。请勿干吞粉末。

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 極致綠寶青汁（60包）

**Name:** S SELECT 極致綠寶青汁（60包）

**What it does:** 一杯補足每天的蔬菜：九州產大麥若葉混合35種日本國產蔬菜，再加乳酸菌、雙歧桿菌和多種維生素——這是Sugi自有品牌、由其登錄營養師推薦的青汁。

**Why it is good:** 以九州產大麥若葉為基礎，混合了包括羽衣甘藍在內的35種日本國產蔬菜。據成分表，還含有乳酸菌、雙歧桿菌、植物發酵粉末及萃取物、葡萄糖胺、麵包酵母、蜂蜜固體、蛋殼鈣，並添加了維生素C、菸鹼酸、維生素E、泛酸、B2、B1、B6、A、葉酸、D、B12。

**Key features:**

- 九州產大麥若葉＋35種國產蔬菜（含羽衣甘藍）
- 含乳酸菌和雙歧桿菌（據成分表）
- 另含植物發酵粉末／萃取物、葡萄糖胺、麵包酵母、蛋殼鈣
- 添加維生素C、菸鹼酸、E、泛酸、B2、B1、B6、A、葉酸、D、B12
- 3g×60包；每次1包溶入飲料

**Best suited for:** 覺得平時蔬菜吃得不夠、想用Sugi自有品牌青汁輕鬆補充的顧客。

**Limitations:** 含有蜂蜜，1歲以下嬰兒絕對不能食用。有食物過敏的人請確認成分。請勿乾吞粉末，務必溶入飲料中飲用。

**Say to the customer:** “這是Sugi自有品牌的青汁，用九州大麥若葉和35種日本蔬菜做的。每天1包，溶在水或牛奶裡。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 將1包溶入水、牛奶或其他飲料中飲用。請勿乾吞粉末。

##### Japanese (日本語) (`ja`) — エスセレクト 極み 緑寶青汁（60包）

**Name:** エスセレクト 極み 緑寶青汁（60包）

**What it does:** 毎日の野菜をコップ1杯で。九州産の大麦若葉に国産野菜35種を合わせ、乳酸菌・ビフィズス菌と各種ビタミンも入った、スギ薬局の管理栄養士推奨の青汁です。

**Why it is good:** 主原料は九州産の大麦若葉で、ケールを含む国産野菜35種を配合。原材料表示によると、乳酸菌、ビフィズス菌、植物発酵粉末・発酵エキス、グルコサミン、パン酵母、蜂蜜固形分、卵殻カルシウムも含み、ビタミンC、ナイアシン、ビタミンE、パントテン酸、B2、B1、B6、A、葉酸、D、B12が添加されています。

**Key features:**

- 九州産大麦若葉ベース＋国産野菜35種（ケール含む）
- 乳酸菌・ビフィズス菌配合（原材料表示による）
- 植物発酵粉末・発酵エキス、グルコサミン、パン酵母、卵殻カルシウムも配合
- 添加ビタミン：C、ナイアシン、E、パントテン酸、B2、B1、B6、A、葉酸、D、B12
- 3g×60包／1包を飲み物に溶かして

**Best suited for:** 野菜不足を感じている方、スギのプライベートブランドで手軽に青汁習慣を始めたい方に。

**Limitations:** 蜂蜜を含むため、1歳未満の乳児には絶対に与えないでください。食物アレルギーの方は原材料を確認してください。粉末をそのまま飲まず、必ず飲み物に溶かしてください。

**Say to the customer:** 「こちらはスギ薬局オリジナルの青汁です。九州産の大麦若葉と国産野菜35種が入っています。1日1包を水や牛乳に溶かしてどうぞ。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1包を水や牛乳などの飲み物に溶かして飲んでください。粉末をそのまま飲まないでください。

### 5.25 エスセレクト 亜鉛 リポソーム型 — `ss-zinc`

- **Japanese name:** エスセレクト 亜鉛 リポソーム型
- **English name:** S SELECT Liposomal Zinc (60 capsules)
- **Brand key:** `sselect`
- **Category:** `supplement`
- **Maker:** S SELECT エスセレクト
- **Size:** 60粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/zinc-photo.jpg`
- **Tags:** `quality`
- **Concerns:** 
- **Search keywords (`kw`):** zinc liposomal supplement mineral 亜鉛 リポソーム 锌 鋅 栄養機能食品 エスセレクト サプリ マカ

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「S SELECT」の亜鉛サプリメントで、栄養機能食品（亜鉛）です。60粒入り、1日2粒目安で約30日分です。

**Why:** 亜鉛の栄養機能表示は「亜鉛は、味覚を正常に保つのに必要な栄養素です。亜鉛は、皮膚や粘膜の健康維持を助ける栄養素です。亜鉛は、たんぱく質・核酸の代謝に関与して、健康の維持に役立つ栄養素です。」です。2粒で亜鉛15mgをリポソーム型で配合。メーカーは「日本初のリポソーム型亜鉛」としています（メーカー表示）。管理栄養士監修（パッケージ表示）です。

**Features:**

- 1日2粒で亜鉛15mg（リポソーム型）
- 2粒あたり銅0.6mg、クロム60μg、セレン50μg、国産酵素マカ10mgも配合
- 管理栄養士監修（パッケージ表示）
- 「日本初のリポソーム型亜鉛」はメーカー表示
- 60粒／約30日分

**Best for:** 公式の栄養機能表示のある亜鉛サプリを探している方、管理栄養士監修の処方を重視する方に。

**Limits / cautions:** 多く摂っても疾病が治癒したり、より健康が増進するものではありません。1日の目安量を守ってください。亜鉛の過剰摂取は銅の吸収を阻害するおそれがあるため、摂り過ぎに注意してください。乳幼児は摂取を避けてください。栄養機能食品は、消費者庁の個別審査を受けたものではありません。

#### Also in this product (`SUPPORTS`)

**English:**

- Liposomal zinc — zinc in liposome form; zinc is needed to keep taste normal, helps maintain healthy skin and mucous membranes, and is involved in protein and nucleic acid metabolism (the official nutrient-function claim)
- Copper — included to balance the zinc, because too much zinc can hinder copper absorption
- Chromium and selenium — trace minerals that support the body's normal metabolism and health; selenium also has antioxidant action
- Japanese enzyme maca — maca prepared with enzymes, supporting vitality and stamina

**Simplified Chinese (简体中文):**

- 脂质体锌——脂质体形式的锌。锌是维持正常味觉所必需的营养素，有助于维持皮肤和黏膜健康，并参与蛋白质和核酸的代谢（官方营养功能标示）
- 铜——为平衡锌而配合，因为锌摄入过量会妨碍铜的吸收
- 铬和硒——帮助身体正常代谢和健康的微量矿物质，硒还具有抗氧化作用
- 国产酵素玛卡——经酵素处理的玛卡，帮助活力和耐力

**Traditional Chinese (繁體中文):**

- 脂質體鋅——脂質體形式的鋅。鋅是維持正常味覺所必需的營養素，有助於維持皮膚和黏膜健康，並參與蛋白質和核酸的代謝（官方營養功能標示）
- 銅——為平衡鋅而配合，因為鋅攝入過量會妨礙銅的吸收
- 鉻和硒——幫助身體正常代謝和健康的微量礦物質，硒還具有抗氧化作用
- 國產酵素瑪卡——經酵素處理的瑪卡，幫助活力和耐力

**Japanese (日本語):**

- リポソーム型亜鉛 — リポソームの形にした亜鉛です。亜鉛は味覚を正常に保つのに必要な栄養素で、皮膚や粘膜の健康維持を助け、たんぱく質・核酸の代謝に関与します（公式の栄養機能表示）
- 銅 — 亜鉛を摂り過ぎると銅の吸収が妨げられるため、そのバランスを取るために配合されています
- クロム・セレン — 体の正常な代謝と健康を支える微量ミネラルで、セレンには抗酸化作用もあります
- 国産酵素マカ — 酵素処理したマカで、活力とスタミナを支えます

#### Customer text by language

##### English (`en`) — S SELECT Liposomal Zinc (60 capsules)

**Name:** S SELECT Liposomal Zinc (60 capsules)

**What it does:** Zinc in liposomal form, in a formula supervised by registered dietitians. The official nutrient-function claim is: “Zinc is a nutrient needed to keep taste normal. Zinc helps maintain healthy skin and mucous membranes. Zinc is involved in protein and nucleic acid metabolism and helps maintain health.”

**Why it is good:** The official nutrient-function claim for zinc is: “Zinc is a nutrient needed to keep taste normal. Zinc helps maintain healthy skin and mucous membranes. Zinc is involved in protein and nucleic acid metabolism and helps maintain health.” Two capsules provide 15mg of zinc in liposomal form; the maker describes it as Japan's first liposomal zinc (maker's claim), and the package states it is supervised by registered dietitians.

**Key features:**

- Zinc 15mg per daily 2 capsules, in liposomal form
- Per 2 capsules also: copper 0.6mg, chromium 60μg, selenium 50μg, Japanese enzyme maca 10mg
- Supervised by registered dietitians (package claim)
- “Japan's first liposomal zinc” — maker's claim
- 60 capsules / about 30 days

**Best suited for:** Customers who want a zinc supplement carrying the official nutrient-function claim, in a dietitian-supervised formula.

**Limitations:** Keep to the daily amount — taking more does not cure disease or improve health further. Too much zinc can hinder copper absorption, so avoid over-intake. Infants and children should avoid this product.

**Say to the customer:** “This is Sugi's liposomal zinc. Two capsules a day give 15 milligrams of zinc — zinc helps keep taste normal and skin healthy. It is a supplement, not a medicine.”

**Dose / how to use (`dose`):** Take 2 capsules a day. (60 capsules is about 30 days.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 脂质体锌（60粒）

**Name:** S SELECT 脂质体锌（60粒）

**What it does:** 由注册营养师监修的脂质体锌。官方营养功能标示为：“锌是维持正常味觉所必需的营养素。锌有助于维持皮肤和黏膜的健康。锌参与蛋白质和核酸的代谢，有助于维持健康。”

**Why it is good:** 锌的官方营养功能标示为：“锌是维持正常味觉所必需的营养素。锌有助于维持皮肤和黏膜的健康。锌参与蛋白质和核酸的代谢，有助于维持健康。”每日2粒提供15mg脂质体形式的锌；厂家称其为日本首款脂质体锌（厂家说法），包装标示由注册营养师监修。

**Key features:**

- 每日2粒含锌15mg（脂质体形式）
- 每2粒另含：铜0.6mg、铬60μg、硒50μg、国产酵素玛卡10mg
- 注册营养师监修（包装标示）
- “日本首款脂质体锌”为厂家说法
- 60粒／约30天量

**Best suited for:** 想要带有官方营养功能标示的锌补充剂、并看重营养师监修配方的顾客。

**Limitations:** 请遵守每日参考量——多吃并不能治病或让身体更健康。锌摄入过量会妨碍铜的吸收，请避免过量。婴幼儿请勿食用。

**Say to the customer:** “这是Sugi的脂质体锌。每天2粒，含锌15毫克。锌有助于维持正常味觉和皮肤健康。它是保健品，不是药品。”

**Dose / how to use (`dose`):** 每日2粒。（60粒约30天量。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 脂質體鋅（60粒）

**Name:** S SELECT 脂質體鋅（60粒）

**What it does:** 由登錄營養師監修的脂質體鋅。官方營養功能標示為：「鋅是維持正常味覺所必需的營養素。鋅有助於維持皮膚和黏膜的健康。鋅參與蛋白質和核酸的代謝，有助於維持健康。」

**Why it is good:** 鋅的官方營養功能標示為：“鋅是維持正常味覺所必需的營養素。鋅有助於維持皮膚和黏膜的健康。鋅參與蛋白質和核酸的代謝，有助於維持健康。”每日2粒提供15mg脂質體形式的鋅；廠家稱其為日本首款脂質體鋅（廠家說法），包裝標示由登錄營養師監修。

**Key features:**

- 每日2粒含鋅15mg（脂質體形式）
- 每2粒另含：銅0.6mg、鉻60μg、硒50μg、國產酵素瑪卡10mg
- 登錄營養師監修（包裝標示）
- “日本首款脂質體鋅”為廠家說法
- 60粒／約30天量

**Best suited for:** 想要帶有官方營養功能標示的鋅補充劑、並看重營養師監修配方的顧客。

**Limitations:** 請遵守每日參考量——多吃並不能治病或讓身體更健康。鋅攝入過量會妨礙銅的吸收，請避免過量。嬰幼兒請勿食用。

**Say to the customer:** “這是Sugi的脂質體鋅。每天2粒，含鋅15毫克。鋅有助於維持正常味覺和皮膚健康。它是保健品，不是藥品。”

**Dose / how to use (`dose`):** 每日2粒。（60粒約30天量。）

##### Japanese (日本語) (`ja`) — エスセレクト 亜鉛 リポソーム型（60粒）

**Name:** エスセレクト 亜鉛 リポソーム型（60粒）

**What it does:** 管理栄養士監修の、リポソーム型の亜鉛です。栄養機能表示は「亜鉛は、味覚を正常に保つのに必要な栄養素です。亜鉛は、皮膚や粘膜の健康維持を助ける栄養素です。亜鉛は、たんぱく質・核酸の代謝に関与して、健康の維持に役立つ栄養素です。」です。

**Why it is good:** 亜鉛の栄養機能表示は「亜鉛は、味覚を正常に保つのに必要な栄養素です。亜鉛は、皮膚や粘膜の健康維持を助ける栄養素です。亜鉛は、たんぱく質・核酸の代謝に関与して、健康の維持に役立つ栄養素です。」です。2粒で亜鉛15mgをリポソーム型で配合。メーカーは「日本初のリポソーム型亜鉛」としています（メーカー表示）。管理栄養士監修（パッケージ表示）です。

**Key features:**

- 1日2粒で亜鉛15mg（リポソーム型）
- 2粒あたり銅0.6mg、クロム60μg、セレン50μg、国産酵素マカ10mgも配合
- 管理栄養士監修（パッケージ表示）
- 「日本初のリポソーム型亜鉛」はメーカー表示
- 60粒／約30日分

**Best suited for:** 公式の栄養機能表示のある亜鉛サプリを探している方、管理栄養士監修の処方を重視する方に。

**Limitations:** 1日の目安量を守ってください。多く摂っても疾病が治癒したり、より健康が増進するものではありません。亜鉛の過剰摂取は銅の吸収を阻害するおそれがあるため、摂り過ぎに注意してください。乳幼児は摂取を避けてください。

**Say to the customer:** 「こちらはスギのリポソーム型亜鉛です。1日2粒で亜鉛15mg。味覚を正常に保ち、皮膚や粘膜の健康維持を助ける栄養素です。医薬品ではなくサプリメントです。」

**Dose / how to use (`dose`):** 1日2粒が目安です。（60粒で約30日分です。）

### 5.26 エスセレクト リポソーム型レチノール＋ — `ss-retinol`

- **Japanese name:** エスセレクト リポソーム型レチノール＋
- **English name:** S SELECT Liposomal Retinol + (30 capsules)
- **Brand key:** `sselect`
- **Category:** `supplement`
- **Maker:** S SELECT エスセレクト
- **Size:** 30粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/retinol-photo.jpg`
- **Tags:** `quality`
- **Concerns:** `vitC`
- **Search keywords (`kw`):** retinol liposomal vitamin a beauty supplement placenta ceramide レチノール リポソーム 视黄醇 脂质体 視黃醇 脂質體 プラセンタ セラミド インナービューティー エスセレクト サプリ 美容

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「S SELECT」のレチノールサプリメント（栄養補助食品）です。栄養機能食品ではないため、公式の栄養機能表示はありません。30粒入り、1日1粒目安で約30日分。管理栄養士監修（パッケージ表示）、日本製です。飲むタイプのインナービューティーケアで、肌に塗るクリームではありません。

**Why:** パッケージ表示では、1粒にレチノール770μgをリポソーム型で配合しています。「日本初」の注記は、DELTのリポソーム原料が日本で初めて製造されたことを指します（メーカー表示）。エクソソーム含有プラセンタ、植物由来セラミド、ザクロエキス、リンゴ抽出物を配合しています（メーカー表示）。

**Features:**

- 1粒あたりレチノール770μg（パッケージ表示）
- 「日本初」の注記＝DELTのリポソーム原料が日本初製造（メーカー表示）
- エクソソーム含有プラセンタ・植物由来セラミド・ザクロエキス・リンゴ抽出物配合（メーカー表示）
- 管理栄養士監修（パッケージ表示）／日本製
- 全原材料と各成分の配合量は公式オンライン情報では公開されていません — パウチ裏面に表示されています（裏面写真は未取得）
- パッケージ自体の妊娠に関する注意書きはオンラインでは確認できていません（そのため、お客様表示では薬剤師・登録販売者への相談を案内しています）

**Best for:** 内側からのツヤ・透明感を意識したい方、大人の美容習慣を見直したい方に（メーカーの位置づけ）。

**Limits / cautions:** 1日1粒を守ってください。食品であり医薬品ではないため、多く摂っても疾病が治癒するものではありません。乳幼児・小児は摂取を避けてください。妊娠中・妊娠を希望する方には、ビタミンA（レチノール）を含むため、購入前に薬剤師・登録販売者へ相談するよう案内してください。原材料の詳細はパウチ裏面で確認してください（裏面写真は未取得）。

#### Also in this product (`SUPPORTS`)

**English:**

- Liposomal retinol — vitamin A sealed inside phospholipid capsules designed for absorption; the core ingredient for days when you want to care about moisture and firmness
- Exosome-containing placenta extract — a beauty material long used by beauty-conscious people, included for daily beauty and condition
- Plant-derived ceramide — ceramide is one of the important ingredients for keeping skin moist and healthy; supports moisture from the diet
- Pomegranate extract — one of the formula's two fruit polyphenols, for inner beauty care
- Apple extract — the second fruit polyphenol, for inner beauty care

**Simplified Chinese (简体中文):**

- 脂质体视黄醇——将维生素A封入以吸收为设计理念的磷脂胶囊中；是在意肌肤水润与紧致时的核心成分
- 含外泌体的胎盘素提取物——长期被注重美容的人群使用的美容素材，为日常美容与状态而配合
- 植物源神经酰胺——神经酰胺是保持肌肤水润健康的重要成分之一；从饮食中支持肌肤水分
- 石榴提取物——本配方两种水果多酚之一，用于内在美容护理
- 苹果提取物——第二种水果多酚，用于内在美容护理

**Traditional Chinese (繁體中文):**

- 脂質體視黃醇——將維生素A封入以吸收為設計理念的磷脂膠囊中；是在意肌膚水潤與緊緻時的核心成分
- 含外泌體的胎盤素萃取物——長期被注重美容的人群使用的美容素材，為日常美容與狀態而配合
- 植物來源神經醯胺——神經醯胺是保持肌膚水潤健康的重要成分之一；從飲食中支持肌膚水分
- 石榴萃取物——本配方兩種水果多酚之一，用於內在美容護理
- 蘋果萃取物——第二種水果多酚，用於內在美容護理

**Japanese (日本語):**

- リポソーム型レチノール — ビタミンAを、吸収を意識して設計されたリン脂質のカプセルに包んだもの。うるおいとハリを意識したい日の中心成分です
- エクソソーム含有プラセンタ — 美容を意識する方々に長く使われてきた美容素材で、毎日の美容とコンディションのために配合されています
- 植物由来セラミド — セラミドは肌のうるおいと健康を保つ大切な成分のひとつ。食事からうるおいを支えます
- ザクロエキス — 処方の2種の果実ポリフェノールのひとつで、インナービューティーケアに
- リンゴ抽出物 — もうひとつの果実ポリフェノールで、インナービューティーケアに

#### Customer text by language

##### English (`en`) — S SELECT Liposomal Retinol + (30 capsules)

**Name:** S SELECT Liposomal Retinol + (30 capsules)

**What it does:** A “drinkable retinol” for inner beauty: retinol (vitamin A) sealed in liposomes — tiny phospholipid capsules designed with absorption in mind — to support moisture- and firmness-conscious skin from inside, for glow and clarity from within. It is a supplement you take by mouth, not a cream for the skin.

**Why it is good:** Sugi's own brand S SELECT, supervised by a registered dietitian and made in Japan. The retinol is in liposomal form — sealed inside phospholipid capsules — and the formula adds placenta extract, plant-derived ceramide and two fruit polyphenols (maker's description).

**Key features:**

- Liposomal retinol — vitamin A sealed in phospholipid capsules designed for absorption
- With exosome-containing placenta extract and plant-derived ceramide
- With pomegranate and apple extracts — two fruit polyphenols
- Supervised by a registered dietitian; made in Japan
- Supplement food — not a nutrient function food, and not a medicine

**Best suited for:** For people who want glow and clarity from inside; who want to start full-scale care they can actually feel; who want to rethink their adult beauty routine.

**Limitations:** Keep to 1 capsule a day. This is a food, not a medicine — taking more does not cure disease. Not for infants or children. Pregnant, or hoping to conceive? Please ask the pharmacist or a registered seller first — this product contains vitamin A (retinol).

**Say to the customer:** “This is Sugi's own ‘drinkable retinol’ — a beauty supplement you take by mouth, one capsule a day, for glow and clarity from inside. It is a food supplement, not a medicine and not a skin cream.”

**Dose / how to use (`dose`):** Take 1 capsule a day with water. (One pouch is about 30 days.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 脂质体视黄醇＋（30粒）

**Name:** S SELECT 脂质体视黄醇＋（30粒）

**What it does:** 可以“喝”的视黄醇，内在美容新习惯：将视黄醇（维生素A）封入以吸收为设计理念的脂质体中，从内侧呵护在意水润与紧致的肌肤，带来由内而外的光泽与透亮感。这是口服补充剂，不是涂抹在皮肤上的面霜。

**Why it is good:** 杉药局自有品牌S SELECT，由注册营养师监修、日本制造。视黄醇采用脂质体形式——封入磷脂胶囊中；配方还加入了胎盘素提取物、植物源神经酰胺和两种水果多酚（厂家说明）。

**Key features:**

- 脂质体视黄醇——将维生素A封入以吸收为设计理念的磷脂胶囊
- 含外泌体胎盘素提取物和植物源神经酰胺
- 含石榴提取物和苹果提取物——两种水果多酚
- 注册营养师监修／日本制造
- 营养辅助食品——不是营养功能食品，也不是药品

**Best suited for:** 适合想由内而外拥有光泽与透亮感的人、想开始认真且能感受到的护理的人、想重新审视成人美容习惯的人。

**Limitations:** 请遵守每日1粒。本品是食品，不是药品，多吃并不能治愈疾病。婴幼儿请勿食用。怀孕中或希望怀孕？请先咨询药剂师或登录贩卖者——本品含有维生素A（视黄醇）。

**Say to the customer:** “这是杉药局自有品牌的‘可以喝的视黄醇’，是口服的美容补充剂，每天1粒，由内而外带来光泽与透亮。它是食品，不是药品，也不是面霜。”

**Dose / how to use (`dose`):** 每日1粒，用水送服。（一袋约30天量。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 脂質體視黃醇＋（30粒）

**Name:** S SELECT 脂質體視黃醇＋（30粒）

**What it does:** 可以「喝」的視黃醇，內在美容新習慣：將視黃醇（維生素A）封入以吸收為設計理念的脂質體中，從內側呵護在意水潤與緊緻的肌膚，帶來由內而外的光澤與透亮感。這是口服補充劑，不是塗抹在皮膚上的面霜。

**Why it is good:** 杉藥局自有品牌S SELECT，由登錄營養師監修、日本製造。視黃醇採用脂質體形式——封入磷脂膠囊中；配方還加入了胎盤素萃取物、植物來源神經醯胺和兩種水果多酚（廠家說明）。

**Key features:**

- 脂質體視黃醇——將維生素A封入以吸收為設計理念的磷脂膠囊
- 含外泌體胎盤素萃取物和植物來源神經醯胺
- 含石榴萃取物和蘋果萃取物——兩種水果多酚
- 登錄營養師監修／日本製造
- 營養輔助食品——不是營養功能食品，也不是藥品

**Best suited for:** 適合想由內而外擁有光澤與透亮感的人、想開始認真且能感受到的護理的人、想重新審視成人美容習慣的人。

**Limitations:** 請遵守每日1粒。本品是食品，不是藥品，多吃並不能治癒疾病。嬰幼兒請勿食用。懷孕中或希望懷孕？請先諮詢藥劑師或登錄販賣者——本品含有維生素A（視黃醇）。

**Say to the customer:** “這是杉藥局自有品牌的‘可以喝的視黃醇’，是口服的美容補充劑，每天1粒，由內而外帶來光澤與透亮。它是食品，不是藥品，也不是面霜。”

**Dose / how to use (`dose`):** 每日1粒，用水送服。（一袋約30天量。）

##### Japanese (日本語) (`ja`) — エスセレクト リポソーム型レチノール＋（30粒）

**Name:** エスセレクト リポソーム型レチノール＋（30粒）

**What it does:** 「飲むレチノール」のインナービューティー習慣。レチノール（ビタミンA）を、吸収を意識して設計されたリポソーム（リン脂質のカプセル）に包み、うるおいとハリを意識する肌を内側から支え、内側からの輝きと透明感を目指します。肌に塗るクリームではなく、飲むサプリメントです。

**Why it is good:** スギ薬局のプライベートブランド「エスセレクト」の商品で、管理栄養士監修・日本製です。レチノールはリン脂質のカプセルに包んだリポソーム型で、エクソソーム含有プラセンタ、植物由来セラミド、2種の果実ポリフェノールを配合しています（メーカー説明）。

**Key features:**

- リポソーム型レチノール — 吸収を意識して設計されたリン脂質カプセルにビタミンAを封入
- エクソソーム含有プラセンタ・植物由来セラミド配合
- ザクロエキス・リンゴ抽出物（2種の果実ポリフェノール）配合
- 管理栄養士監修／日本製
- 栄養補助食品 — 栄養機能食品ではなく、医薬品でもありません

**Best suited for:** 内側から輝く透明感を手に入れたい方、実感できる本格的なケアを始めたい方、大人のための美容習慣を見直したい方に。

**Limitations:** 1日1粒を守ってください。本品は食品であり医薬品ではなく、多く摂っても疾病が治癒するものではありません。乳幼児・小児は摂取を避けてください。妊娠中、または妊娠を希望される方は、ビタミンA（レチノール）を含むため、購入前に薬剤師・登録販売者にご相談ください。

**Say to the customer:** 「こちらはスギ薬局オリジナルの『飲むレチノール』です。塗るクリームではなく、1日1粒飲む美容サプリメントで、内側からの輝きと透明感を意識した商品です。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日1粒を、水でお摂りください。（1袋で約30日分です。）

### 5.27 エスセレクト リポソーム型マルチビタミン＋ — `ss-multivit`

- **Japanese name:** エスセレクト リポソーム型マルチビタミン＋
- **English name:** S SELECT Liposomal Multivitamin + (90 capsules)
- **Brand key:** `sselect`
- **Category:** `supplement`
- **Maker:** S SELECT エスセレクト
- **Size:** 90粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/multivit-photo.jpg`
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** multivitamin liposomal vitamin b supplement マルチビタミン リポソーム 复合维生素 複合維生素 ビタミンB 栄養機能食品 營養機能食品 エスセレクト サプリ bioperine 黒胡椒

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「S SELECT」のマルチビタミンサプリメントで、栄養機能食品（ビタミンB1・ビタミンB2・ビタミンB6）です。11種のビタミン（A、B1、B2、B6、パントテン酸、ナイアシン、B12、葉酸、C、E、D）を配合。1日3粒目安で約30日分。管理栄養士監修（パッケージ表示）、日本製です。

**Why:** ビタミンB1・B2・B6の公式の栄養機能表示は「ビタミンB1は、炭水化物からのエネルギー産生と皮膚や粘膜の健康維持を助ける栄養素です。」「ビタミンB2は、皮膚や粘膜の健康維持を助ける栄養素です。」「ビタミンB6は、たんぱく質からのエネルギーの産生と皮膚や粘膜の健康維持を助ける栄養素です。」です。メーカーによると、水溶性で体内から失われやすいビタミンB群には、時間をかけてゆっくり溶ける持続型コーティングを採用し、処方の一部は吸収を意識したリポソーム加工をしています。

**Features:**

- 11種のビタミン配合：A、B1、B2、B6、パントテン酸、ナイアシン、B12、葉酸、C、E、D
- ビタミンB群は持続型コーティング（時間をかけてゆっくり溶ける／メーカー説明）
- 処方の一部はリポソーム加工（吸収を意識した送達システム／メーカー説明）
- 「日本初」の注記＝メタソーム®の原料が日本初製造（メーカー表示）
- BioPerine®（黒コショウ抽出物）配合
- 各ビタミンの配合量は公式オンライン情報では公開されていません — パウチ裏面に表示されています（裏面写真は未取得）。配合量は案内しないでください
- 妊娠・小児に関する注意書きは、オンラインの公式情報では公表されていません

**Best for:** 食生活が不規則な方、外食が多く野菜不足の方、美容や健康が気になる方に（メーカーの位置づけ）。

**Limits / cautions:** 1日の目安量を守ってください。多く摂っても疾病が治癒したり、より健康が増進するものではありません。栄養機能食品は、特定保健用食品と異なり、消費者庁長官による個別の審査を受けたものではありません。食生活は、主食・主菜・副菜を基本に、食事のバランスを。

#### Also in this product (`SUPPORTS`)

**English:**

- Vitamin B1 — helps produce energy from carbohydrates and keep skin and mucous membranes healthy
- Vitamin B2 — helps keep skin and mucous membranes healthy
- Vitamin B6 — helps produce energy from protein and keep skin and mucous membranes healthy
- Vitamin B12 — helps form red blood cells
- Folic acid — helps form red blood cells and contributes to the normal development of the fetus
- Vitamin A — helps maintain night vision and keep skin and mucous membranes healthy
- Vitamin C — helps keep skin and mucous membranes healthy and has an antioxidant effect
- Vitamin D — promotes calcium absorption in the intestine and helps form bones
- Vitamin E — by its antioxidant effect, protects the body's lipids from oxidation and helps keep cells healthy
- Niacin — helps keep skin and mucous membranes healthy
- Pantothenic acid — helps keep skin and mucous membranes healthy
- BioPerine® (black pepper extract) — included to support how efficiently the nutrients are used

**Simplified Chinese (简体中文):**

- 维生素B1——有助于从碳水化合物产生能量，并维持皮肤和黏膜健康
- 维生素B2——有助于维持皮肤和黏膜健康
- 维生素B6——有助于从蛋白质产生能量，并维持皮肤和黏膜健康
- 维生素B12——有助于红血球的形成
- 叶酸——有助于红血球的形成，并有助于胎儿的正常发育
- 维生素A——有助于维持夜间视力，并维持皮肤和黏膜健康
- 维生素C——有助于维持皮肤和黏膜健康，并具有抗氧化作用
- 维生素D——促进肠道对钙的吸收，有助于骨骼形成
- 维生素E——凭借其抗氧化作用，保护体内脂质免受氧化，有助于维持细胞健康
- 烟酸——有助于维持皮肤和黏膜健康
- 泛酸——有助于维持皮肤和黏膜健康
- BioPerine®（黑胡椒提取物）——帮助提高营养素的利用效率

**Traditional Chinese (繁體中文):**

- 維生素B1——有助於從碳水化合物產生能量，並維持皮膚和黏膜健康
- 維生素B2——有助於維持皮膚和黏膜健康
- 維生素B6——有助於從蛋白質產生能量，並維持皮膚和黏膜健康
- 維生素B12——有助於紅血球的形成
- 葉酸——有助於紅血球的形成，並有助於胎兒的正常發育
- 維生素A——有助於維持夜間視力，並維持皮膚和黏膜健康
- 維生素C——有助於維持皮膚和黏膜健康，並具有抗氧化作用
- 維生素D——促進腸道對鈣的吸收，有助於骨骼形成
- 維生素E——憑藉其抗氧化作用，保護體內脂質免受氧化，有助於維持細胞健康
- 菸鹼酸——有助於維持皮膚和黏膜健康
- 泛酸——有助於維持皮膚和黏膜健康
- BioPerine®（黑胡椒萃取物）——幫助提高營養素的利用效率

**Japanese (日本語):**

- ビタミンB1 — ビタミンB1は、炭水化物からのエネルギー産生と皮膚や粘膜の健康維持を助ける栄養素です
- ビタミンB2 — ビタミンB2は、皮膚や粘膜の健康維持を助ける栄養素です
- ビタミンB6 — ビタミンB6は、たんぱく質からのエネルギーの産生と皮膚や粘膜の健康維持を助ける栄養素です
- ビタミンB12 — 赤血球の形成を助けます
- 葉酸 — 赤血球の形成を助け、胎児の正常な発育に寄与します
- ビタミンA — 夜間の視力の維持を助け、皮膚や粘膜の健康維持を助けます
- ビタミンC — 皮膚や粘膜の健康維持を助け、抗酸化作用を持ちます
- ビタミンD — 腸管でのカルシウムの吸収を促進し、骨の形成を助けます
- ビタミンE — 抗酸化作用により、体内の脂質を酸化から守り、細胞の健康維持を助けます
- ナイアシン — 皮膚や粘膜の健康維持を助けます
- パントテン酸 — 皮膚や粘膜の健康維持を助けます
- BioPerine®（黒コショウ抽出物）— 栄養素が効率よく使われるのを支えるために配合されています

#### Customer text by language

##### English (`en`) — S SELECT Liposomal Multivitamin + (90 capsules)

**Name:** S SELECT Liposomal Multivitamin + (90 capsules)

**What it does:** Eleven vitamins in one daily habit, for people whose meals are irregular or short on vegetables. The B vitamins are in a sustained-release coating — because water-soluble B vitamins are easily lost from the body, the coating dissolves slowly over time — and part of the formula is liposome-processed, a delivery system designed for absorption.

**Why it is good:** This is a nutrient function food for vitamins B1, B2 and B6. The official nutrient-function claims are: “Vitamin B1 is a nutrient that helps produce energy from carbohydrates and maintain the health of the skin and mucous membranes.” “Vitamin B2 is a nutrient that helps maintain the health of the skin and mucous membranes.” “Vitamin B6 is a nutrient that helps produce energy from protein and maintain the health of the skin and mucous membranes.”

**Key features:**

- 11 vitamins: A, B1, B2, B6, pantothenic acid, niacin, B12, folic acid, C, E, D
- B vitamins in a sustained-release coating that dissolves slowly over time (maker's description)
- Part of the formula is liposome-processed, designed for absorption (maker's description)
- With BioPerine® (black pepper extract)
- Nutrient function food (B1・B2・B6) — not a medicine

**Best suited for:** For people with irregular eating habits; people who eat out a lot and don't get enough vegetables; people who care about beauty and health.

**Limitations:** Keep to the daily guide amount. Taking more does not cure disease or improve health. Unlike Foods for Specified Health Uses, this product has not been individually reviewed by the Commissioner of the Consumer Affairs Agency. Base your diet on balanced meals — staple food, a main dish and side dishes.

**Say to the customer:** “This is Sugi's liposomal multivitamin — eleven vitamins in one. Three capsules once a day. The B vitamins are slow-release. It is a supplement food, not a medicine.”

**Dose / how to use (`dose`):** Take 3 capsules once a day, as a guide. (One pouch is about 30 days.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 脂质体复合维生素＋（90粒）

**Name:** S SELECT 脂质体复合维生素＋（90粒）

**What it does:** 把11种维生素汇成一个每日习惯，适合饮食不规律、蔬菜摄取不足的人。B族维生素采用缓释包衣——因为水溶性B族维生素容易从体内流失，包衣会随时间慢慢溶解；配方的一部分经过脂质体加工，是以吸收为设计理念的递送方式。

**Why it is good:** 本品是营养功能食品（维生素B1・B2・B6）。官方营养功能声称为：“维生素B1是有助于从碳水化合物产生能量、并维持皮肤和黏膜健康的营养素。”“维生素B2是有助于维持皮肤和黏膜健康的营养素。”“维生素B6是有助于从蛋白质产生能量、并维持皮肤和黏膜健康的营养素。”

**Key features:**

- 11种维生素：A、B1、B2、B6、泛酸、烟酸、B12、叶酸、C、E、D
- B族维生素采用缓释包衣，随时间慢慢溶解（厂家说明）
- 配方的一部分经过脂质体加工，以吸收为设计理念（厂家说明）
- 含BioPerine®（黑胡椒提取物）
- 营养功能食品（B1・B2・B6），不是药品

**Best suited for:** 适合饮食不规律的人、经常在外就餐蔬菜吃得不够的人、在意美容与健康的人。

**Limitations:** 请遵守每日参考量。多吃并不能治愈疾病或进一步增进健康。本品与特定保健用食品不同，未经消费者厅长官的个别审查。饮食应以主食、主菜、副菜为基础，保持均衡。

**Say to the customer:** “这是Sugi的脂质体复合维生素，一次补齐11种维生素。每天一次、每次3粒。B族维生素是缓释型的。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 每日一次、每次3粒，作为参考量。（一袋约30天量。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 脂質體複合維生素＋（90粒）

**Name:** S SELECT 脂質體複合維生素＋（90粒）

**What it does:** 把11種維生素匯成一個每日習慣，適合飲食不規律、蔬菜攝取不足的人。B群維生素採用緩釋包衣——因為水溶性B群維生素容易從體內流失，包衣會隨時間慢慢溶解；配方的一部分經過脂質體加工，是以吸收為設計理念的遞送方式。

**Why it is good:** 本品是營養功能食品（維生素B1・B2・B6）。官方營養功能聲稱為：「維生素B1是有助於從碳水化合物產生能量、並維持皮膚和黏膜健康的營養素。」「維生素B2是有助於維持皮膚和黏膜健康的營養素。」「維生素B6是有助於從蛋白質產生能量、並維持皮膚和黏膜健康的營養素。」

**Key features:**

- 11種維生素：A、B1、B2、B6、泛酸、菸鹼酸、B12、葉酸、C、E、D
- B群維生素採用緩釋包衣，隨時間慢慢溶解（廠家說明）
- 配方的一部分經過脂質體加工，以吸收為設計理念（廠家說明）
- 含BioPerine®（黑胡椒萃取物）
- 營養功能食品（B1・B2・B6），不是藥品

**Best suited for:** 適合飲食不規律的人、經常外食蔬菜吃得不夠的人、在意美容與健康的人。

**Limitations:** 請遵守每日參考量。多吃並不能治癒疾病或進一步增進健康。本品與特定保健用食品不同，未經消費者廳長官的個別審查。飲食應以主食、主菜、副菜為基礎，保持均衡。

**Say to the customer:** “這是Sugi的脂質體複合維生素，一次補齊11種維生素。每天一次、每次3粒。B群維生素是緩釋型的。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 每日一次、每次3粒，作為參考量。（一袋約30天量。）

##### Japanese (日本語) (`ja`) — エスセレクト リポソーム型マルチビタミン＋（90粒）

**Name:** エスセレクト リポソーム型マルチビタミン＋（90粒）

**What it does:** 食事が不規則だったり野菜が不足しがちな方へ、11種のビタミンを毎日の習慣で。水溶性で体内から失われやすいビタミンB群には、時間をかけてゆっくり溶ける持続型コーティングを採用し、処方の一部は吸収を意識したリポソーム加工をしています。

**Why it is good:** 栄養機能食品（ビタミンB1・ビタミンB2・ビタミンB6）です。公式の栄養機能表示は「ビタミンB1は、炭水化物からのエネルギー産生と皮膚や粘膜の健康維持を助ける栄養素です。」「ビタミンB2は、皮膚や粘膜の健康維持を助ける栄養素です。」「ビタミンB6は、たんぱく質からのエネルギーの産生と皮膚や粘膜の健康維持を助ける栄養素です。」です。

**Key features:**

- 11種のビタミン：A、B1、B2、B6、パントテン酸、ナイアシン、B12、葉酸、C、E、D
- ビタミンB群は持続型コーティング（ゆっくり溶ける）
- 処方の一部はリポソーム加工（吸収を意識した送達）
- BioPerine®（黒コショウ抽出物）配合
- 栄養機能食品（B1・B2・B6）／医薬品ではありません

**Best suited for:** 食生活が不規則な方、外食が多く野菜不足の方、美容や健康が気になる方に。

**Limitations:** 1日の目安量を守ってください。多く摂っても疾病が治癒したり、より健康が増進するものではありません。本品は、特定保健用食品と異なり、消費者庁長官による個別の審査を受けたものではありません。食生活は、主食、主菜、副菜を基本に、食事のバランスを。

**Say to the customer:** 「こちらはスギのリポソーム型マルチビタミンです。11種のビタミンを1日1回3粒で。ビタミンB群はゆっくり溶ける持続型です。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日1回3粒が目安です。（1袋で約30日分です。）

### 5.28 エスセレクト リポソーム型ヘム鉄＋ — `ss-hemeiron`

- **Japanese name:** エスセレクト リポソーム型ヘム鉄＋
- **English name:** S SELECT Liposomal Heme Iron + (30 capsules)
- **Brand key:** `sselect`
- **Category:** `supplement`
- **Maker:** S SELECT エスセレクト
- **Size:** 30粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/hemeiron-photo.jpg`
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** heme iron liposomal folic acid vitamin b12 supplement ヘム鉄 リポソーム 血红素铁 血紅素鐵 鉄分 葉酸 叶酸 栄養機能食品 エスセレクト サプリ 貧血

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「S SELECT」の鉄サプリメントで、栄養機能食品（鉄・ビタミンB12・葉酸）です。30粒入り、1日1粒目安で約30日分。管理栄養士監修（パッケージ表示）、日本製です。パッケージ表示では、1粒で鉄10mgです。

**Why:** 公式の栄養機能表示は「鉄は、赤血球を作るのに必要な栄養素です。」「ビタミンB12は、赤血球の形成を助ける栄養素です。」「葉酸は、赤血球の形成を助ける栄養素です。」「葉酸は、胎児の正常な発育に寄与する栄養素です。」です。メーカーによると、ヘム鉄とナノテクノロジー鉄（ピロリン酸鉄）の2種の鉄で1粒あたり鉄10mgとし、ヘム鉄をリポソーム型にすることで、鉄サプリで起こりがちな摂取後の不快感が出ないよう配慮しています。ヘム鉄は牛肉由来です。

**Features:**

- 1粒あたり鉄10mg（2種の鉄の合計／パッケージ表示で確認済み）
- リポソーム型ヘム鉄（牛肉由来）＋ナノテクノロジー鉄（ピロリン酸鉄）
- 葉酸・ビタミンB12配合
- 「日本初」の注記＝メタソーム®の原料が日本初製造（メーカー表示）
- 葉酸とビタミンB12の配合量は公式オンライン情報では公開されていません — パウチ裏面に表示されています（裏面写真は未取得）
- 注意：ネットのレビュー等で見かける「葉酸200μg／B12 2.4μg」は旧製品（リポソーム型ではない従来のS SELECTヘム鉄）の数値です。本品には使わないでください
- パッケージ裏面の注意書きの文言はオンラインでは未確認です

**Best for:** 鉄分不足を感じている方、女性や育ち盛りの方、美容や健康が気になる方、通常の鉄サプリが体に合いにくい方に（メーカーの位置づけ）。

**Limits / cautions:** 1日1粒を守ってください。葉酸を多く摂っても胎児の発育がよくなるものではありません。本品は食品であり、医薬品ではありません。配合量が未確認の成分（葉酸・ビタミンB12）については数値を案内せず、パウチ裏面で確認してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Liposomal heme iron (from beef) — heme-form iron sealed in liposomes, designed to avoid the after-taking discomfort iron can cause
- Nanotechnology iron (ferric pyrophosphate) — a second iron made with a process focused on efficiency in the body; together with the heme iron, it provides this product's iron
- Folic acid — helps form red blood cells and contributes to the normal development of the fetus
- Vitamin B12 — helps form red blood cells

**Simplified Chinese (简体中文):**

- 脂质体血红素铁（源自牛肉）——将血红素形式的铁封入脂质体中，以避免铁服用后可能出现的不适感为设计理念
- 纳米技术铁（焦磷酸铁）——第二种铁，采用注重体内利用效率的工艺制成；与血红素铁一起，提供本品的铁
- 叶酸——有助于红血球的形成，并有助于胎儿的正常发育
- 维生素B12——有助于红血球的形成

**Traditional Chinese (繁體中文):**

- 脂質體血紅素鐵（源自牛肉）——將血紅素形式的鐵封入脂質體中，以避免鐵服用後可能出現的不適感為設計理念
- 奈米技術鐵（焦磷酸鐵）——第二種鐵，採用注重體內利用效率的工藝製成；與血紅素鐵一起，提供本品的鐵
- 葉酸——有助於紅血球的形成，並有助於胎兒的正常發育
- 維生素B12——有助於紅血球的形成

**Japanese (日本語):**

- リポソーム型ヘム鉄（牛肉由来）— ヘムの形の鉄をリポソームに包んだもの。鉄は、赤血球を作るのに必要な栄養素です。摂取後の不快感が出ないよう配慮されています
- ナノテクノロジー鉄（ピロリン酸鉄）— 体内での効率を意識した製法の、もうひとつの鉄。ヘム鉄と合わせて、本品の鉄を担います
- 葉酸 — 葉酸は、赤血球の形成を助ける栄養素です。葉酸は、胎児の正常な発育に寄与する栄養素です
- ビタミンB12 — ビタミンB12は、赤血球の形成を助ける栄養素です

#### Customer text by language

##### English (`en`) — S SELECT Liposomal Heme Iron + (30 capsules)

**Name:** S SELECT Liposomal Heme Iron + (30 capsules)

**What it does:** Two kinds of iron together provide this product's iron in a single daily capsule. The heme iron is made liposomal specifically so you don't get the uncomfortable feeling iron supplements can cause after taking them, and folic acid and vitamin B12 support red blood cell formation alongside the iron.

**Why it is good:** This is a nutrient function food for iron, vitamin B12 and folic acid. The official nutrient-function claims are: “Iron is a nutrient needed to make red blood cells.” “Vitamin B12 is a nutrient that helps form red blood cells.” “Folic acid is a nutrient that helps form red blood cells.” “Folic acid is a nutrient that contributes to the normal development of the fetus.”

**Key features:**

- Two kinds of iron: liposomal heme iron + nanotechnology iron
- Folic acid and vitamin B12 support red blood cell formation
- Liposomal heme iron — designed to avoid iron's after-taking discomfort (maker's description)
- Supervised by a registered dietitian; made in Japan
- Nutrient function food (iron・B12・folic acid) — not a medicine

**Best suited for:** For people who feel they are not getting enough iron; women and growing children/youth; people who care about beauty and health; people who find ordinary iron supplements uncomfortable to take.

**Limitations:** Keep to 1 capsule a day. Taking more folic acid does not make fetal development better. This is a food, not a medicine.

**Say to the customer:** “This is Sugi's liposomal heme iron. One capsule a day. The liposomal form is made so it is less likely to cause the uncomfortable feeling ordinary iron can cause after taking. It is a supplement food, not a medicine.”

**Dose / how to use (`dose`):** Take 1 capsule a day, as a guide. (30 capsules is about 30 days.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 脂质体血红素铁＋（30粒）

**Name:** S SELECT 脂质体血红素铁＋（30粒）

**What it does:** 两种铁合在一起，每天1粒即可摄取本品的铁。血红素铁采用脂质体形式，正是为了避免铁补充剂服用后容易出现的不适感；叶酸和维生素B12与铁一起，帮助红血球的形成。

**Why it is good:** 本品是营养功能食品（铁・维生素B12・叶酸）。官方营养功能声称为：“铁是制造红血球所必需的营养素。”“维生素B12是有助于红血球形成的营养素。”“叶酸是有助于红血球形成的营养素。”“叶酸是有助于胎儿正常发育的营养素。”

**Key features:**

- 两种铁：脂质体血红素铁＋纳米技术铁
- 叶酸和维生素B12帮助红血球形成
- 脂质体血红素铁——以避免铁服用后的不适感为设计理念（厂家说明）
- 注册营养师监修／日本制造
- 营养功能食品（铁・B12・叶酸），不是药品

**Best suited for:** 适合觉得自己铁摄取不足的人、女性和成长期的青少年、在意美容与健康的人、以及觉得普通铁补充剂服用后不舒服的人。

**Limitations:** 请遵守每日1粒。叶酸摄取更多并不会让胎儿发育得更好。本品是食品，不是药品。

**Say to the customer:** “这是Sugi的脂质体血红素铁。每天1粒。脂质体形式的设计，让服用后不容易出现普通铁容易引起的不适感。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 每日1粒，作为参考量。（30粒约30天量。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 脂質體血紅素鐵＋（30粒）

**Name:** S SELECT 脂質體血紅素鐵＋（30粒）

**What it does:** 兩種鐵合在一起，每天1粒即可攝取本品的鐵。血紅素鐵採用脂質體形式，正是為了避免鐵補充劑服用後容易出現的不適感；葉酸和維生素B12與鐵一起，幫助紅血球的形成。

**Why it is good:** 本品是營養功能食品（鐵・維生素B12・葉酸）。官方營養功能聲稱為：「鐵是製造紅血球所必需的營養素。」「維生素B12是有助於紅血球形成的營養素。」「葉酸是有助於紅血球形成的營養素。」「葉酸是有助於胎兒正常發育的營養素。」

**Key features:**

- 兩種鐵：脂質體血紅素鐵＋奈米技術鐵
- 葉酸和維生素B12幫助紅血球形成
- 脂質體血紅素鐵——以避免鐵服用後的不適感為設計理念（廠家說明）
- 登錄營養師監修／日本製造
- 營養功能食品（鐵・B12・葉酸），不是藥品

**Best suited for:** 適合覺得自己鐵攝取不足的人、女性和成長期的青少年、在意美容與健康的人、以及覺得普通鐵補充劑服用後不舒服的人。

**Limitations:** 請遵守每日1粒。葉酸攝取更多並不會讓胎兒發育得更好。本品是食品，不是藥品。

**Say to the customer:** “這是Sugi的脂質體血紅素鐵。每天1粒。脂質體形式的設計，讓服用後不容易出現普通鐵容易引起的不適感。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 每日1粒，作為參考量。（30粒約30天量。）

##### Japanese (日本語) (`ja`) — エスセレクト リポソーム型ヘム鉄＋（30粒）

**Name:** エスセレクト リポソーム型ヘム鉄＋（30粒）

**What it does:** 2種の鉄を合わせて、1日1粒で本品の鉄を摂ることができます。ヘム鉄をリポソーム型にすることで、鉄サプリで起こりがちな摂取後の不快感が出ないよう配慮しています。葉酸とビタミンB12が、鉄と一緒に赤血球の形成を支えます。

**Why it is good:** 栄養機能食品（鉄・ビタミンB12・葉酸）です。公式の栄養機能表示は「鉄は、赤血球を作るのに必要な栄養素です。」「ビタミンB12は、赤血球の形成を助ける栄養素です。」「葉酸は、赤血球の形成を助ける栄養素です。」「葉酸は、胎児の正常な発育に寄与する栄養素です。」です。

**Key features:**

- 2種の鉄：リポソーム型ヘム鉄＋ナノテクノロジー鉄
- 葉酸・ビタミンB12が赤血球の形成を支えます
- リポソーム型ヘム鉄 — 摂取後の不快感が出ないよう配慮（メーカー説明）
- 管理栄養士監修／日本製
- 栄養機能食品（鉄・B12・葉酸）／医薬品ではありません

**Best suited for:** 鉄分不足を感じている方、女性や育ち盛りの方、美容や健康が気になる方、通常の鉄サプリが体に合いにくい方に。

**Limitations:** 1日1粒を守ってください。葉酸を多く摂取しても、胎児の発育がよくなるものではありません。本品は食品であり、医薬品ではありません。

**Say to the customer:** 「こちらはスギのリポソーム型ヘム鉄です。1日1粒です。リポソーム型にすることで、摂取後の不快感が出にくいよう配慮されています。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日1粒が目安です。（30粒で約30日分です。）

### 5.29 エスセレクト 防風通聖散Z（防風通聖散エキスZ錠クラシエ） — `bofu-z`

- **Japanese name:** エスセレクト 防風通聖散Z（防風通聖散エキスZ錠クラシエ）
- **English name:** S SELECT Bofutsushosan Z (Kracie) — 450 tablets
- **Brand key:** `sselect`
- **Category:** `medicine`
- **Maker:** Kracie クラシエ
- **Size:** 450錠（30日分）
- **OTC classification:** 第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/bofu-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `stomach`
- **Search keywords (`kw`):** bofutsushosan kampo obesity constipation 防風通聖散 汉方 漢方 肥満症 便秘 むくみ kracie クラシエ エスセレクト medicine 薬

#### Staff-only detail (Japanese)

**What it is:** クラシエが製造し、スギ薬局のS SELECTブランドで販売される漢方薬で、第2類医薬品です。450錠のフィルムコート錠で30日分。公式の効能・効果は、体力充実して、腹部に皮下脂肪が多く、便秘がちなものの次の諸症：高血圧や肥満に伴う動悸・肩こり・のぼせ・むくみ・便秘、蓄膿症（副鼻腔炎）、皮膚炎・湿疹、ふきでもの（にきび）、肥満症です。

**Why:** 1日量15錠中に防風通聖散エキス6,000mgを配合。18種の生薬からなり、マオウ1.2g、ダイオウ1.5g、ボウショウ1.5g、カンゾウ2.0g、セッコウ2.0g、カッセキ3.0gなどを含みます。フィルムコート錠で飲みやすくなっています。

**Features:**

- 用法・用量：成人（15歳以上）1回5錠・1日3回、食前または食間に水または白湯で服用
- 15歳未満は服用しないこと
- 1日量15錠中：防風通聖散エキス6,000mg（18種の生薬から）
- 1日量中の主な生薬：マオウ1.2g、ダイオウ1.5g、カンゾウ2.0g、セッコウ2.0g、カッセキ3.0g
- 450錠（フィルムコート錠）＝30日分

**Best for:** 体力が充実し、おなかの皮下脂肪が多く便秘がちな方で、公式の効能・効果に当てはまる方に。適するかどうかは薬剤師・登録販売者にご確認ください。

**Limits / cautions:** 公式の注意事項：服用中は他の瀉下薬（下剤）を服用しないでください。授乳中の方は服用しないか、服用中は授乳を避けてください。治療中の方、妊娠中または妊娠の可能性のある方、体力の衰えている方、胃腸が弱く下痢しやすい方、発汗傾向の著しい方、高齢者、薬でアレルギーを起こしたことがある方、むくみや排尿困難のある方、高血圧・心臓病・腎臓病・甲状腺機能障害の診断を受けた方は、服用前に相談してください。発疹、吐き気・嘔吐、激しい腹痛を伴う下痢、めまい、動悸などが現れたら服用を中止して相談してください。まれな重い副作用（間質性肺炎、偽アルドステロン症・ミオパチー、肝機能障害、長期連用による腸間膜静脈硬化症）が添付文書に記載されています。約1ヶ月（便秘は約1週間）服用しても改善しない場合は、服用を中止して相談してください。長期連用する場合は事前に相談してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Bofutsushosan extract 6,000mg (in the daily 15 tablets) — the full Kampo formula made from 18 crude drugs, for abdominal fat and constipation in people with good physical strength
- Ephedra (maou) 1.2g — supports the body's metabolism and helps with swelling from excess water
- Rhubarb (daio) 1.5g — a laxative herb that promotes bowel movements and relieves constipation
- Bosho (sodium sulfate) 1.5g — softens the stool, supporting bowel movements
- Liquorice (kanzo) 2.0g — harmonises the whole formula and supports the stomach
- Gypsum (sekko) 2.0g — clears heat in the body, easing hot flushes
- Kasseki (talc) 3.0g — promotes urination, helping to reduce swelling

**Simplified Chinese (简体中文):**

- 防风通圣散提取物6,000mg（每日15片中）——由18种生药组成的汉方处方本身，作用于体力充实者的腹部脂肪和便秘
- 麻黄1.2g——帮助身体代谢，并帮助因多余水分引起的浮肿
- 大黄1.5g——促进排便、缓解便秘的泻下生药
- 芒硝1.5g——软化粪便，帮助排便
- 甘草2.0g——调和整个处方，并帮助胃部
- 石膏2.0g——清退体内的热，缓解潮热
- 滑石3.0g——促进排尿，帮助减轻浮肿

**Traditional Chinese (繁體中文):**

- 防風通聖散萃取物6,000mg（每日15片中）——由18種生藥組成的漢方處方本身，作用於體力充實者的腹部脂肪和便秘
- 麻黃1.2g——幫助身體代謝，並幫助因多餘水分引起的浮腫
- 大黃1.5g——促進排便、緩解便秘的瀉下生藥
- 芒硝1.5g——軟化糞便，幫助排便
- 甘草2.0g——調和整個處方，並幫助胃部
- 石膏2.0g——清退體內的熱，緩解潮熱
- 滑石3.0g——促進排尿，幫助減輕浮腫

**Japanese (日本語):**

- 防風通聖散エキス6,000mg（1日量15錠中） — 18種の生薬からなる漢方処方そのもので、体力のある方のおなかの脂肪と便秘に働きます
- マオウ1.2g — 体の代謝を支え、余分な水分によるむくみを助けます
- ダイオウ1.5g — 便通を促し、便秘をやわらげる瀉下の生薬です
- ボウショウ1.5g — 便をやわらかくし、便通を支えます
- カンゾウ2.0g — 処方全体の調和をとり、胃を支えます
- セッコウ2.0g — 体の熱を冷まし、のぼせをやわらげます
- カッセキ3.0g — 尿の出を促し、むくみを助けます

#### Customer text by language

##### English (`en`) — S SELECT Bofutsushosan Z (Kracie) — 450 tablets

**Name:** S SELECT Bofutsushosan Z (Kracie) — 450 tablets

**What it does:** A Kampo medicine for people with good physical strength whose concerns are abdominal fat and a tendency to constipation — also used for palpitations, stiff shoulders, hot flushes and swelling that accompany high blood pressure or obesity, for sinusitis, eczema and dermatitis, boils and acne, and obesity.

**Why it is good:** It contains Bofutsushosan extract 6,000mg per daily 15 tablets, made from 18 crude drugs — including ephedra (maou) 1.2g, rhubarb (daio) 1.5g, bosho 1.5g, liquorice (kanzo) 2.0g, gypsum (sekko) 2.0g and kasseki 3.0g. The film coating makes the tablets easier to swallow.

**Key features:**

- Dosage: adults 15 and over — 5 tablets, 3 times a day, before meals or between meals, with water or warm water
- Under 15 — do NOT use
- Bofutsushosan extract 6,000mg per daily 15 tablets (from 18 crude drugs)
- Per daily amount: ephedra 1.2g, rhubarb 1.5g, liquorice 2.0g, gypsum 2.0g, kasseki 3.0g
- 450 film-coated tablets = 30 days

**Best suited for:** Adults with good physical strength, abdominal fat and a tendency to constipation who match the official indications — suitability should be confirmed with the pharmacist or registered seller.

**Limitations:** From the official label: do NOT take other laxatives while using this. If breastfeeding, do not take it, or avoid breastfeeding while taking it. Consult first if you are under treatment, pregnant or possibly pregnant, physically weak, have a weak stomach prone to diarrhoea, sweat heavily, are elderly, have a drug-allergy history, have swelling or difficulty urinating, or have been diagnosed with hypertension, heart disease, kidney disease or a thyroid disorder. Stop and consult if rash, nausea/vomiting, diarrhoea with severe abdominal pain, dizziness or palpitations occur; rare serious effects — interstitial pneumonia, pseudoaldosteronism/myopathy, liver dysfunction, and mesenteric vein sclerosis with long-term use — are listed on the label. If there is no improvement after about 1 month (1 week for constipation), stop and consult. Consult before using it for a long period.

**Say to the customer:** “This is a Japanese Kampo medicine for abdominal fat and constipation, for people with good physical strength. Five tablets, three times a day. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Adults (15 and over): 5 tablets, 3 times a day, before meals or between meals, with water or warm water. Under 15: do not use. (450 tablets = 30 days.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 防风通圣散Z（Kracie・450片）

**Name:** S SELECT 防风通圣散Z（Kracie・450片）

**What it does:** 适合体力充实、腹部皮下脂肪多、容易便秘人群的汉方药——也用于高血压或肥胖伴随的心悸、肩酸、潮热和浮肿，以及鼻窦炎、湿疹和皮炎、疖子和痘痘、肥胖症。

**Why it is good:** 每日15片含防风通圣散提取物6,000mg，由18种生药制成，包括麻黄1.2g、大黄1.5g、芒硝1.5g、甘草2.0g、石膏2.0g、滑石3.0g。薄膜衣片更易服用。

**Key features:**

- 用法用量：15岁以上成人 每次5片、每日3次，饭前或饭间用水或温水送服
- 15岁以下请勿服用
- 每日15片含防风通圣散提取物6,000mg（源自18种生药）
- 每日量中：麻黄1.2g、大黄1.5g、甘草2.0g、石膏2.0g、滑石3.0g
- 450片薄膜衣片＝30天量

**Best suited for:** 体力充实、腹部脂肪多、容易便秘且符合官方适应症的成人——是否适合请先向药剂师或登录贩卖者确认。

**Limitations:** 据官方说明书：服用期间请勿同时服用其他泻药。哺乳期人群请勿服用，或服用期间避免哺乳。正在接受治疗、怀孕或可能怀孕、体质虚弱、肠胃虚弱容易腹泻、容易大量出汗、老年人、有药物过敏史、有浮肿或排尿困难、或被诊断为高血压、心脏病、肾病、甲状腺疾病的人，请先咨询。如出现皮疹、恶心呕吐、伴有剧烈腹痛的腹泻、头晕或心悸，请停用并咨询；说明书还列出了罕见的严重不良反应（间质性肺炎、假性醛固酮增多症/肌病、肝功能障碍、长期服用导致的肠系膜静脉硬化症）。服用约1个月（便秘约1周）仍无改善时，请停用并咨询。如需长期服用，请事先咨询。

**Say to the customer:** “这是日本的汉方药，适合体力好、腹部脂肪多、容易便秘的人。每次5片，每天3次。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 成人（15岁以上）：每次5片、每日3次，饭前或饭间用水或温水送服。15岁以下请勿服用。（450片＝30天量。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 防風通聖散Z（Kracie・450片）

**Name:** S SELECT 防風通聖散Z（Kracie・450片）

**What it does:** 適合體力充實、腹部皮下脂肪多、容易便秘人群的漢方藥——也用於高血壓或肥胖伴隨的心悸、肩酸、潮熱和浮腫，以及鼻竇炎、濕疹和皮炎、癤子和痘痘、肥胖症。

**Why it is good:** 每日15片含防風通聖散萃取物6,000mg，由18種生藥製成，包括麻黃1.2g、大黃1.5g、芒硝1.5g、甘草2.0g、石膏2.0g、滑石3.0g。薄膜衣片更易服用。

**Key features:**

- 用法用量：15歲以上成人 每次5片、每日3次，飯前或飯間用水或溫水送服
- 15歲以下請勿服用
- 每日15片含防風通聖散萃取物6,000mg（源自18種生藥）
- 每日量中：麻黃1.2g、大黃1.5g、甘草2.0g、石膏2.0g、滑石3.0g
- 450片薄膜衣片＝30天量

**Best suited for:** 體力充實、腹部脂肪多、容易便秘且符合官方適應症的成人——是否適合請先向藥劑師或登錄販賣者確認。

**Limitations:** 據官方說明書：服用期間請勿同時服用其他瀉藥。哺乳期人群請勿服用，或服用期間避免哺乳。正在接受治療、懷孕或可能懷孕、體質虛弱、腸胃虛弱容易腹瀉、容易大量出汗、老年人、有藥物過敏史、有浮腫或排尿困難、或被診斷為高血壓、心臟病、腎病、甲狀腺疾病的人，請先諮詢。如出現皮疹、噁心嘔吐、伴有劇烈腹痛的腹瀉、頭暈或心悸，請停用並諮詢；說明書還列出了罕見的嚴重不良反應（間質性肺炎、假性醛固酮增多症/肌病、肝功能障礙、長期服用導致的腸系膜靜脈硬化症）。服用約1個月（便秘約1週）仍無改善時，請停用並諮詢。如需長期服用，請事先諮詢。

**Say to the customer:** “這是日本的漢方藥，適合體力好、腹部脂肪多、容易便秘的人。每次5片，每天3次。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 成人（15歲以上）：每次5片、每日3次，飯前或飯間用水或溫水送服。15歲以下請勿服用。（450片＝30天量。）

##### Japanese (日本語) (`ja`) — エスセレクト 防風通聖散Z（450錠）

**Name:** エスセレクト 防風通聖散Z（450錠）

**What it does:** 体力が充実し、おなかの皮下脂肪が多く便秘がちな方のための漢方薬です。高血圧や肥満に伴う動悸・肩こり・のぼせ・むくみ・便秘のほか、蓄膿症（副鼻腔炎）、皮膚炎・湿疹、ふきでもの（にきび）、肥満症にも使われます。

**Why it is good:** 1日量15錠中に防風通聖散エキス6,000mgを配合。18種の生薬からなり、マオウ1.2g、ダイオウ1.5g、ボウショウ1.5g、カンゾウ2.0g、セッコウ2.0g、カッセキ3.0gなどを含みます。フィルムコート錠で飲みやすくなっています。

**Key features:**

- 用法・用量：成人（15歳以上）1回5錠・1日3回、食前または食間に水または白湯で服用
- 15歳未満は服用しないこと
- 1日量15錠中：防風通聖散エキス6,000mg（18種の生薬から）
- 1日量中の主な生薬：マオウ1.2g、ダイオウ1.5g、カンゾウ2.0g、セッコウ2.0g、カッセキ3.0g
- 450錠（フィルムコート錠）＝30日分

**Best suited for:** 体力が充実し、おなかの皮下脂肪が多く便秘がちな方で、公式の効能・効果に当てはまる方に。適するかどうかは薬剤師・登録販売者にご確認ください。

**Limitations:** 公式の注意事項：服用中は他の瀉下薬（下剤）を服用しないでください。授乳中の方は服用しないか、服用中は授乳を避けてください。治療中の方、妊娠中または妊娠の可能性のある方、体力の衰えている方、胃腸が弱く下痢しやすい方、発汗傾向の著しい方、高齢者、薬でアレルギーを起こしたことがある方、むくみや排尿困難のある方、高血圧・心臓病・腎臓病・甲状腺機能障害の診断を受けた方は、服用前に相談してください。発疹、吐き気・嘔吐、激しい腹痛を伴う下痢、めまい、動悸などが現れたら服用を中止して相談してください。まれな重い副作用（間質性肺炎、偽アルドステロン症・ミオパチー、肝機能障害、長期連用による腸間膜静脈硬化症）が添付文書に記載されています。約1ヶ月（便秘は約1週間）服用しても改善しない場合は、服用を中止して相談してください。長期連用する場合は事前に相談してください。

**Say to the customer:** 「こちらは防風通聖散の漢方薬です。体力があり、おなかの脂肪と便秘が気になる方向けです。1回5錠を1日3回飲みます。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 成人（15歳以上）：1回5錠・1日3回、食前または食間に、水または白湯で服用してください。15歳未満は服用しないでください。（450錠＝30日分。）

### 5.30 バファリンプレミアムDX クイック＋ — `bufferin-dx`

- **Japanese name:** バファリンプレミアムDX クイック＋
- **English name:** Bufferin Premium DX Quick+ (20 tablets)
- **Brand key:** `lion`
- **Category:** `medicine`
- **Maker:** LION ライオン
- **Size:** 20錠
- **OTC classification:** 指定第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/bufferin-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `pain`
- **Search keywords (`kw`):** bufferin painkiller headache ibuprofen acetaminophen fever eve イブ EVE バファリン 頭痛 头痛 頭痛 生理痛 解熱鎮痛 lion ライオン medicine 薬

#### Staff-only detail (Japanese)

**What it is:** ライオンの速効タイプの解熱鎮痛薬で、指定第2類医薬品です。20錠入り。公式の効能・効果は、頭痛・肩こり痛・月経痛（生理痛）・腰痛・関節痛・神経痛・筋肉痛・咽喉痛・歯痛・抜歯後の疼痛・打撲痛・ねんざ痛・骨折痛・外傷痛・耳痛の鎮痛と、悪寒・発熱時の解熱です。

**Why:** 1回量（2錠）にイブプロフェン160mgとアセトアミノフェン160mgの2つの鎮痛成分、無水カフェイン50mgを配合し、胃粘膜を守る乾燥水酸化アルミニウムゲル70mgも入っています。メーカーによると、クイックアタック錠で速く溶け、錠剤は小さくコーティングされ、眠くなる成分は入っていません。

**Features:**

- 1回量（2錠）：イブプロフェン160mg＋アセトアミノフェン160mg＋無水カフェイン50mg
- 乾燥水酸化アルミニウムゲル70mg配合（胃粘膜を保護）
- 用法・用量：成人（15歳以上）1回2錠・1日2回まで（症状が再発した場合は3回目の服用も可）
- 服用間隔は4時間以上あけること／空腹時の服用は避けること／15歳未満は服用しないこと
- クイックアタック錠（速く溶ける）・小さなコーティング錠／眠くなる成分は含まれていません

**Best for:** 頭痛など、表示のある痛みを速く抑えたい成人（15歳以上）の方に。適するかどうかは薬剤師・登録販売者にご確認ください。

**Limits / cautions:** 公式の注意事項：本剤の成分でアレルギーを起こしたことがある方、解熱鎮痛薬やかぜ薬でぜんそくを起こしたことがある方、胃・十二指腸潰瘍、血液・肝臓・腎臓・心臓の病気、高血圧で治療中の方、ジドブジンを服用中の方、出産予定日12週以内の妊婦は服用できません。他の解熱鎮痛薬・かぜ薬・鎮静薬と併用しないでください。服用前後の飲酒は避け、長期の連用もしないでください。妊娠中・授乳中の方、高齢者、治療中の方、ぜんそく、全身性エリテマトーデス、潰瘍性大腸炎、クローン病の方は服用前に相談してください。添付文書に記載された重い症状が出たら直ちに受診し、3〜4回服用しても改善しない場合は服用を中止して相談してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Ibuprofen 160mg (per dose of 2 tablets) — brings down pain and fever
- Acetaminophen 160mg — a second pain-and-fever reliever that works in a different way from ibuprofen
- Anhydrous caffeine 50mg — helps the pain relievers work
- Dried aluminium hydroxide gel 70mg — protects the stomach lining

**Simplified Chinese (简体中文):**

- 布洛芬160mg（每次2片中）——缓解疼痛和发热
- 对乙酰氨基酚160mg——第二种止痛退热成分，作用方式与布洛芬不同
- 无水咖啡因50mg——帮助止痛成分发挥作用
- 干燥氢氧化铝凝胶70mg——保护胃黏膜

**Traditional Chinese (繁體中文):**

- 布洛芬160mg（每次2片中）——緩解疼痛和發熱
- 對乙酰氨基酚160mg——第二種止痛退熱成分，作用方式與布洛芬不同
- 無水咖啡因50mg——幫助止痛成分發揮作用
- 乾燥氫氧化鋁凝膠70mg——保護胃黏膜

**Japanese (日本語):**

- イブプロフェン160mg（1回量2錠中） — 痛みと熱を下げます
- アセトアミノフェン160mg — イブプロフェンとは違う働き方をする、2つ目の鎮痛・解熱成分です
- 無水カフェイン50mg — 鎮痛成分の働きを助けます
- 乾燥水酸化アルミニウムゲル70mg — 胃の粘膜を保護します

#### Customer text by language

##### English (`en`) — Bufferin Premium DX Quick+ (20 tablets)

**Name:** Bufferin Premium DX Quick+ (20 tablets)

**What it does:** Fast relief for pain and fever: headache, stiff-shoulder pain, menstrual pain, back pain, joint pain, neuralgia, muscle pain, sore throat, toothache and other pains on the label — in small, fast-dissolving coated tablets with a stomach-protecting ingredient, and no ingredient that makes you sleepy.

**Why it is good:** Each dose (2 tablets) combines ibuprofen 160mg and acetaminophen 160mg with anhydrous caffeine 50mg, plus dried aluminium hydroxide gel 70mg to protect the stomach lining. Maker features: the Quick Attack tablet dissolves fast, the coated tablets are small, and no drowsiness-causing ingredients are included.

**Key features:**

- Per dose (2 tablets): ibuprofen 160mg + acetaminophen 160mg + anhydrous caffeine 50mg
- Dried aluminium hydroxide gel 70mg — protects the stomach lining
- Dosage: adults 15 and over — 2 tablets per dose, up to 2 doses a day (a 3rd dose is allowed if symptoms return)
- Leave 4 or more hours between doses; avoid taking on an empty stomach; under 15 — do NOT use
- Quick Attack fast-dissolving, small coated tablets; no drowsiness-causing ingredients

**Best suited for:** Adults seeking fast relief for headache or other pains listed on the label — please confirm suitability with the pharmacist or registered seller.

**Limitations:** From the official label: do NOT use if you are allergic to the ingredients; if you have had asthma from painkillers or cold medicine; if you are under treatment for a stomach/duodenal ulcer, or blood, liver, kidney or heart disease, or hypertension, or take zidovudine; or if you are within 12 weeks of your due date. Do not combine with other painkillers, cold medicines or sedatives; do not drink alcohol around doses; do not use continuously for a long period. Consult first if you are pregnant or breastfeeding, elderly, under treatment, or have asthma, lupus, ulcerative colitis or Crohn's disease. Stop and seek care if serious reactions listed on the label occur; if symptoms do not improve after 3–4 doses, stop and consult.

**Say to the customer:** “This is Bufferin Premium DX, a strong, fast Japanese painkiller for headache and other pain. Two tablets at a time — not on an empty stomach. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Adults (15 and over): 2 tablets per dose, up to 2 doses a day (a 3rd dose is allowed if symptoms return). Leave at least 4 hours between doses, and avoid taking it on an empty stomach. Under 15: do not use.

##### Simplified Chinese (简体中文) (`sc`) — Bufferin Premium DX Quick+（20片）

**Name:** Bufferin Premium DX Quick+（20片）

**What it does:** 快速缓解疼痛和发热：头痛、肩酸痛、痛经、腰痛、关节痛、神经痛、肌肉痛、喉咙痛、牙痛等说明书所列疼痛——小粒速溶包衣片，含保护胃黏膜的成分，不含致嗜睡成分。

**Why it is good:** 每次用量（2片）含布洛芬160mg、对乙酰氨基酚160mg、无水咖啡因50mg，并配合干燥氢氧化铝凝胶70mg保护胃黏膜。厂家特点：Quick Attack速溶片剂、片剂小且有包衣、不含引起嗜睡的成分。

**Key features:**

- 每次2片：布洛芬160mg＋对乙酰氨基酚160mg＋无水咖啡因50mg
- 干燥氢氧化铝凝胶70mg，保护胃黏膜
- 用法用量：15岁以上成人 每次2片、每日最多2次（症状反复时可追加第3次）
- 服药间隔4小时以上；避免空腹服用；15岁以下请勿服用
- 速溶、小粒包衣片；不含致嗜睡成分

**Best suited for:** 想快速缓解头痛或说明书所列疼痛的成人——是否适合请先向药剂师或登录贩卖者确认。

**Limitations:** 据官方说明书：对本品成分过敏者禁用；曾因止痛药或感冒药引发哮喘者禁用；正在治疗胃・十二指肠溃疡、血液病、肝病、肾病、心脏病或高血压者，以及服用齐多夫定者禁用；预产期12周以内者禁用。请勿与其他止痛药、感冒药、镇静剂同服；服药前后不要饮酒；不要长期连续服用。怀孕或哺乳期、老年人、正在接受治疗者，以及患有哮喘、红斑狼疮、溃疡性结肠炎、克罗恩病的人请先咨询。如出现说明书所列的严重反应请停用并就医；服用3–4次后症状仍无改善时，请停用并咨询。

**Say to the customer:** “这是Bufferin Premium DX，日本强效速效止痛药，适合头痛等疼痛。每次2片，不要空腹吃。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 成人（15岁以上）：每次2片、每日最多2次（症状反复时可追加第3次）。服药间隔至少4小时，避免空腹服用。15岁以下请勿服用。

##### Traditional Chinese (繁體中文) (`tc`) — Bufferin Premium DX Quick+（20片）

**Name:** Bufferin Premium DX Quick+（20片）

**What it does:** 快速緩解疼痛和發熱：頭痛、肩酸痛、經痛、腰痛、關節痛、神經痛、肌肉痛、喉嚨痛、牙痛等說明書所列疼痛——小粒速溶包衣片，含保護胃黏膜的成分，不含致嗜睡成分。

**Why it is good:** 每次用量（2片）含布洛芬160mg、對乙酰氨基酚160mg、無水咖啡因50mg，並配合乾燥氫氧化鋁凝膠70mg保護胃黏膜。廠家特點：Quick Attack速溶片劑、片劑小且有包衣、不含引起嗜睡的成分。

**Key features:**

- 每次2片：布洛芬160mg＋對乙酰氨基酚160mg＋無水咖啡因50mg
- 乾燥氫氧化鋁凝膠70mg，保護胃黏膜
- 用法用量：15歲以上成人 每次2片、每日最多2次（症狀反覆時可追加第3次）
- 服藥間隔4小時以上；避免空腹服用；15歲以下請勿服用
- 速溶、小粒包衣片；不含致嗜睡成分

**Best suited for:** 想快速緩解頭痛或說明書所列疼痛的成人——是否適合請先向藥劑師或登錄販賣者確認。

**Limitations:** 據官方說明書：對本品成分過敏者禁用；曾因止痛藥或感冒藥引發哮喘者禁用；正在治療胃・十二指腸潰瘍、血液病、肝病、腎病、心臟病或高血壓者，以及服用齊多夫定者禁用；預產期12週以內者禁用。請勿與其他止痛藥、感冒藥、鎮靜劑同服；服藥前後不要飲酒；不要長期連續服用。懷孕或哺乳期、老年人、正在接受治療者，以及患有哮喘、紅斑狼瘡、潰瘍性結腸炎、克羅恩病的人請先諮詢。如出現說明書所列的嚴重反應請停用並就醫；服用3–4次後症狀仍無改善時，請停用並諮詢。

**Say to the customer:** “這是Bufferin Premium DX，日本強效速效止痛藥，適合頭痛等疼痛。每次2片，不要空腹吃。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 成人（15歲以上）：每次2片、每日最多2次（症狀反覆時可追加第3次）。服藥間隔至少4小時，避免空腹服用。15歲以下請勿服用。

##### Japanese (日本語) (`ja`) — バファリンプレミアムDX クイック＋（20錠）

**Name:** バファリンプレミアムDX クイック＋（20錠）

**What it does:** 痛みと熱に速く効きます。頭痛・肩こり痛・生理痛・腰痛・関節痛・神経痛・筋肉痛・のどの痛み・歯痛など、表示のある痛みに。小さく速く溶けるコーティング錠で、胃を守る成分入り、眠くなる成分は入っていません。

**Why it is good:** 1回量（2錠）にイブプロフェン160mgとアセトアミノフェン160mgの2つの鎮痛成分、無水カフェイン50mgを配合し、胃粘膜を守る乾燥水酸化アルミニウムゲル70mgも入っています。メーカーによると、クイックアタック錠で速く溶け、錠剤は小さくコーティングされ、眠くなる成分は入っていません。

**Key features:**

- 1回量（2錠）：イブプロフェン160mg＋アセトアミノフェン160mg＋無水カフェイン50mg
- 乾燥水酸化アルミニウムゲル70mg配合（胃粘膜を保護）
- 用法・用量：成人（15歳以上）1回2錠・1日2回まで（症状が再発した場合は3回目の服用も可）
- 服用間隔は4時間以上あけること／空腹時の服用は避けること／15歳未満は服用しないこと
- クイックアタック錠（速く溶ける）・小さなコーティング錠／眠くなる成分は含まれていません

**Best suited for:** 頭痛など、表示のある痛みを速く抑えたい成人（15歳以上）の方に。適するかどうかは薬剤師・登録販売者にご確認ください。

**Limitations:** 公式の注意事項：本剤の成分でアレルギーを起こしたことがある方、解熱鎮痛薬やかぜ薬でぜんそくを起こしたことがある方、胃・十二指腸潰瘍、血液・肝臓・腎臓・心臓の病気、高血圧で治療中の方、ジドブジンを服用中の方、出産予定日12週以内の妊婦は服用できません。他の解熱鎮痛薬・かぜ薬・鎮静薬と併用しないでください。服用前後の飲酒は避け、長期の連用もしないでください。妊娠中・授乳中の方、高齢者、治療中の方、ぜんそく、全身性エリテマトーデス、潰瘍性大腸炎、クローン病の方は服用前に相談してください。添付文書に記載された重い症状が出たら直ちに受診し、3〜4回服用しても改善しない場合は服用を中止して相談してください。

**Say to the customer:** 「こちらはバファリンプレミアムDXです。頭痛などに速く効く解熱鎮痛薬です。1回2錠で、空腹時は避けてください。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 成人（15歳以上）：1回2錠・1日2回まで（症状が再発した場合は3回目の服用も可）。服用間隔は4時間以上あけ、空腹時の服用は避けてください。15歳未満は服用しないでください。

### 5.31 エスセレクト 高濃度ルテイン100 プレミアムEX — `ss-lutein`

- **Japanese name:** エスセレクト 高濃度ルテイン100 プレミアムEX
- **English name:** S SELECT High-Concentration Lutein 100 Premium EX (60 capsules)
- **Brand key:** `sselect`
- **Category:** `supplement`
- **Maker:** S SELECT エスセレクト
- **Size:** 60粒（30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/ss-lutein-photo.jpg`
- **Tags:** `effect`, `quality`
- **Concerns:** `eyeCare`
- **Search keywords (`kw`):** lutein zeaxanthin eye blue light supplement ルテイン ゼアキサンチン 叶黄素 葉黃素 玉米黄质 玉米黃質 眼睛 機能性表示食品 h1404 エスセレクト サプリ

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「S SELECT」のルテインサプリメントで、機能性表示食品（届出番号H1404）です。60粒入り、1日2粒目安で30日分。水または白湯でお摂りください。

**Why:** 届出表示は「本品にはルテイン・ゼアキサンチンが含まれています。ルテイン・ゼアキサンチンには、眼の黄斑色素密度を増加させること、ブルーライト光などの光ストレスから眼を保護すること、コントラスト感度（ぼやけ・かすみの軽減によりくっきり見る力）を改善する機能があることが報告されています。」です。

**Features:**

- 1日2粒あたり：ルテイン100mg、ゼアキサンチン5mg（機能性関与成分）
- 機能性表示食品（届出番号H1404）
- 1日2粒を水または白湯で
- 60粒＝30日分

**Best for:** 画面を見る時間が多い方の目のケアに、届出済みの機能性表示がある商品を選びたい方に。

**Limits / cautions:** 多く摂っても疾病が治癒したり、より健康が増進するものではありません。1日の目安量を守ってください。疾病のある方、未成年者、妊産婦・授乳婦を対象とした商品ではありません。医薬品を服用中・通院中の方は医師・薬剤師に相談してください。消費者庁へ届出されたものですが、特定保健用食品と異なり、個別の審査・許可を受けたものではありません。

#### Also in this product (`SUPPORTS`)

**English:**

- Lutein — increases the macular pigment density of the eye, protecting the eyes from light stress such as blue light and improving contrast sensitivity (the filed function claim)
- Zeaxanthin — works together with lutein in the macula of the eye, protecting the eyes from light stress such as blue light and supporting clear, high-contrast vision

**Simplified Chinese (简体中文):**

- 叶黄素——增加眼睛黄斑色素密度，保护眼睛免受蓝光等光线压力，并改善对比敏感度（已申报的功能标示）
- 玉米黄质——与叶黄素一起在眼睛的黄斑部位发挥作用，保护眼睛免受蓝光等光线压力，帮助视物清晰、对比分明

**Traditional Chinese (繁體中文):**

- 葉黃素——增加眼睛黃斑色素密度，保護眼睛免受藍光等光線壓力，並改善對比敏感度（已申報的功能標示）
- 玉米黃質——與葉黃素一起在眼睛的黃斑部位發揮作用，保護眼睛免受藍光等光線壓力，幫助視物清晰、對比分明

**Japanese (日本語):**

- ルテイン — 眼の黄斑色素密度を増加させ、ブルーライト光などの光ストレスから眼を保護し、コントラスト感度を改善します（届出された機能性表示）
- ゼアキサンチン — ルテインとともに眼の黄斑で働き、ブルーライトなどの光ストレスから眼を保護し、くっきり見る力を支えます

#### Customer text by language

##### English (`en`) — S SELECT High-Concentration Lutein 100 Premium EX (60 capsules)

**Name:** S SELECT High-Concentration Lutein 100 Premium EX (60 capsules)

**What it does:** Eye care for screen-heavy days, in a food with an officially filed function claim (filing no. H1404): “This product contains lutein and zeaxanthin. Lutein and zeaxanthin have been reported to increase the macular pigment density of the eye, protect the eyes from light stress such as blue light, and improve contrast sensitivity (the ability to see clearly by reducing blur and haze).”

**Why it is good:** The filed claim states: “This product contains lutein and zeaxanthin. Lutein and zeaxanthin have been reported to increase the macular pigment density of the eye, protect the eyes from light stress such as blue light, and improve contrast sensitivity (the ability to see clearly by reducing blur and haze).”

**Key features:**

- Per daily 2 capsules: lutein 100mg, zeaxanthin 5mg (functional ingredients)
- Food with Function Claims — filing no. H1404
- Take 2 capsules a day with water or warm water
- 60 capsules = 30 days

**Best suited for:** Customers who want eye care for screen-heavy days and prefer a product with an officially filed function claim.

**Limitations:** Keep to the daily amount — taking more does not cure disease or improve health further. Not intended for people with diseases, minors, or pregnant or breastfeeding women. If you take medicine or are under treatment, consult a doctor or pharmacist.

**Say to the customer:** “This is Sugi's lutein supplement. Two capsules give 100 milligrams of lutein, with an officially filed claim about protecting eyes from light stress such as blue light. It is a food, not a medicine.”

**Dose / how to use (`dose`):** Take 2 capsules a day, with water or warm water. (60 capsules = 30 days.)

##### Simplified Chinese (简体中文) (`sc`) — S SELECT 高浓度叶黄素100 Premium EX（60粒）

**Name:** S SELECT 高浓度叶黄素100 Premium EX（60粒）

**What it does:** 为长时间用眼的日子做眼部护理，这是已向官方申报功能标示的食品（申报编号H1404）：“本品含有叶黄素和玉米黄质。据报道，叶黄素和玉米黄质具有增加眼睛黄斑色素密度、保护眼睛免受蓝光等光线压力、并改善对比敏感度（通过减轻模糊和朦胧感，使视物更清晰）的作用。”

**Why it is good:** 其申报标示为：“本品含有叶黄素和玉米黄质。据报道，叶黄素和玉米黄质具有增加眼睛黄斑色素密度、保护眼睛免受蓝光等光线压力、并改善对比敏感度（通过减轻模糊和朦胧感，使视物更清晰）的作用。”

**Key features:**

- 每日2粒：叶黄素100mg、玉米黄质5mg（功能性成分）
- 功能性标示食品——申报编号H1404
- 每日2粒，用水或温水送服
- 60粒＝30天量

**Best suited for:** 想为长时间用眼的日子做眼部护理、且偏好有官方申报功能标示产品的顾客。

**Limitations:** 请遵守每日参考量——多吃并不能治病或让身体更健康。不适用于患病者、未成年人以及怀孕、哺乳期人群。正在服药或接受治疗的人，请咨询医生或药剂师。

**Say to the customer:** “这是Sugi的叶黄素补充剂。每天2粒含叶黄素100毫克，有官方申报的“保护眼睛免受蓝光等光线压力”标示。它是食品，不是药品。”

**Dose / how to use (`dose`):** 每日2粒，用水或温水送服。（60粒＝30天量。）

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT 高濃度葉黃素100 Premium EX（60粒）

**Name:** S SELECT 高濃度葉黃素100 Premium EX（60粒）

**What it does:** 為長時間用眼的日子做眼部護理，這是已向官方申報功能標示的食品（申報編號H1404）：「本品含有葉黃素和玉米黃質。據報道，葉黃素和玉米黃質具有增加眼睛黃斑色素密度、保護眼睛免受藍光等光線壓力、並改善對比敏感度（通過減輕模糊和朦朧感，使視物更清晰）的作用。」

**Why it is good:** 其申報標示為：“本品含有葉黃素和玉米黃質。據報道，葉黃素和玉米黃質具有增加眼睛黃斑色素密度、保護眼睛免受藍光等光線壓力、並改善對比敏感度（通過減輕模糊和朦朧感，使視物更清晰）的作用。”

**Key features:**

- 每日2粒：葉黃素100mg、玉米黃質5mg（功能性成分）
- 功能性標示食品——申報編號H1404
- 每日2粒，用水或溫水送服
- 60粒＝30天量

**Best suited for:** 想為長時間用眼的日子做眼部護理、且偏好有官方申報功能標示產品的顧客。

**Limitations:** 請遵守每日參考量——多吃並不能治病或讓身體更健康。不適用於患病者、未成年人以及懷孕、哺乳期人群。正在服藥或接受治療的人，請諮詢醫生或藥劑師。

**Say to the customer:** “這是Sugi的葉黃素補充劑。每天2粒含葉黃素100毫克，有官方申報的「保護眼睛免受藍光等光線壓力」標示。它是食品，不是藥品。”

**Dose / how to use (`dose`):** 每日2粒，用水或溫水送服。（60粒＝30天量。）

##### Japanese (日本語) (`ja`) — エスセレクト 高濃度ルテイン100 プレミアムEX（60粒）

**Name:** エスセレクト 高濃度ルテイン100 プレミアムEX（60粒）

**What it does:** 画面を見る時間が多い方の目のケアに。機能性表示食品（届出番号H1404）で、届出表示は「本品にはルテイン・ゼアキサンチンが含まれています。ルテイン・ゼアキサンチンには、眼の黄斑色素密度を増加させること、ブルーライト光などの光ストレスから眼を保護すること、コントラスト感度（ぼやけ・かすみの軽減によりくっきり見る力）を改善する機能があることが報告されています。」です。

**Why it is good:** 届出表示は「本品にはルテイン・ゼアキサンチンが含まれています。ルテイン・ゼアキサンチンには、眼の黄斑色素密度を増加させること、ブルーライト光などの光ストレスから眼を保護すること、コントラスト感度（ぼやけ・かすみの軽減によりくっきり見る力）を改善する機能があることが報告されています。」です。

**Key features:**

- 1日2粒あたり：ルテイン100mg、ゼアキサンチン5mg（機能性関与成分）
- 機能性表示食品（届出番号H1404）
- 1日2粒を水または白湯で
- 60粒＝30日分

**Best suited for:** 画面を見る時間が多い方の目のケアに、届出済みの機能性表示がある商品を選びたい方に。

**Limitations:** 1日の目安量を守ってください。多く摂っても疾病が治癒したり、より健康が増進するものではありません。疾病のある方、未成年者、妊産婦・授乳婦を対象とした商品ではありません。医薬品を服用中・通院中の方は医師・薬剤師に相談してください。

**Say to the customer:** 「こちらはスギのルテインサプリです。1日2粒でルテイン100mg。ブルーライトなどの光ストレスから眼を保護する機能の届出表示があります。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日2粒を、水または白湯でお摂りください。（60粒＝30日分。）

### 5.32 ルテイン100＆杞菊（NIHONDO nu） — `nu-lutein`

- **Japanese name:** ルテイン100＆杞菊（NIHONDO nu）
- **English name:** NIHONDO nu Lutein 100 & Kogiku (90 capsules)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 90粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/nu-lutein-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** `eyeCare`
- **Search keywords (`kw`):** lutein kogiku goji chrysanthemum bilberry nihondo nu ルテイン 杞菊 枸杞 菊花 叶黄素 葉黃素 眼睛 薬日本堂 サプリ

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」シリーズのルテインサプリメント（食品）です。和漢の考え方を取り入れた処方で、機能性表示食品ではないため、届出された機能性表示はありません。90粒入り、1日3粒目安で約30日分です。（名前が似ていますが、S SELECTのルテインとは別の商品です。）

**Why:** メーカーによると、1日目安の3粒あたりルテイン（マリーゴールド由来）100mg、ゼアキサンチン5mg、ビルベリーエキス50mgを配合。これらはいずれも製造時に原材料として配合された量で、1粒あたりの実測値ではありません。さらに和漢素材として枸杞の実、菊花、石決明（セッケツメイ）、ツルレンゲ（沙苑子）を配合し、亜麻仁油をベースにしています。メーカーは、スマートフォンやPCを長時間使う方、読書や細かい作業をする方の生活サポートとして位置づけています。

**Features:**

- 3粒あたり（1日目安・製造時配合量）：ルテイン100mg、ゼアキサンチン5mg、ビルベリーエキス50mg
- 和漢素材：枸杞の実、菊花、石決明（セッケツメイ）、ツルレンゲ（沙苑子）
- 亜麻仁油ベース
- 90粒／1日3粒目安で約30日分

**Best for:** スマホやPCの時間が長い方、読書や細かい作業が多い方、和漢スタイルの処方が好きな方に。

**Limits / cautions:** 食品であり医薬品ではなく、機能性表示の届出もないため、眼への効果を約束するものではありません。治療中・妊娠中・授乳中の方は、事前に医師に相談してください。ゼラチンと大豆レシチンを含むため、アレルギーの方は原材料を確認してください。1日の目安量を守ってください。

#### Also in this product (`SUPPORTS`)

**English:**

- Zeaxanthin — a yellow pigment that works alongside lutein inside the eye, supporting eye comfort and clear vision
- Bilberry — helps eyes that feel tired and strained from screens
- Goji berry — nourishes the eyes and helps ease eye fatigue; used for eye care in Kampo for a very long time
- Chrysanthemum flower — helps soothe strained, tired eyes
- Abalone shell — used in Kampo to support clear vision and calm eye strain
- Sharuenji (astragalus seed) — supports the eyes from within, for tired, blurry-feeling eyes

**Simplified Chinese (简体中文):**

- 玉米黄质——与叶黄素一起存在于眼睛中的黄色色素，帮助眼睛舒适、视物清晰
- 欧洲越橘——帮助缓解长时间看屏幕后眼睛的疲劳和酸胀感
- 枸杞——滋养眼睛，帮助缓解眼疲劳，汉方中自古用于眼睛养护
- 菊花——帮助舒缓眼睛的疲劳和酸胀感
- 石决明（鲍鱼壳）——汉方中用于帮助视物清晰、舒缓眼睛疲劳
- 沙苑子——从身体内部呵护眼睛，帮助疲劳、模糊的眼睛

**Traditional Chinese (繁體中文):**

- 玉米黃質——與葉黃素一起存在於眼睛中的黃色色素，幫助眼睛舒適、視物清晰
- 歐洲越橘——幫助緩解長時間看螢幕後眼睛的疲勞和酸脹感
- 枸杞——滋養眼睛，幫助緩解眼疲勞，漢方中自古用於眼睛養護
- 菊花——幫助舒緩眼睛的疲勞和酸脹感
- 石決明（鮑魚殼）——漢方中用於幫助視物清晰、舒緩眼睛疲勞
- 沙苑子——從身體內部呵護眼睛，幫助疲勞、模糊的眼睛

**Japanese (日本語):**

- ゼアキサンチン — ルテインと一緒に目の中に存在する黄色い色素で、目の快適さと見え方を支えます
- ビルベリー — 画面を見る時間が長い方の、疲れた目を支えます
- 枸杞の実 — 目を滋養して疲れをやわらげ、漢方で古くから目のために使われてきた果実です
- 菊花 — 目の疲れや、しょぼしょぼした感じをやわらげる、伝統的な和漢素材です
- 石決明（アワビの殻）— 見え方をすっきり保ち、目の疲れを支えるために使われてきた和漢素材です
- 沙苑子（ツルレンゲ）— 内側から目を支え、疲れてかすむ目に使われてきた伝統的な種子です

#### Customer text by language

##### English (`en`) — NIHONDO nu Lutein 100 & Kogiku (90 capsules)

**Name:** NIHONDO nu Lutein 100 & Kogiku (90 capsules)

**What it does:** For eyes that work hard on screens all day: lutein is a pigment found in the eye, and this gives you 100mg a day. It is blended the Kampo way, with goji berry and chrysanthemum — plants long used in Asia for the eyes.

**Why it is good:** A Kampo-style lutein from Yakunippondo — lutein plus traditional eye herbs in one simple routine.

**Key features:**

- 3 capsules a day (about 30 days per box)
- Lutein 100mg a day
- With goji berry and chrysanthemum

**Best suited for:** For people who spend long hours on smartphones and PCs, or do lots of reading and fine work.

**Limitations:** Contains gelatin and soy — please check if you have allergies. If you are under medical treatment or pregnant/breastfeeding, consult a doctor before use.

**Say to the customer:** “This is a Kampo-style lutein supplement from a Japanese Kampo shop — lutein with goji berry and chrysanthemum. Three capsules a day. It is a food supplement, not a medicine.”

**Dose / how to use (`dose`):** 3 capsules a day — one box is about 30 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 叶黄素100＆杞菊（90粒）

**Name:** 药日本堂 nu 叶黄素100＆杞菊（90粒）

**What it does:** 为每天长时间看屏幕的眼睛：叶黄素是存在于眼睛中的色素成分，本品每日提供100mg。并按汉方思路配合枸杞和菊花——这两种植物在亚洲自古就用于眼睛保养。

**Why it is good:** 药日本堂的汉方风格叶黄素——叶黄素加传统护眼草本，一次补齐。

**Key features:**

- 每日3粒（一盒约30天量）
- 每日叶黄素100mg
- 配合枸杞和菊花

**Best suited for:** 适合长时间使用手机、电脑，或经常阅读、做精细作业的人。

**Limitations:** 含有明胶和大豆，过敏的人请先确认。正在接受治疗或怀孕、哺乳期的人，请先咨询医生。

**Say to the customer:** “这是日本汉方专卖店的叶黄素保健品，叶黄素配枸杞和菊花，是汉方风格的配方。每天3粒。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 每日3粒 — 一盒约30天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 葉黃素100＆杞菊（90粒）

**Name:** 藥日本堂 nu 葉黃素100＆杞菊（90粒）

**What it does:** 為每天長時間看螢幕的眼睛：葉黃素是存在於眼睛中的色素成分，本品每日提供100mg。並按漢方思路配合枸杞和菊花——這兩種植物在亞洲自古就用於眼睛保養。

**Why it is good:** 藥日本堂的漢方風格葉黃素——葉黃素加傳統護眼草本，一次補齊。

**Key features:**

- 每日3粒（一盒約30天量）
- 每日葉黃素100mg
- 配合枸杞和菊花

**Best suited for:** 適合長時間使用手機、電腦，或經常閱讀、做精細作業的人。

**Limitations:** 含有明膠和大豆，過敏的人請先確認。正在接受治療或懷孕、哺乳期的人，請先諮詢醫生。

**Say to the customer:** “這是日本漢方專賣店的葉黃素保健品，葉黃素配枸杞和菊花，是漢方風格的配方。每天3粒。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 每日3粒 — 一盒約30天量。

##### Japanese (日本語) (`ja`) — ルテイン100＆杞菊（NIHONDO nu・90粒）

**Name:** ルテイン100＆杞菊（NIHONDO nu・90粒）

**What it does:** スマホやPCで目をよく使う毎日に。ルテインは目の中にもある色素成分で、1日100mgを摂れます。枸杞の実と菊花という、目によいとされてきた和漢素材を合わせた処方です。

**Why it is good:** 漢方専門店・薬日本堂のルテインです。ルテインに目の和漢素材を合わせています。

**Key features:**

- 1日3粒目安（約30日分）
- ルテイン1日100mg
- 枸杞の実・菊花配合

**Best suited for:** スマホやPCを長時間使う方、読書や細かい作業が多い方に。

**Limitations:** ゼラチン・大豆を含みます。アレルギーの方はご確認ください。治療中・妊娠中・授乳中の方は、医師に相談してからお使いください。

**Say to the customer:** 「こちらは漢方専門店のルテインサプリです。ルテインに枸杞と菊花を合わせた和漢処方です。1日3粒目安です。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日3粒が目安です（1箱で約30日分）。

### 5.33 納豆キナーゼ10000FU（NIHONDO nu） — `nu-nattokinase`

- **Japanese name:** 納豆キナーゼ10000FU（NIHONDO nu）
- **English name:** NIHONDO nu Nattokinase 10000FU (90 capsules)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 90粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/nattokinase-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** 
- **Search keywords (`kw`):** nattokinase natto supplement nihondo nu 納豆キナーゼ 纳豆激酶 納豆激酶 薬日本堂 サプリ 10000fu

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」シリーズの納豆キナーゼサプリメント（食品）です。医薬品ではなく、承認された効能・効果はありません。90粒入りで、1日3粒を水または白湯で摂る目安、約30日分です。

**Why:** メーカーによると、1日目安の上限である3粒で国産納豆キナーゼ10,000FU（メーカーは納豆約6パック分と換算）を、酸に弱い納豆キナーゼのための耐酸性カプセルで配合。この10,000FUは処方上の配合量であり、製品中の実測活性値ではありません。メーカーの現行原材料表示では、納豆菌培養エキス末（大豆を含む）、ケイヒ末、ハトムギ末、イヌリン、ヒュウガトウキ茎葉末、冬虫夏草菌糸体末、サンザシエキスも含まれます。なお、メーカーの現行の公式原材料表示にルンブルクスと竜眼は含まれていませんが、メーカー公式の記事では含まれると説明されており、店頭在庫に実際に含まれているかは未確認です。メーカーは、脂っこい食事が多い方、一日同じ姿勢で過ごす方、納豆が苦手な方のサラサラ習慣として位置づけています。

**Features:**

- 1日上限3粒あたり納豆キナーゼ10,000FU（配合量で実測活性値ではない／納豆約6パック分とメーカー換算）
- 耐酸性カプセル
- 現行のメーカー原材料表示：ケイヒ、ハトムギ、イヌリン、ヒュウガトウキ、冬虫夏草、サンザシも配合
- 90粒／1日3粒目安で約30日分

**Best for:** 納豆そのものを食べずに納豆キナーゼの習慣を取り入れたい方に（メーカーの位置づけによる）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。大豆を含みます。治療中・服薬中（血液をサラサラにする薬を含みます）の方、妊娠中・授乳中の方は、使用前に医師または薬剤師に相談してください。体に合わない場合は使用を中止し、乳幼児の手の届かないところに保管してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Cordyceps — supports stamina and vitality, helping you keep going through the day
- Hawthorn — supports smooth blood flow, and helps digestion after rich, heavy meals
- Inulin — feeds the good bacteria in your gut and supports regular bowel movements
- Cinnamon — supports smooth blood flow and helps warm the body, including cold hands and feet
- Hatomugi (Job's tears) — supports smooth, clear skin and a healthy water balance
- Hyuga toki — a Japanese herb that supports smooth blood flow

**Simplified Chinese (简体中文):**

- 冬虫夏草（菌丝体）——帮助耐力和活力，让您一整天都有干劲
- 山楂——帮助血液顺畅流动，也帮助油腻大餐后的消化
- 菊粉——喂养肠道中的有益菌，帮助规律排便
- 肉桂——帮助血液顺畅流动，也帮助温暖身体和冰冷的手脚
- 薏苡仁（薏米）——帮助肌肤光滑清爽，维持身体的水分平衡
- 日向当归——日本草本，帮助血液顺畅流动

**Traditional Chinese (繁體中文):**

- 冬蟲夏草（菌絲體）——幫助耐力和活力，讓您一整天都有幹勁
- 山楂——幫助血液順暢流動，也幫助油膩大餐後的消化
- 菊粉——餵養腸道中的有益菌，幫助規律排便
- 肉桂——幫助血液順暢流動，也幫助溫暖身體和冰冷的手腳
- 薏苡仁（薏米）——幫助肌膚光滑清爽，維持身體的水分平衡
- 日向當歸——日本草本，幫助血液順暢流動

**Japanese (日本語):**

- 冬虫夏草（菌糸体）— スタミナと活力を支え、一日元気に過ごすサポートをします
- サンザシ — 血のめぐりを支え、脂っこい食事のあとの消化も助けます
- イヌリン — 腸内の善玉菌のエサになり、毎日のお通じのリズムを支えます
- ケイヒ — 血のめぐりを支え、手足の冷えが気になる体を温めます
- ハトムギ — なめらかで健やかな肌と、水分のバランスを支えます
- ヒュウガトウキ — 血のめぐりを支える日本のハーブです

#### Customer text by language

##### English (`en`) — NIHONDO nu Nattokinase 10000FU (90 capsules)

**Name:** NIHONDO nu Nattokinase 10000FU (90 capsules)

**What it does:** For smooth circulation as part of your daily routine: nattokinase is the enzyme from natto, Japan's traditional fermented soybeans. You get 10,000FU a day in acid-resistant capsules — by the maker's count, about 6 packs of natto — without having to eat natto at all.

**Why it is good:** Made with Japanese natto bacteria culture by Yakunippondo, a Kampo specialist shop — an easy capsule habit instead of daily natto.

**Key features:**

- 3 capsules a day (about 30 days per box)
- Nattokinase 10,000FU a day
- Acid-resistant capsules

**Best suited for:** For people concerned about blood flow as they age, who eat rich food, sit in one position all day, or don't like eating natto.

**Limitations:** Important: if you take blood-thinning medicine, or any regular medication, consult a doctor or pharmacist before use. Contains soy. Also consult first if you are under treatment or pregnant/breastfeeding.

**Say to the customer:** “This is a nattokinase supplement from a Japanese Kampo shop — the natto enzyme in capsules, about six packs of natto per day by the maker's count. If you take blood-thinning medicine, please ask a doctor first.”

**Dose / how to use (`dose`):** 3 capsules a day with water — one box is about 30 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 纳豆激酶10000FU（90粒）

**Name:** 药日本堂 nu 纳豆激酶10000FU（90粒）

**What it does:** 为日常的顺畅循环习惯：纳豆激酶来自日本传统发酵食品纳豆。采用耐酸胶囊，每日10,000FU（厂家换算约相当于6盒纳豆），不用吃纳豆也能补充。

**Why it is good:** 使用国产纳豆菌培养物，汉方专卖店药日本堂出品，用胶囊轻松代替每天吃纳豆。

**Key features:**

- 每日3粒（一盒约30天量）
- 每日纳豆激酶10,000FU
- 耐酸胶囊

**Best suited for:** 适合随着年龄增长开始在意血液循环、饮食偏油腻、整天久坐，或不喜欢吃纳豆的人。

**Limitations:** 重要：正在服用抗凝血药或任何长期药物的人，请先咨询医生或药剂师。含有大豆。正在接受治疗或怀孕、哺乳期的人也请先咨询。

**Say to the customer:** “这是日本汉方专卖店的纳豆激酶保健品，把纳豆的酶做成了胶囊，厂家说每天约相当于6盒纳豆。如果您在吃抗凝血药，请先咨询医生。”

**Dose / how to use (`dose`):** 每日3粒，用水送服 — 一盒约30天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 納豆激酶10000FU（90粒）

**Name:** 藥日本堂 nu 納豆激酶10000FU（90粒）

**What it does:** 為日常的順暢循環習慣：納豆激酶來自日本傳統發酵食品納豆。採用耐酸膠囊，每日10,000FU（廠家換算約相當於6盒納豆），不用吃納豆也能補充。

**Why it is good:** 使用國產納豆菌培養物，漢方專賣店藥日本堂出品，用膠囊輕鬆代替每天吃納豆。

**Key features:**

- 每日3粒（一盒約30天量）
- 每日納豆激酶10,000FU
- 耐酸膠囊

**Best suited for:** 適合隨著年齡增長開始在意血液循環、飲食偏油膩、整天久坐，或不喜歡吃納豆的人。

**Limitations:** 重要：正在服用抗凝血藥或任何長期藥物的人，請先諮詢醫生或藥劑師。含有大豆。正在接受治療或懷孕、哺乳期的人也請先諮詢。

**Say to the customer:** “這是日本漢方專賣店的納豆激酶保健品，把納豆的酶做成了膠囊，廠家說每天約相當於6盒納豆。如果您在吃抗凝血藥，請先諮詢醫生。”

**Dose / how to use (`dose`):** 每日3粒，用水送服 — 一盒約30天量。

##### Japanese (日本語) (`ja`) — 納豆キナーゼ10000FU（NIHONDO nu・90粒）

**Name:** 納豆キナーゼ10000FU（NIHONDO nu・90粒）

**What it does:** 毎日のサラサラ習慣に。納豆キナーゼは、日本の伝統食・納豆の酵素です。耐酸性カプセルで1日10,000FU（メーカー換算で納豆約6パック分）を、納豆を食べずに摂れます。

**Why it is good:** 国産の納豆菌培養エキスを使った、漢方専門店・薬日本堂のカプセルです。毎日の納豆代わりに手軽に続けられます。

**Key features:**

- 1日3粒目安（約30日分）
- 納豆キナーゼ1日10,000FU
- 耐酸性カプセル

**Best suited for:** 年齢とともに血のめぐりが気になる方、脂っこい食事が多い方、一日同じ姿勢で過ごす方、納豆が苦手な方に。

**Limitations:** 大切な注意：血液をサラサラにする薬など、薬を服用中の方は、使う前に医師・薬剤師に相談してください。大豆を含みます。治療中・妊娠中・授乳中の方も事前に相談してください。

**Say to the customer:** 「こちらは漢方専門店の納豆キナーゼサプリです。納豆の酵素をカプセルにし、メーカー換算で1日あたり納豆約6パック分です。血液をサラサラにする薬を飲んでいる方は、先に医師にご相談ください。」

**Dose / how to use (`dose`):** 1日3粒を水または白湯で（1箱で約30日分）。

### 5.34 クロセチン＆ネムノキ（NIHONDO nu） — `nu-crocetin`

- **Japanese name:** クロセチン＆ネムノキ（NIHONDO nu）
- **English name:** NIHONDO nu Crocetin & Nemunoki (60 capsules)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 60粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/crocetin-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** 
- **Search keywords (`kw`):** crocetin gaba silk tree sleep rest supplement クロセチン ネムノキ 藏红花素 藏紅花素 夜 薬日本堂 nu サプリ

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」シリーズの夜向けサプリメント（食品）です。医薬品ではなく、承認された効能・効果はありません。60粒入り、1日2粒目安で約30日分です。

**Why:** メーカーの表示によると、2粒あたりGABA 100mg、クロセチン8mg（いずれも製造時の配合量）を配合。さらに合歓木と金針菜のエキス、羅布麻葉エキス、牡蠣殻末、橘皮、西洋人参エキスを配合しています。メーカーは、夜の休息をサポートし「オン」から「オフ」へ切り替える習慣として位置づけています。

**Features:**

- 2粒あたり：GABA 100mg、クロセチン8mg（製造時配合量）
- 合歓木＋金針菜エキス、羅布麻（ラフマ）葉エキス配合
- 牡蠣殻末、橘皮、西洋人参エキスも配合
- 60粒／1日2粒目安で約30日分

**Best for:** GABAと和漢素材で、夜のリラックス習慣を取り入れたい方に。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。疾病の治療中・妊娠中の方は、事前に医師または薬剤師に相談してください。原材料にアレルギーのある方は避けてください。体に合わない場合は使用を中止し、乳幼児の手の届かないところに保管してください。開封後はチャックを閉めて保存してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Nemunoki (silk tree) — helps calm a busy mind in the evening, for a proper night's rest
- Daylily flower — helps you unwind and let go of the day's tension before sleep
- Rafuma leaf — supports a calm, settled feeling in the evening
- Oyster shell — helps settle a restless feeling at night, supporting rest
- Citrus peel — helps ease tension and supports a relaxed, comfortable feeling
- American ginseng — gently supports recovery from the day's tiredness while you rest

**Simplified Chinese (简体中文):**

- 合欢木——帮助夜晚平静心情，好好休息
- 金针菜——帮助放松身心，放下一天的紧张，好入睡
- 罗布麻叶——帮助夜晚平静、安定的感觉
- 牡蛎壳——帮助安抚夜晚的不安感，支持安稳休息
- 橘皮——帮助缓解紧张，让身心放松舒适
- 西洋参——温和地帮助缓解一天的疲劳

**Traditional Chinese (繁體中文):**

- 合歡木——幫助夜晚平靜心情，好好休息
- 金針菜——幫助放鬆身心，放下一天的緊張，好入睡
- 羅布麻葉——幫助夜晚平靜、安定的感覺
- 牡蠣殼——幫助安撫夜晚的不安感，支持安穩休息
- 橘皮——幫助緩解緊張，讓身心放鬆舒適
- 西洋參——溫和地幫助緩解一天的疲勞

**Japanese (日本語):**

- ネムノキ（合歓木）— 夜に気持ちを穏やかにし、しっかりした休息を支えます
- 金針菜 — 一日の緊張をほどいて、眠りにつく前のリラックスを支えます
- 羅布麻葉 — 夜の穏やかで落ち着いた気分を支えるハーブです
- 牡蠣殻末 — 夜のそわそわした感じを落ち着かせ、休息を支えます
- 橘皮 — 緊張をほどき、リラックスした心地よさを支えます
- 西洋人参 — 一日の疲れからの回復をやさしく支えます

#### Customer text by language

##### English (`en`) — NIHONDO nu Crocetin & Nemunoki (60 capsules)

**Name:** NIHONDO nu Crocetin & Nemunoki (60 capsules)

**What it does:** For a proper rest at night: GABA and crocetin help you switch from “on” to “off” at the end of the day, blended with silk tree (nemunoki) — the Kampo herb long used for calm evenings. It is a gentle food supplement, not a sleeping medicine.

**Why it is good:** A night-time blend from Yakunippondo's Kampo-style “nu” series — made for your evening wind-down routine.

**Key features:**

- 2 capsules a day (about 30 days per box)
- With GABA and crocetin
- For your evening wind-down

**Best suited for:** For people who don't sleep deeply, or whose head stays busy at night and find it hard to switch off.

**Limitations:** If you are under treatment for illness or pregnant, consult a doctor or pharmacist before use. Please check the ingredients if you have allergies.

**Say to the customer:** “This is a night-time supplement from a Japanese Kampo shop, with GABA and crocetin, made for rest time. Two capsules a day. It is a food supplement, not a sleeping medicine.”

**Dose / how to use (`dose`):** 2 capsules a day — one box is about 30 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 藏红花素＆合欢（60粒）

**Name:** 药日本堂 nu 藏红花素＆合欢（60粒）

**What it does:** 为夜晚好好休息：GABA和藏红花素帮助你在一天结束时从“开”切换到“关”，并配合自古用于安神的汉方素材合欢。是温和的保健食品，不是安眠药。

**Why it is good:** 药日本堂汉方风格“nu”系列的夜间配方，为睡前放松习惯而设。

**Key features:**

- 每日2粒（一盒约30天量）
- 含GABA和藏红花素
- 睡前放松习惯用

**Best suited for:** 适合睡眠不深、夜里脑子停不下来、难以放松入睡的人。

**Limitations:** 正在接受疾病治疗或怀孕的人，请先咨询医生或药剂师。对成分过敏的人请勿食用。

**Say to the customer:** “这是日本汉方专卖店的夜间保健品，含GABA和藏红花素，为休息时间设计。每天2粒。它是保健食品，不是安眠药。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒约30天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 藏紅花素＆合歡（60粒）

**Name:** 藥日本堂 nu 藏紅花素＆合歡（60粒）

**What it does:** 為夜晚好好休息：GABA和藏紅花素幫助你在一天結束時從「開」切換到「關」，並配合自古用於安神的漢方素材合歡。是溫和的保健食品，不是安眠藥。

**Why it is good:** 藥日本堂漢方風格「nu」系列的夜間配方，為睡前放鬆習慣而設。

**Key features:**

- 每日2粒（一盒約30天量）
- 含GABA和藏紅花素
- 睡前放鬆習慣用

**Best suited for:** 適合睡眠不深、夜裡腦子停不下來、難以放鬆入睡的人。

**Limitations:** 正在接受疾病治療或懷孕的人，請先諮詢醫生或藥劑師。對成分過敏的人請勿食用。

**Say to the customer:** “這是日本漢方專賣店的夜間保健品，含GABA和藏紅花素，為休息時間設計。每天2粒。它是保健食品，不是安眠藥。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒約30天量。

##### Japanese (日本語) (`ja`) — クロセチン＆ネムノキ（NIHONDO nu・60粒）

**Name:** クロセチン＆ネムノキ（NIHONDO nu・60粒）

**What it does:** 夜、しっかり休むために。GABAとクロセチンで一日の「オン」から「オフ」へ切り替える習慣に、昔から夜の休息に使われてきた合歓木（ネムノキ）を合わせました。睡眠薬ではなく、食品のサプリメントです。

**Why it is good:** 漢方専門店・薬日本堂「nu」シリーズの夜向け処方です。お休み前の習慣に。

**Key features:**

- 1日2粒目安（約30日分）
- GABA・クロセチン配合
- お休み前の習慣に

**Best suited for:** 眠りが浅い方、夜になっても頭が休まらず、切り替えが苦手な方に。

**Limitations:** 疾病の治療中・妊娠中の方は、医師・薬剤師に相談してからお使いください。原材料にアレルギーのある方は避けてください。

**Say to the customer:** 「こちらは漢方専門店の夜向けサプリです。GABAとクロセチン配合で、お休み前の習慣に。1日2粒目安です。睡眠薬ではなく食品です。」

**Dose / how to use (`dose`):** 1日2粒が目安です（1箱で約30日分）。

### 5.35 活輝生 KAKKISEI（NIHONDO nu 輝生シリーズ） — `kakkisei`

- **Japanese name:** 活輝生 KAKKISEI（NIHONDO nu 輝生シリーズ）
- **English name:** NIHONDO nu Kakkisei （活輝生） (60 tablets)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 60粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/kakkisei-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** kakkisei ginseng vitality women supplement 活輝生 红参 紅參 高丽参 高麗參 薬日本堂 nu サプリ

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」輝生シリーズのサプリメント（食品）です。医薬品ではなく、承認された効能・効果はありません。60粒入り、1日2粒目安で約30日分です。

**Why:** メーカーによると、ラクトビオン酸発酵乳糖（カスピ海ヨーグルト菌）に、高麗紅参、竜眼、大棗、生姜エキス、シナモン末、枸杞の6種の和漢素材と、大豆イソフラボン抽出物（アグリコン型）を組み合わせています。配合量は公表されていないため、ここでは記載していません。メーカーは「毎日の原動力」として、女性の日々の活力サポートに位置づけています。

**Features:**

- ラクトビオン酸発酵乳糖（カスピ海ヨーグルト菌）
- メーカー表示の和漢素材6種：高麗紅参、竜眼、大棗、生姜、シナモン末、枸杞
- 大豆イソフラボン抽出物（アグリコン型）も配合
- 60粒／1日2粒目安で約30日分

**Best for:** 和漢スタイルで毎日の活力をサポートしたい女性に（メーカーの位置づけによる）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。乳成分と大豆を含みます。治療中・妊娠中・授乳中の方は、事前に医師に相談してください。体に合わない場合は使用を中止してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Korean red ginseng — helps fight fatigue and supports daily energy and drive
- Fermented lactose (Caspian Sea yogurt culture) — lactic-acid bacteria that support a balanced gut and regular bowel habits
- Longan — nourishes a tired body and helps calm the mind, for restful sleep
- Jujube — supports a calm feeling and restful sleep
- Ginger — warms the body and supports smooth blood flow
- Cinnamon — supports smooth blood flow and helps warm cold hands and feet
- Goji berry — supports healthy-looking skin and eyes that tire easily
- Soy isoflavone — supports women's balance as their hormones change with age

**Simplified Chinese (简体中文):**

- 高丽红参——帮助对抗疲劳，支持日常精力和干劲
- 乳糖发酵物（里海酸奶菌）——乳酸菌帮助肠道平衡，支持规律排便
- 龙眼——滋养疲惫的身体，帮助心情平静、睡眠安稳
- 大枣——帮助心情平静，支持安稳的睡眠
- 生姜——温暖身体，帮助血液顺畅流动
- 肉桂——帮助血液顺畅流动，温暖容易冰冷的手脚
- 枸杞——帮助肌肤健康有光泽，呵护容易疲劳的眼睛
- 大豆异黄酮——随着年龄增长激素变化，帮助维持女性的平衡

**Traditional Chinese (繁體中文):**

- 高麗紅參——幫助對抗疲勞，支持日常精力和幹勁
- 乳糖發酵物（裏海優格菌）——乳酸菌幫助腸道平衡，支持規律排便
- 龍眼——滋養疲憊的身體，幫助心情平靜、睡眠安穩
- 大棗——幫助心情平靜，支持安穩的睡眠
- 生薑——溫暖身體，幫助血液順暢流動
- 肉桂——幫助血液順暢流動，溫暖容易冰冷的手腳
- 枸杞——幫助肌膚健康有光澤，呵護容易疲勞的眼睛
- 大豆異黃酮——隨著年齡增長激素變化，幫助維持女性的平衡

**Japanese (日本語):**

- 高麗紅参 — 疲れに働きかけ、毎日の活力と原動力を支えます
- ラクトビオン酸発酵乳糖（カスピ海ヨーグルト菌）— 乳酸菌の発酵素材で、おなかのバランスと毎日のお通じを支えます
- 竜眼 — 疲れた体を滋養し、穏やかな気持ちと休息を支えます
- 大棗 — 穏やかな気持ちと、夜の休息を支えます
- 生姜 — 体を温め、血のめぐりを支えます
- シナモン — 血のめぐりを支え、手足の冷えをやわらげます
- 枸杞 — 健やかな肌と、疲れやすい目を支えます
- 大豆イソフラボン — 年齢とともに変化する女性のホルモンバランスに寄り添い、毎日の調子を支えます

#### Customer text by language

##### English (`en`) — NIHONDO nu Kakkisei （活輝生） (60 tablets)

**Name:** NIHONDO nu Kakkisei （活輝生） (60 tablets)

**What it does:** The maker calls it “the driving force of every day”: a vitality blend for women, built on red ginseng — the classic Kampo energy ingredient — with fermented lactose from Caspian Sea yogurt culture and warming herbs like ginger and cinnamon.

**Why it is good:** From Yakunippondo's “nu” Kissei series for women — the orange pouch is the vitality one. Kampo-style support for busy, active days.

**Key features:**

- 2 tablets a day (about 30 days per box)
- With red ginseng and fermented lactose
- The orange pouch — the vitality one of the three

**Best suited for:** For women who feel tired easily and want more energy for their day.

**Limitations:** Contains milk and soy — please check if you have allergies. If you are under medical treatment or pregnant/breastfeeding, consult a doctor before use.

**Say to the customer:** “This is a Kampo-style vitality supplement for women, with red ginseng and fermented lactose. Two tablets a day. It is a food supplement, not a medicine.”

**Dose / how to use (`dose`):** 2 tablets a day — one box is about 30 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 活辉生 KAKKISEI（60粒）

**Name:** 药日本堂 nu 活辉生 KAKKISEI（60粒）

**What it does:** 厂家称它为“每一天的原动力”：以汉方经典活力原料高丽红参为核心，配合里海酸奶菌发酵乳糖，以及生姜、肉桂等温和草本的女性活力配方。

**Why it is good:** 药日本堂“nu”辉生系列的女性产品——橙色包装是活力款。以汉方风格支持忙碌而充实的每一天。

**Key features:**

- 每日2粒（一盒约30天量）
- 含高丽红参和发酵乳糖
- 橙色包装——三款中的活力款

**Best suited for:** 适合容易感到疲劳、想让每天更有活力的女性。

**Limitations:** 含有牛奶和大豆，过敏的人请先确认。正在接受治疗或怀孕、哺乳期的人，请先咨询医生。

**Say to the customer:** “这是汉方风格的女性活力保健品，含红参和发酵乳糖。每天2粒。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒约30天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 活輝生 KAKKISEI（60粒）

**Name:** 藥日本堂 nu 活輝生 KAKKISEI（60粒）

**What it does:** 廠家稱它為「每一天的原動力」：以漢方經典活力原料高麗紅參為核心，配合裏海優格菌發酵乳糖，以及生薑、肉桂等溫和草本的女性活力配方。

**Why it is good:** 藥日本堂「nu」輝生系列的女性產品——橙色包裝是活力款。以漢方風格支持忙碌而充實的每一天。

**Key features:**

- 每日2粒（一盒約30天量）
- 含高麗紅參和發酵乳糖
- 橙色包裝——三款中的活力款

**Best suited for:** 適合容易感到疲勞、想讓每天更有活力的女性。

**Limitations:** 含有牛奶和大豆，過敏的人請先確認。正在接受治療或懷孕、哺乳期的人，請先諮詢醫生。

**Say to the customer:** “這是漢方風格的女性活力保健品，含紅參和發酵乳糖。每天2粒。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒約30天量。

##### Japanese (日本語) (`ja`) — 活輝生 KAKKISEI（NIHONDO nu・60粒）

**Name:** 活輝生 KAKKISEI（NIHONDO nu・60粒）

**What it does:** メーカーが「毎日の原動力」と位置づける、女性のための活力サプリです。活力の和漢素材・高麗紅参を中心に、カスピ海ヨーグルト菌の発酵乳糖、生姜やシナモンなどの素材を合わせています。

**Why it is good:** 薬日本堂「nu」輝生シリーズの一つで、オレンジ色のパウチが活力タイプです。忙しい毎日の活力サポートに。

**Key features:**

- 1日2粒目安（約30日分）
- 高麗紅参・発酵乳糖配合
- オレンジ色のパウチ（3種のうちの活力タイプ）

**Best suited for:** 疲れやすく、毎日の活力を取り戻したい女性に。

**Limitations:** 乳成分・大豆を含みます。アレルギーの方はご確認ください。治療中・妊娠中・授乳中の方は、医師に相談してからお使いください。

**Say to the customer:** 「こちらは高麗紅参と発酵乳糖を配合した、女性向けの和漢サプリです。1日2粒目安です。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日2粒が目安です（1箱で約30日分）。

### 5.36 楽輝生 RAKKISEI（NIHONDO nu 輝生シリーズ） — `rakkisei`

- **Japanese name:** 楽輝生 RAKKISEI（NIHONDO nu 輝生シリーズ）
- **English name:** NIHONDO nu Rakkisei （楽輝生） (60 tablets)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 60粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/rakkisei-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** 
- **Search keywords (`kw`):** rakkisei turmeric crocetin calm supplement 楽輝生 姜黄 薑黃 薬日本堂 nu サプリ women

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」輝生シリーズのサプリメント（食品）です。医薬品ではなく、承認された効能・効果はありません。60粒入り、1日2粒目安で約30日分です。

**Why:** メーカーによると、ウコン、鶏血藤（ケイケットウ）、当帰葉、西洋薄荷末、みかん果皮末、荷葉など7種の和漢素材に、主要成分の一つである大豆イソフラボンエキス末と、添加物のクチナシ色素を組み合わせています。配合量は公表されていません。メーカーは、忙しい女性のおだやかな毎日とめぐりのサポートとして位置づけています。

**Features:**

- メーカー表示の和漢素材7種（ウコン、鶏血藤、当帰葉、西洋薄荷末、みかん果皮末、荷葉など）
- 大豆イソフラボンエキス末（主要成分）とクチナシ色素（添加物）も配合
- 配合量は公表されていません
- 60粒／1日2粒目安で約30日分

**Best for:** 忙しい毎日をおだやかに過ごしたい女性に、和漢スタイルのサポートとして（メーカーの位置づけによる）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。大豆を含みます。治療中・妊娠中・授乳中の方は、事前に医師に相談してください。体に合わない場合は使用を中止してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Turmeric — supports the liver, especially after drinking alcohol
- Soy isoflavone — supports women's balance as their hormones change with age
- Chicken-blood vine — supports smooth blood flow
- Toki leaf — supports smooth blood flow and women's balance through the month
- Peppermint — supports comfortable digestion and a fresh, clear feeling
- Mikan peel — supports digestion and helps a heavy, unsettled stomach feel comfortable
- Lotus leaf — helps the body feel light after rich meals, supporting digestion
- Gardenia colouring — added only to give the tablets their colour; it has no health effect

**Simplified Chinese (简体中文):**

- 姜黄——呵护肝脏，尤其是在饮酒之后
- 大豆异黄酮——随着年龄增长激素变化，帮助维持女性的平衡
- 鸡血藤——帮助血液顺畅流动
- 当归叶——帮助血液顺畅流动，支持女性每月的平衡
- 西洋薄荷——帮助消化舒适，带来清爽清新的感觉
- 蜜柑果皮——帮助消化，让吃多了的肠胃感觉舒适安定
- 荷叶——帮助身体在油腻饮食后感觉轻盈，支持消化
- 栀子色素——仅用于给片剂上色，没有健康作用

**Traditional Chinese (繁體中文):**

- 薑黃——呵護肝臟，尤其是在飲酒之後
- 大豆異黃酮——隨著年齡增長激素變化，幫助維持女性的平衡
- 雞血藤——幫助血液順暢流動
- 當歸葉——幫助血液順暢流動，支持女性每月的平衡
- 西洋薄荷——幫助消化舒適，帶來清爽清新的感覺
- 蜜柑果皮——幫助消化，讓吃多了的腸胃感覺舒適安定
- 荷葉——幫助身體在油膩飲食後感覺輕盈，支持消化
- 梔子色素——僅用於給錠劑上色，沒有健康作用

**Japanese (日本語):**

- ウコン — お酒を飲んだ日の肝臓を支えます
- 大豆イソフラボン — 年齢とともに変化する女性のバランスを支えます
- 鶏血藤 — 血のめぐりを支えます
- 当帰葉 — 血のめぐりを支え、女性の毎月のバランスを整えます
- 西洋薄荷 — 消化を助け、すっきり爽やかな気分を支えます
- みかん果皮 — 消化を助け、食べ過ぎた日のおなかを心地よく整えます
- 荷葉 — 脂っこい食事のあとも軽やかに過ごせるよう、消化を支えます
- クチナシ色素 — 錠剤の色づけのためだけの色素で、健康への働きはありません

#### Customer text by language

##### English (`en`) — NIHONDO nu Rakkisei （楽輝生） (60 tablets)

**Name:** NIHONDO nu Rakkisei （楽輝生） (60 tablets)

**What it does:** For calm, unhurried days: a Kampo-style blend for busy women, built around turmeric and botanicals chosen to support a relaxed daily rhythm and smooth circulation.

**Why it is good:** From Yakunippondo's “nu” Kissei series — the blue pouch is the calm one, for slowing down and feeling settled.

**Key features:**

- 2 tablets a day (about 30 days per box)
- With turmeric and Kampo botanicals
- The blue pouch — the calm one of the three

**Best suited for:** For busy women who feel tense or rushed and want calmer, smoother days.

**Limitations:** Contains soy — please check if you have allergies. If you are under medical treatment or pregnant/breastfeeding, consult a doctor before use.

**Say to the customer:** “This is a Kampo-style supplement for calm days, with turmeric and gardenia colouring. Two tablets a day. It is a food supplement, not a medicine.”

**Dose / how to use (`dose`):** 2 tablets a day — one box is about 30 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 乐辉生 RAKKISEI（60粒）

**Name:** 药日本堂 nu 乐辉生 RAKKISEI（60粒）

**What it does:** 为从容平稳的每一天：以姜黄为核心，配合多种植物原料的汉方风格配方，支持忙碌女性放松的日常节奏和顺畅循环。

**Why it is good:** 药日本堂“nu”辉生系列之一——蓝色包装是平稳款，为放慢节奏、让身心安定而设。

**Key features:**

- 每日2粒（一盒约30天量）
- 含姜黄和汉方植物原料
- 蓝色包装——三款中的平稳款

**Best suited for:** 适合总是忙碌紧绷、想让每一天更从容平稳的女性。

**Limitations:** 含有大豆，过敏的人请先确认。正在接受治疗或怀孕、哺乳期的人，请先咨询医生。

**Say to the customer:** “这是汉方风格的平稳日常保健品，含姜黄和栀子色素。每天2粒。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒约30天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 樂輝生 RAKKISEI（60粒）

**Name:** 藥日本堂 nu 樂輝生 RAKKISEI（60粒）

**What it does:** 為從容平穩的每一天：以薑黃為核心，配合多種植物原料的漢方風格配方，支持忙碌女性放鬆的日常節奏和順暢循環。

**Why it is good:** 藥日本堂「nu」輝生系列之一——藍色包裝是平穩款，為放慢節奏、讓身心安定而設。

**Key features:**

- 每日2粒（一盒約30天量）
- 含薑黃和漢方植物原料
- 藍色包裝——三款中的平穩款

**Best suited for:** 適合總是忙碌緊繃、想讓每一天更從容平穩的女性。

**Limitations:** 含有大豆，過敏的人請先確認。正在接受治療或懷孕、哺乳期的人，請先諮詢醫生。

**Say to the customer:** “這是漢方風格的平穩日常保健品，含薑黃和梔子色素。每天2粒。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒約30天量。

##### Japanese (日本語) (`ja`) — 楽輝生 RAKKISEI（NIHONDO nu・60粒）

**Name:** 楽輝生 RAKKISEI（NIHONDO nu・60粒）

**What it does:** おだやかな毎日のために。ウコンを中心に和漢素材を合わせた、忙しい女性のためのサプリです。ゆったりしたリズムとめぐりのサポートに。

**Why it is good:** 薬日本堂「nu」輝生シリーズの一つで、青いパウチがおだやかタイプです。気持ちを落ち着かせたい毎日に。

**Key features:**

- 1日2粒目安（約30日分）
- ウコン・和漢素材配合
- 青いパウチ（3種のうちのおだやかタイプ）

**Best suited for:** 忙しくて気持ちに余裕がないと感じる女性に。おだやかに過ごしたい方に。

**Limitations:** 大豆を含みます。アレルギーの方はご確認ください。治療中・妊娠中・授乳中の方は、医師に相談してからお使いください。

**Say to the customer:** 「こちらはウコンとクチナシ色素を配合した和漢サプリです。おだやかな毎日のサポートに。1日2粒目安です。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日2粒が目安です（1箱で約30日分）。

### 5.37 百輝生 HYAKKISEI（NIHONDO nu 輝生シリーズ） — `hyakkisei`

- **Japanese name:** 百輝生 HYAKKISEI（NIHONDO nu 輝生シリーズ）
- **English name:** NIHONDO nu Hyakkisei （百輝生） (60 tablets)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 60粒（約30日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/hyakkisei-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** 
- **Search keywords (`kw`):** hyakkisei suppon cistanche base supplement 百輝生 甲鱼 甲魚 肉苁蓉 肉蓯蓉 薬日本堂 nu サプリ

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」輝生シリーズのサプリメント（食品）です。医薬品ではなく、承認された効能・効果はありません。60粒入り、1日2粒目安で約30日分です。

**Why:** メーカーによると、国産スッポン末、肉蓯蓉（ニクジュヨウ）、枸杞、山芋、ハト麦、黒豆きな粉、菊花エキスの7種の和漢素材を配合。配合量は公表されていません。メーカーは、すこやかな毎日の基礎となるベースサプリメントとして位置づけ、他のサプリメントとの併用も提案しています。

**Features:**

- メーカー表示の和漢素材7種（国産スッポン末、肉蓯蓉、枸杞、山芋など）
- ハト麦、黒豆きな粉、菊花エキスも配合
- メーカーがベースサプリメントとして位置づけ
- 60粒／1日2粒目安で約30日分

**Best for:** 和漢スタイルで毎日の健康の基礎を整えたい方に（メーカーの位置づけによる）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。大豆を含みます。治療中・通院中の方、妊娠中・授乳中の方は、事前に医師に相談してください。天然素材のため、季節により色が多少異なる場合があります（メーカー注記）。

#### Also in this product (`SUPPORTS`)

**English:**

- Suppon (Japanese softshell turtle) — a traditional stamina food that supports physical energy
- Cistanche — supports physical energy and stamina as you age
- Goji berry — supports healthy-looking skin and eyes that tire easily
- Yam — a nourishing root that supports everyday energy and digestion
- Hatomugi (Job's tears) — supports smooth, clear skin and a healthy water balance
- Black soybean — plant protein that helps maintain muscle and strength
- Chrysanthemum — supports eyes that tire easily and helps you feel calm

**Simplified Chinese (简体中文):**

- 国产甲鱼（鳖）——传统的滋补食材，帮助体力和耐力
- 肉苁蓉——随着年龄增长，帮助维持体力和耐力
- 枸杞——帮助肌肤健康有光泽，呵护容易疲劳的眼睛
- 山药——滋养的根茎，帮助日常精力和消化
- 薏苡仁——帮助肌肤光滑清爽，维持身体的水分平衡
- 黑豆——提供植物蛋白，帮助维持肌肉和力量
- 菊花——呵护容易疲劳的眼睛，帮助心情平静

**Traditional Chinese (繁體中文):**

- 國產甲魚（鱉）——傳統的滋補食材，幫助體力和耐力
- 肉蓯蓉——隨著年齡增長，幫助維持體力和耐力
- 枸杞——幫助肌膚健康有光澤，呵護容易疲勞的眼睛
- 山藥——滋養的根莖，幫助日常精力和消化
- 薏苡仁——幫助肌膚光滑清爽，維持身體的水分平衡
- 黑豆——提供植物蛋白，幫助維持肌肉和力量
- 菊花——呵護容易疲勞的眼睛，幫助心情平靜

**Japanese (日本語):**

- 国産スッポン末 — 体力とスタミナを支える、伝統的な滋養素材です
- 肉蓯蓉（ニクジュヨウ）— 年齢とともに気になる体力とスタミナを支えます
- 枸杞 — 健やかな肌と、疲れやすい目を支えます
- 山芋 — 毎日の元気と消化を支える、滋養のある根菜です
- ハト麦 — なめらかで健やかな肌と、水分のバランスを支えます
- 黒豆きな粉 — 植物性たんぱくで、筋肉と体力の維持を支えます
- 菊花エキス — 疲れやすい目を支え、穏やかな気分をサポートします

#### Customer text by language

##### English (`en`) — NIHONDO nu Hyakkisei （百輝生） (60 tablets)

**Name:** NIHONDO nu Hyakkisei （百輝生） (60 tablets)

**What it does:** The foundation one: a base supplement for healthy everyday life, built on Japanese softshell turtle (suppon) — a prized traditional nourishment ingredient — with cistanche, goji and yam. The maker suggests it as the base to combine with your other supplements.

**Why it is good:** From Yakunippondo's “nu” Kissei series — the gold pouch is the base one. Start here if you are building a daily supplement routine.

**Key features:**

- 2 tablets a day (about 30 days per box)
- With Japanese suppon (softshell turtle) and cistanche
- The gold pouch — the base one of the three

**Best suited for:** For people who want to build a solid daily base for their health, or add a foundation under their other supplements.

**Limitations:** Contains soy — please check if you have allergies. If you are under treatment or in hospital care, or pregnant/breastfeeding, consult a doctor before use.

**Say to the customer:** “This is a Kampo-style base supplement with softshell turtle and cistanche, for everyday health. Two tablets a day. It is a food supplement, not a medicine.”

**Dose / how to use (`dose`):** 2 tablets a day — one box is about 30 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 百辉生 HYAKKISEI（60粒）

**Name:** 药日本堂 nu 百辉生 HYAKKISEI（60粒）

**What it does:** 打底的一款：以日本传统的滋养食材国产甲鱼为核心，配合肉苁蓉、枸杞和山药的日常健康基础保健品。厂家建议把它作为基础，与其他保健品搭配食用。

**Why it is good:** 药日本堂“nu”辉生系列的基础款——金色包装。想开始日常保健习惯的人可以从这一款起步。

**Key features:**

- 每日2粒（一盒约30天量）
- 含国产甲鱼和肉苁蓉
- 金色包装——三款中的基础款

**Best suited for:** 适合想为日常健康打好基础，或想在其他保健品之下再加一层基础支持的人。

**Limitations:** 含有大豆，过敏的人请先确认。正在接受治疗或住院治疗、怀孕、哺乳期的人，请先咨询医生。

**Say to the customer:** “这是汉方风格的基础保健品，含甲鱼和肉苁蓉，为日常健康打底。每天2粒。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒约30天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 百輝生 HYAKKISEI（60粒）

**Name:** 藥日本堂 nu 百輝生 HYAKKISEI（60粒）

**What it does:** 打底的一款：以日本傳統的滋養食材國產甲魚為核心，配合肉蓯蓉、枸杞和山藥的日常健康基礎保健品。廠家建議把它作為基礎，與其他保健品搭配食用。

**Why it is good:** 藥日本堂「nu」輝生系列的基礎款——金色包裝。想開始日常保健習慣的人可以從這一款起步。

**Key features:**

- 每日2粒（一盒約30天量）
- 含國產甲魚和肉蓯蓉
- 金色包裝——三款中的基礎款

**Best suited for:** 適合想為日常健康打好基礎，或想在其他保健品之下再加一層基礎支持的人。

**Limitations:** 含有大豆，過敏的人請先確認。正在接受治療或住院治療、懷孕、哺乳期的人，請先諮詢醫生。

**Say to the customer:** “這是漢方風格的基礎保健品，含甲魚和肉蓯蓉，為日常健康打底。每天2粒。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 每日2粒 — 一盒約30天量。

##### Japanese (日本語) (`ja`) — 百輝生 HYAKKISEI（NIHONDO nu・60粒）

**Name:** 百輝生 HYAKKISEI（NIHONDO nu・60粒）

**What it does:** 毎日の健康の「土台」に。国産スッポンという伝統の滋養素材を中心に、肉蓯蓉・枸杞・山芋を合わせたベースサプリです。他のサプリメントと組み合わせる土台として、メーカーが提案しています。

**Why it is good:** 薬日本堂「nu」輝生シリーズのベースサプリで、金色のパウチが目印です。毎日のサプリ習慣の土台に。

**Key features:**

- 1日2粒目安（約30日分）
- 国産スッポン・肉蓯蓉配合
- 金色のパウチ（3種のうちの土台タイプ）

**Best suited for:** 毎日の健康の基礎を整えたい方、他のサプリの土台を足したい方に。

**Limitations:** 大豆を含みます。アレルギーの方はご確認ください。治療中・通院中の方、妊娠中・授乳中の方は、医師に相談してからお使いください。

**Say to the customer:** 「こちらはスッポンと肉蓯蓉を配合した和漢のベースサプリです。毎日の健康の基礎に。1日2粒目安です。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日2粒が目安です（1箱で約30日分）。

### 5.38 イヌリンファイバー INULIN FIBER（NIHONDO nu） — `nu-inulin`

- **Japanese name:** イヌリンファイバー INULIN FIBER（NIHONDO nu）
- **English name:** NIHONDO nu Inulin Fiber (30 sticks)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 30包（1包3.6g）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/inulin-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** `stomach`
- **Search keywords (`kw`):** inulin fiber dietary fibre supplement sticks イヌリン 食物繊維 膳食纤维 膳食纖維 菊粉 薬日本堂 nu サプリ おなか

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」シリーズの食物繊維サプリメント（食品）です。機能性表示食品ではありません。1包3.6gで30包入り。目安は1日3包のため、目安量では1箱で約10日分です。

**Why:** メーカーによると、1日3包でイヌリンを主原料に食物繊維10.3g、糖質0g。さらにグルコマンナン、サンザシ、アカショウマエキス、桑葉、生姜エキス、黒胡椒エキス、L-カルニチンフマル酸塩、緑茶エキスを配合。レモンジンジャー味で、水や白湯に溶かしたり、ヨーグルトなどの食品に混ぜたりできます。

**Features:**

- 1日3包あたり（メーカー表示）：食物繊維10.3g、糖質0g
- グルコマンナン、サンザシ、アカショウマ、桑葉、生姜、黒胡椒エキスも配合
- L-カルニチンフマル酸塩、緑茶エキスも配合
- レモンジンジャー味／水に溶かす・ヨーグルトに混ぜる
- 30包＝目安量（1日3包）で約10日分

**Best for:** 飲み物やヨーグルトで手軽に食物繊維を補いたい方に。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。治療中・通院中の方、妊娠中の方は、事前に医師または薬剤師に相談してください。粉末は吸湿しやすいため、開封したスティックは1包を使い切ってください。体に合わない場合は使用を中止し、乳幼児の手の届かないところに保管してください。なお、目安量では1箱で約10日分です。

#### Also in this product (`SUPPORTS`)

**English:**

- Inulin itself — a gentle fibre that feeds the good bacteria in your gut and supports regular, comfortable bowel habits
- Glucomannan — a plant fibre that absorbs water and swells, helping you feel full
- Hawthorn — helps the stomach digest rich, heavy meals
- Mulberry leaf — supports a healthy blood-sugar balance after eating
- Akashouma — a traditional plant extract that supports comfortable, regular bowel habits
- Ginger and black pepper — warming spices that warm the body and support digestion
- L-carnitine — supports fat burning during activity, for an active daily life
- Green tea extract — its catechins support the body's fat metabolism

**Simplified Chinese (简体中文):**

- 菊粉本身——温和的膳食纤维，喂养肠道中的有益菌，帮助规律、舒适的排便习惯
- 葡甘露聚糖——植物纤维，吸水膨胀，帮助饱腹感
- 山楂——帮助肠胃消化油腻厚重的食物
- 桑叶——帮助餐后血糖保持平稳
- 赤升麻提取物——传统植物提取物，帮助排便规律舒适
- 生姜与黑胡椒——温热的香料，温暖身体，帮助消化
- L-肉碱——帮助活动时燃烧脂肪，支持积极的日常生活
- 绿茶提取物——其中的儿茶素帮助身体的脂肪代谢

**Traditional Chinese (繁體中文):**

- 菊粉本身——溫和的膳食纖維，餵養腸道中的有益菌，幫助規律、舒適的排便習慣
- 葡甘露聚糖——植物纖維，吸水膨脹，幫助飽腹感
- 山楂——幫助腸胃消化油膩厚重的食物
- 桑葉——幫助餐後血糖保持平穩
- 赤升麻萃取物——傳統植物萃取物，幫助排便規律舒適
- 生薑與黑胡椒——溫熱的香料，溫暖身體，幫助消化
- L-肉鹼——幫助活動時燃燒脂肪，支持積極的日常生活
- 綠茶萃取物——其中的兒茶素幫助身體的脂肪代謝

**Japanese (日本語):**

- イヌリンそのもの — 腸内の善玉菌のエサになり、毎日のスッキリしたお通じのリズムを支える食物繊維です
- グルコマンナン — 水分を吸ってふくらむ植物繊維で、満足感を支えます
- サンザシ — 脂っこい食事のあとの消化を助けます
- 桑葉 — 食後の糖のバランスを支えます
- アカショウマエキス — 毎日のお通じのリズムを支える伝統的な植物エキスです
- 生姜・黒胡椒エキス — 体を温め、消化を助ける香辛料です
- L-カルニチン — 活動時の脂肪の燃焼を支え、アクティブな毎日をサポートします
- 緑茶エキス — カテキンが脂肪の代謝を支えます

#### Customer text by language

##### English (`en`) — NIHONDO nu Inulin Fiber (30 sticks)

**Name:** NIHONDO nu Inulin Fiber (30 sticks)

**What it does:** For people who don't get enough vegetables: an easy fibre top-up of about 10g a day from inulin, with zero sugar. Lemon-ginger flavour — just stir it into water or yogurt.

**Why it is good:** From Yakunippondo's “nu” series — fibre in tasty stick form, easy to keep up every day.

**Key features:**

- 3 sticks a day — about 10g of fibre, sugar 0g
- Lemon-ginger flavour
- Mix into water or yogurt
- One box is about 10 days at 3 sticks a day

**Best suited for:** For people who eat few vegetables and know their fibre is not enough.

**Limitations:** If you are under treatment or in hospital care, or pregnant, consult a doctor or pharmacist before use. Once a stick is opened, use it all at once.

**Say to the customer:** “This is an inulin fiber powder, lemon-ginger flavour. Three sticks a day give about ten grams of fiber — just mix in water or yogurt. One box is about ten days. It is a food, not a medicine.”

**Dose / how to use (`dose`):** 3 sticks a day, mixed into water or food — one box is about 10 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 菊粉纤维（30包）

**Name:** 药日本堂 nu 菊粉纤维（30包）

**What it does:** 为蔬菜吃得不够的人：以菊粉为基础，每天轻松补充约10g膳食纤维，糖质为0。柠檬姜味，溶入水里或拌进酸奶即可。

**Why it is good:** 药日本堂“nu”系列产品，把膳食纤维做成好喝的条包，方便每天坚持。

**Key features:**

- 每日3包，约10g膳食纤维、糖质0g
- 柠檬姜味
- 可溶于水或拌入酸奶
- 按每日3包，一盒约10天量

**Best suited for:** 适合蔬菜吃得少、自觉膳食纤维不足的人。

**Limitations:** 正在接受治疗或住院治疗、怀孕的人，请先咨询医生或药剂师。条包开封后请一次用完。

**Say to the customer:** “这是菊粉膳食纤维粉，柠檬姜味。每天3包约有10克纤维，溶在水里或拌酸奶都行。一盒大约10天量。它是食品，不是药品。”

**Dose / how to use (`dose`):** 每日3包，溶于水或拌入食物 — 一盒约10天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 菊粉纖維（30包）

**Name:** 藥日本堂 nu 菊粉纖維（30包）

**What it does:** 為蔬菜吃得不夠的人：以菊粉為基礎，每天輕鬆補充約10g膳食纖維，糖質為0。檸檬薑味，溶入水裡或拌入優格即可。

**Why it is good:** 藥日本堂「nu」系列產品，把膳食纖維做成好喝的條包，方便每天堅持。

**Key features:**

- 每日3包，約10g膳食纖維、糖質0g
- 檸檬薑味
- 可溶於水或拌入優格
- 按每日3包，一盒約10天量

**Best suited for:** 適合蔬菜吃得少、自覺膳食纖維不足的人。

**Limitations:** 正在接受治療或住院治療、懷孕的人，請先諮詢醫生或藥劑師。條包開封後請一次用完。

**Say to the customer:** “這是菊粉膳食纖維粉，檸檬薑味。每天3包約有10克纖維，溶在水裡或拌優格都行。一盒大約10天量。它是食品，不是藥品。”

**Dose / how to use (`dose`):** 每日3包，溶於水或拌入食物 — 一盒約10天量。

##### Japanese (日本語) (`ja`) — イヌリンファイバー INULIN FIBER（NIHONDO nu・30包）

**Name:** イヌリンファイバー INULIN FIBER（NIHONDO nu・30包）

**What it does:** 野菜不足が気になる方に。イヌリン由来の食物繊維を1日約10g、糖質0で手軽に補えるパウダーです。レモンジンジャー味で、水やヨーグルトに混ぜるだけです。

**Why it is good:** 薬日本堂「nu」シリーズの食物繊維スティックです。おいしく手軽に毎日続けられます。

**Key features:**

- 1日3包で食物繊維約10g・糖質0g
- レモンジンジャー味
- 水やヨーグルトに混ぜるだけ
- 1箱は1日3包で約10日分

**Best suited for:** 野菜をあまり食べず、食物繊維が足りていないと感じる方に。

**Limitations:** 治療中・通院中の方、妊娠中の方は、医師・薬剤師に相談してからお使いください。開封したスティックは1包を使い切ってください。

**Say to the customer:** 「こちらはイヌリンの食物繊維パウダーです。レモンジンジャー味で、1日3包で食物繊維約10g。水やヨーグルトに混ぜられます。1箱は約10日分です。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日3包を水や食品に混ぜて（1箱で約10日分）。

### 5.39 錠剤ルミンA－100γ — `lumin-a`

- **Japanese name:** 錠剤ルミンA－100γ
- **English name:** Lumin-A Tablets 100γ (LUMIN-A, 400 tablets)
- **Brand key:** `nagase`
- **Category:** `medicine`
- **Maker:** Nagase Viita ナガセヴィータ
- **Size:** 400錠
- **OTC classification:** 第3類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/lumin-photo.jpg`
- **Official source recorded in the Space:** https://www.kegg.jp/medicus-bin//japic_otc?japic_code=J0601011679
- **Tags:** `effect`
- **Concerns:** 
- **Search keywords (`kw`):** lumin cryptocyanine cell activating wounds burns eczema frostbite ルミン 細胞賦活 伤口 傷口 烧伤 燒傷 湿疹 濕疹 冻伤 凍傷 nagase morita 森田 日邦 medicine 薬

#### Staff-only detail (Japanese)

**What it is:** 第3類医薬品の細胞賦活用薬（錠剤）です。製造販売元はナガセヴィータで、ゼリア新薬工業は販売会社の一つです（JAPICでは他に森田薬品工業・日邦薬品工業も販売会社として記載されています）。有効成分はクリプトシアニンO.A.コンプレックスで、1錠あたり100μg——商品名の「100γ」はこの100マイクログラムを表します。表示では、組織細胞を賦活してその増殖を促し、網内系機能を高め、細小動脈循環を改善すると説明されています。

**Why:** 一般的な滋養強壮剤ではなく、傷・やけど・湿疹など、承認された特定の効能・効果のための内服薬です。服用は1日1回、空腹時です。

**Features:**

- 有効成分：クリプトシアニンO.A.コンプレックス 1錠中100μg
- 効能・効果：急性化膿性疾患、末梢神経障害、急性・慢性湿疹、一般外傷、火傷、凍傷、汗疱状白癬
- 用法：1日1回、空腹時に水またはお湯で服用
- 3歳以上：1回1錠（効果が現れない場合は2錠まで増量可）
- 400錠入り

**Best for:** 上記の効能・効果に当てはまる方（外傷、火傷、凍傷、湿疹、末梢神経障害など）で、薬剤師または登録販売者に確認された方に。

**Limits / cautions:** 3歳未満には服用させないでください（のどに詰まるおそれがあります）。一般的な滋養強壮剤ではなく、承認された効能・効果は上記のものだけです。妊娠中・妊娠の可能性がある方、医師の治療を受けている方は、服用前に医師・薬剤師・登録販売者に相談してください。傷の分泌物が増えた、食欲不振、発熱が現れた場合は中止して相談してください。約1ヶ月服用しても改善しない場合は中止して相談してください。ご購入前に薬剤師または登録販売者にご相談ください。

#### Also in this product (`SUPPORTS`)

**English:**

- Cryptocyanine O.A. complex 100μg per tablet (the “100γ” in the name) — activates tissue cells and promotes their growth, raises the reticuloendothelial function and improves circulation in the small arteries, supporting the approved conditions such as wounds, burns and eczema

**Simplified Chinese (简体中文):**

- 隐花青素O.A.复合物 每片100μg（名称中的“100γ”）——活化组织细胞并促进其生长，提高网状内皮系统功能，改善小动脉循环，帮助创伤、烧伤、湿疹等已批准的适应症

**Traditional Chinese (繁體中文):**

- 隱花青素O.A.複合物 每錠100μg（名稱中的「100γ」）——活化組織細胞並促進其生長，提高網狀內皮系統功能，改善小動脈循環，幫助創傷、燒傷、濕疹等已核准的適應症

**Japanese (日本語):**

- クリプトシアニンO.A.コンプレックス 1錠中100μg（商品名の「100γ」） — 組織細胞を賦活してその増殖を促し、網内系機能を高め、細小動脈の循環を改善します。傷・やけど・湿疹など承認された症状を支えます

#### Customer text by language

##### English (`en`) — Lumin-A Tablets 100γ (LUMIN-A, 400 tablets)

**Name:** Lumin-A Tablets 100γ (LUMIN-A, 400 tablets)

**What it does:** A cell-activating medicine approved for a specific list of conditions: wounds, burns, frostbite, acute and chronic eczema, peripheral nerve disorders, acute suppurative diseases and dyshidrotic tinea (a blistering type of athlete's foot). It is not a general health tonic.

**Why it is good:** It is an oral medicine approved for a specific list of conditions — including wounds, burns and eczema — not a general health tonic. It is taken only once a day, on an empty stomach.

**Key features:**

- Active ingredient: cryptocyanine O.A. complex 100μg per tablet
- Approved indications: acute suppurative diseases; peripheral nerve disorders; acute and chronic eczema; general wounds; burns; frostbite; dyshidrotic tinea (a blistering type of athlete's foot)
- Dosage: once daily, on an empty stomach, with warm or cold water
- Age 3 and over: 1 tablet per dose (may increase to 2 tablets if no effect appears)
- 400 tablets

**Best suited for:** Customers whose situation matches the approved indications above — for example wounds, burns, frostbite, eczema or peripheral nerve disorders — and who have checked with the pharmacist or a registered seller.

**Limitations:** Do NOT give to children under 3 (choking risk). This is not a general health tonic — it is approved only for the indications listed. Consult a doctor, pharmacist or registered seller BEFORE use if pregnant or possibly pregnant, or under a doctor's treatment. Stop and consult if wound discharge increases, appetite is lost, or fever appears. If there is no improvement after about 1 month, stop and consult. Please ask the pharmacist or a registered seller before purchase.

**Say to the customer:** “This is Lumin-A, a cell-activating medicine. Its label approves it for wounds, burns, eczema and similar conditions. You take one tablet once a day on an empty stomach. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Take once a day, on an empty stomach, with water or warm water. Age 3 and over: 1 tablet per dose (you may increase to 2 tablets if no effect appears). Under 3: do not use.

##### Simplified Chinese (简体中文) (`sc`) — Lumin-A 锭剂 100γ（400片）

**Name:** Lumin-A 锭剂 100γ（400片）

**What it does:** 针对已批准的特定适应症的细胞赋活药：一般创伤、烧伤、冻伤、急性和慢性湿疹、末梢神经障碍、急性化脓性疾病、汗疱性足癣。它不是一般的保健滋补品。

**Why it is good:** 这是针对标签所列特定适应症（包括伤口、烧伤、湿疹等）的口服药，并非一般的保健滋补品。每日只需服用1次，且需空腹服用。

**Key features:**

- 有效成分：每片含隐花青素O.A.复合物100μg
- 批准适应症：急性化脓性疾病；末梢神经障碍；急性和慢性湿疹；一般创伤；烧伤；冻伤；汗疱性足癣（起水疱型的脚气）
- 用法：每日1次，空腹时以温水或冷水送服
- 3岁以上：每次1片（无效果时可增至2片）
- 400片

**Best suited for:** 情况符合上述批准适应症的顾客——例如创伤、烧伤、冻伤、湿疹或末梢神经障碍——并已向药剂师或登录贩卖者确认的顾客。

**Limitations:** 3岁以下儿童禁止服用（有噎住的风险）。本品不是一般的保健滋补品，仅适用于所列适应症。怀孕或可能怀孕、正在接受医生治疗的人，服用前请咨询医生、药剂师或登录贩卖者。服用后如伤口分泌物增多、食欲不振或发烧，请停用并咨询。服用约1个月仍无改善，请停用并咨询。购买前请咨询药剂师或登录贩卖者。

**Say to the customer:** “这是Lumin-A，一种细胞赋活药。标签批准用于伤口、烧伤、湿疹等情况。每天空腹服用1次，每次1片。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 每日1次，空腹时以水或温水送服。3岁以上：每次1片（无效果时可增至2片）。3岁以下请勿服用。

##### Traditional Chinese (繁體中文) (`tc`) — Lumin-A 錠劑 100γ（400錠）

**Name:** Lumin-A 錠劑 100γ（400錠）

**What it does:** 針對已核准的特定適應症的細胞賦活藥：一般創傷、燒傷、凍傷、急性和慢性濕疹、末梢神經障礙、急性化膿性疾病、汗皰性足癬。它不是一般的保健滋補品。

**Why it is good:** 這是針對標籤所列特定適應症（包括傷口、燒傷、濕疹等）的口服藥，並非一般的保健滋補品。每日只需服用1次，且需空腹服用。

**Key features:**

- 有效成分：每錠含隱花青素O.A.複合物100μg
- 核准適應症：急性化膿性疾病；末梢神經障礙；急性和慢性濕疹；一般創傷；燒傷；凍傷；汗皰性足癬（起水疱型的香港腳）
- 用法：每日1次，空腹時以溫水或冷水送服
- 3歲以上：每次1錠（無效果時可增至2錠）
- 400錠

**Best suited for:** 情況符合上述核准適應症的顧客——例如創傷、燒傷、凍傷、濕疹或末梢神經障礙——並已向藥劑師或登錄販賣者確認的顧客。

**Limitations:** 3歲以下兒童禁止服用（有噎住的風險）。本品不是一般的保健滋補品，僅適用於所列適應症。懷孕或可能懷孕、正在接受醫生治療的人，服用前請諮詢醫生、藥劑師或登錄販賣者。服用後如傷口分泌物增多、食慾不振或發燒，請停用並諮詢。服用約1個月仍無改善，請停用並諮詢。購買前請諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是Lumin-A，一種細胞賦活藥。標籤核准用於傷口、燒傷、濕疹等情況。每天空腹服用1次，每次1錠。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 每日1次，空腹時以水或溫水送服。3歲以上：每次1片（無效果時可增至2片）。3歲以下請勿服用。

##### Japanese (日本語) (`ja`) — 錠剤ルミンA－100γ（400錠）

**Name:** 錠剤ルミンA－100γ（400錠）

**What it does:** 承認された特定の症状のための細胞賦活のお薬です。対象は、一般外傷、火傷、凍傷、急性・慢性湿疹、末梢神経障害、急性化膿性疾患、汗疱状白癬です。一般的な滋養強壮剤ではありません。

**Why it is good:** 一般的な滋養強壮剤ではなく、傷・やけど・湿疹など、承認された特定の効能・効果のための内服薬です。服用は1日1回、空腹時です。

**Key features:**

- 有効成分：クリプトシアニンO.A.コンプレックス 1錠中100μg
- 効能・効果：急性化膿性疾患、末梢神経障害、急性・慢性湿疹、一般外傷、火傷、凍傷、汗疱状白癬
- 用法：1日1回、空腹時に水またはお湯で服用
- 3歳以上：1回1錠（効果が現れない場合は2錠まで増量可）
- 400錠入り

**Best suited for:** 上記の効能・効果に当てはまる方（外傷、火傷、凍傷、湿疹、末梢神経障害など）で、薬剤師または登録販売者に確認された方に。

**Limitations:** 3歳未満には服用させないでください（のどに詰まるおそれがあります）。一般的な滋養強壮剤ではなく、承認された効能・効果は上記のものだけです。妊娠中・妊娠の可能性がある方、医師の治療を受けている方は、服用前に医師・薬剤師・登録販売者に相談してください。傷の分泌物が増えた、食欲不振、発熱が現れた場合は中止して相談してください。約1ヶ月服用しても改善しない場合は中止して相談してください。ご購入前に薬剤師または登録販売者にご相談ください。

**Say to the customer:** 「こちらはルミンAという細胞賦活用のお薬です。傷ややけど、湿疹などに承認されたお薬で、1日1回、空腹時に1錠飲みます。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 1日1回、空腹時に、水またはお湯で服用します。3歳以上：1回1錠（効果が現れない場合は2錠まで増量できます）。3歳未満には服用させないでください。

### 5.40 ヒアレインS — `hyalein-s`

- **Japanese name:** ヒアレインS
- **English name:** Hyalein S Eye Drops (5mL × 2 bottles)
- **Brand key:** `santen`
- **Category:** `medicine`
- **Maker:** Santen 参天製薬
- **Size:** 5mL×2本
- **OTC classification:** 第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/hyalein-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `eyeCare`
- **Search keywords (`kw`):** hyalein hyaluronic eye drops dry eye contact lens ヒアレイン ヒアルロン酸 参天 參天 santen 眼药水 眼藥水 干眼 乾眼 隐形 隱形 点眼 目薬

#### Staff-only detail (Japanese)

**What it is:** 参天製薬の第2類医薬品の点眼薬です。有効成分は精製ヒアルロン酸ナトリウム0.1％で、医療用と同じ濃度です。目の乾き、異物感（コロコロ・チクチクする感じ）、疲れ、かすみ、ソフト・ハードコンタクトレンズ装着時の不快感の緩和に承認されています。

**Why:** 有効成分は、医療用のドライアイ治療でも使われる保水成分ヒアルロン酸ナトリウムのみです。カラーコンタクトレンズを除き、ソフト・酸素透過性・ハード・使い捨てなど、ほぼすべてのコンタクトレンズ装着中に使えます。

**Features:**

- 有効成分：精製ヒアルロン酸ナトリウム0.1％
- 効能：目の乾き、異物感、疲れ、かすみ、ソフト・ハードコンタクト装着時の不快感の緩和
- 用法：1回1滴、1日5〜6回点眼
- カラーコンタクトレンズ以外、すべてのコンタクトレンズで使用可
- 5mL×2本入り

**Best for:** 目の乾き・コロコロ感・疲れが気になる方、コンタクトレンズ使用者（カラーコンタクト除く）で、症状が表示に当てはまる方に。

**Limits / cautions:** 成分にアレルギーのある方は使用できません。ドライアイ（乾性角結膜炎）、シェーグレン症候群、スティーブンス・ジョンソン症候群、角膜感染症と診断された方は使用できません（医師の治療が必要です）。急な視力低下や強い目の痛みは自己判断せず受診してください。医師の治療を受けている方、薬でアレルギーを起こしたことがある方、口や鼻の乾きや全身症状（発熱、口唇のただれ、のどの痛み、全身の発疹）がある方、緑内障と診断された方は使用前に相談してください。発疹が出た場合、目が赤くなる・かゆい・はれる・痛い・刺激感・目やにが出る場合は中止して相談してください。かすみが改善しない場合、使用後約1週間（1本程度）で症状が改善しない場合は2本目を使う前に相談してください。改善していても2週間を超えて使う場合は相談してください。開封後は早めに使い、濁っているものは使わないでください。容器の先を目やまつ毛に触れさせないでください。ご購入前に薬剤師または登録販売者にご相談ください。

#### Also in this product (`SUPPORTS`)

**English:**

- Purified sodium hyaluronate 0.1% — the same concentration as the prescription version; it holds moisture on the eye's surface, easing dryness, the gritty foreign-body feeling, tiredness and blurred vision

**Simplified Chinese (简体中文):**

- 精制透明质酸钠0.1%——与处方药版本相同的浓度，在眼睛表面保持水分，缓解干涩、沙粒般的异物感、疲劳和视线模糊

**Traditional Chinese (繁體中文):**

- 精製玻尿酸鈉0.1%——與處方藥版本相同的濃度，在眼睛表面保持水分，緩解乾澀、沙粒般的異物感、疲勞和視線模糊

**Japanese (日本語):**

- 精製ヒアルロン酸ナトリウム0.1％ — 医療用と同じ濃度です。目の表面に水分を保ち、乾き・コロコロする異物感・疲れ・かすみをやわらげます

#### Customer text by language

##### English (`en`) — Hyalein S Eye Drops (5mL × 2 bottles)

**Name:** Hyalein S Eye Drops (5mL × 2 bottles)

**What it does:** Moisture for dry eyes, at the same concentration as the prescription version: sodium hyaluronate 0.1% holds water on the eye's surface, easing dryness, the gritty foreign-body feeling, tiredness, blurred vision and discomfort while wearing contact lenses.

**Why it is good:** Its single active ingredient is the water-retaining hyaluronate used in prescription dry-eye care. It can be used with almost all contact lenses — soft, oxygen-permeable, hard and disposable — only colour contact lenses are excluded.

**Key features:**

- Active ingredient: purified sodium hyaluronate 0.1%
- Indications: eye dryness, foreign-body feeling, tiredness, blurred vision, discomfort with soft or hard contact lenses
- Dosage: 1 drop, 5–6 times a day
- Usable with all contact lens types EXCEPT colour contact lenses
- 5mL × 2 bottles

**Best suited for:** Customers with dry, gritty or tired eyes, including contact-lens wearers (except colour lenses), whose symptoms match the label.

**Limitations:** Do NOT use if allergic to the ingredients. Do NOT use if diagnosed with dry eye disease, Sjögren's syndrome, Stevens-Johnson syndrome or a corneal infection — these need a doctor's care. Do not self-treat sudden vision loss or severe eye pain — see a doctor. Consult first if under a doctor's treatment, if you have a drug-allergy history, dry mouth/nose or body-wide symptoms (fever, lip sores, sore throat, widespread rash), or if diagnosed with glaucoma. Stop and consult if a rash occurs, or the eyes become red, itchy, swollen, painful, irritated or produce discharge; if blur does not improve; or if symptoms do not improve after about 1 week (roughly one bottle) — consult before starting the second bottle. Consult if using beyond 2 weeks even when improving. Use promptly after opening, do not use if cloudy, and do not let the tip touch the eye or lashes. Please ask the pharmacist or a registered seller before purchase.

**Say to the customer:** “These are Hyalein S drops, with hyaluronic acid 0.1% — the same concentration as the prescription one — for dry and tired eyes. One drop, five or six times a day. You can use them with contact lenses, except colour lenses. Please ask our pharmacist first.”

**Dose / how to use (`dose`):** Use 1 drop in each eye, 5–6 times a day. It can be used with soft, hard and disposable contact lenses — but not with colour contact lenses.

##### Simplified Chinese (简体中文) (`sc`) — Hyalein S 参天眼药水（5mL×2瓶）

**Name:** Hyalein S 参天眼药水（5mL×2瓶）

**What it does:** 为干涩的眼睛补充水分，浓度与处方药版本相同：透明质酸钠0.1%在眼睛表面保持水分，缓解干涩、沙粒般的异物感、疲劳、视线模糊，以及佩戴隐形眼镜时的不适。

**Why it is good:** 单一有效成分即为处方干眼护理中使用的保水性透明质酸钠。除彩色隐形眼镜外，几乎所有隐形眼镜——软性、透氧硬性、硬性、抛弃型——佩戴时均可使用。

**Key features:**

- 有效成分：精制透明质酸钠0.1%
- 适应症：眼睛干涩、异物感、眼疲劳、视线模糊、佩戴软性或硬性隐形眼镜时的不适
- 用法：每次1滴，每日5–6次
- 除彩色隐形眼镜外，所有隐形眼镜类型均可使用
- 5mL×2瓶

**Best suited for:** 眼睛干涩、有沙粒感或疲劳的顾客，包括隐形眼镜佩戴者（彩色隐形眼镜除外），且症状与标签相符者。

**Limitations:** 对成分过敏者禁止使用。已确诊干眼症、干燥综合征、史蒂文斯-约翰逊综合征或角膜感染者禁止使用——这些情况需要医生诊治。突发视力下降或剧烈眼痛请勿自行处理，应就医。使用前请先咨询的情形：正在接受医生治疗、有药物过敏史、口鼻干燥或伴有全身症状（发烧、口唇溃疡、咽喉痛、全身皮疹）、已确诊青光眼。出现皮疹，或眼睛发红、发痒、肿胀、疼痛、刺激、有分泌物时请停用并咨询；视线模糊无改善时请停用并咨询；约1周（约1瓶）症状无改善时，请在开始使用第2瓶前咨询；即使有所改善，使用超过2周时也请咨询。开封后请尽快使用，液体浑浊时请勿使用，滴嘴不要接触眼睛或睫毛。购买前请咨询药剂师或登录贩卖者。

**Say to the customer:** “这是Hyalein S眼药水。含0.1%透明质酸，与处方药同浓度，针对干眼和眼疲劳。每次1滴，每天5到6次。隐形眼镜可以佩戴使用，但彩色隐形眼镜不行。购买前请先咨询药剂师。”

**Dose / how to use (`dose`):** 每次1滴，每日5–6次。佩戴软性、硬性和抛弃型隐形眼镜时可以使用，但彩色隐形眼镜不可。

##### Traditional Chinese (繁體中文) (`tc`) — Hyalein S 參天眼藥水（5mL×2瓶）

**Name:** Hyalein S 參天眼藥水（5mL×2瓶）

**What it does:** 為乾澀的眼睛補充水分，濃度與處方藥版本相同：玻尿酸鈉0.1%在眼睛表面保持水分，緩解乾澀、沙粒般的異物感、疲勞、視線模糊，以及配戴隱形眼鏡時的不適。

**Why it is good:** 單一有效成分即為處方乾眼護理中使用的保水性玻尿酸鈉。除彩色隱形眼鏡外，幾乎所有隱形眼鏡——軟性、透氧硬性、硬性、拋棄型——配戴時均可使用。

**Key features:**

- 有效成分：精製玻尿酸鈉0.1%
- 適應症：眼睛乾澀、異物感、眼疲勞、視線模糊、配戴軟性或硬性隱形眼鏡時的不適
- 用法：每次1滴，每日5–6次
- 除彩色隱形眼鏡外，所有隱形眼鏡類型均可使用
- 5mL×2瓶

**Best suited for:** 眼睛乾澀、有沙粒感或疲勞的顧客，包括隱形眼鏡配戴者（彩色隱形眼鏡除外），且症狀與標籤相符者。

**Limitations:** 對成分過敏者禁止使用。已確診乾眼症、乾燥症候群、史蒂文斯-約翰遜症候群或角膜感染者禁止使用——這些情況需要醫生診治。突發視力下降或劇烈眼痛請勿自行處理，應就醫。使用前請先諮詢的情形：正在接受醫生治療、有藥物過敏史、口鼻乾燥或伴有全身症狀（發燒、口唇潰瘍、咽喉痛、全身皮疹）、已確診青光眼。出現皮疹，或眼睛發紅、發癢、腫脹、疼痛、刺激、有分泌物時請停用並諮詢；視線模糊無改善時請停用並諮詢；約1週（約1瓶）症狀無改善時，請在開始使用第2瓶前諮詢；即使有所改善，使用超過2週時也請諮詢。開封後請盡快使用，液體混濁時請勿使用，滴嘴不要接觸眼睛或睫毛。購買前請諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是Hyalein S眼藥水。含0.1%玻尿酸，與處方藥同濃度，針對乾眼和眼疲勞。每次1滴，每天5到6次。隱形眼鏡可以配戴使用，但彩色隱形眼鏡不行。購買前請先諮詢藥劑師。”

**Dose / how to use (`dose`):** 每次1滴，每日5–6次。配戴軟性、硬性和拋棄型隱形眼鏡時可以使用，但彩色隱形眼鏡不可。

##### Japanese (日本語) (`ja`) — ヒアレインS（5mL×2本）

**Name:** ヒアレインS（5mL×2本）

**What it does:** 目の乾きに、医療用と同じ濃度のうるおいを。ヒアルロン酸ナトリウム0.1％が目の表面に水分を保ち、乾き・コロコロする異物感・疲れ・かすみ、コンタクトレンズ装着時の不快感をやわらげます。

**Why it is good:** 有効成分は、医療用のドライアイ治療でも使われる保水成分ヒアルロン酸ナトリウムのみです。カラーコンタクトレンズを除き、ソフト・酸素透過性・ハード・使い捨てなど、ほぼすべてのコンタクトレンズ装着中に使えます。

**Key features:**

- 有効成分：精製ヒアルロン酸ナトリウム0.1％
- 効能：目の乾き、異物感、疲れ、かすみ、ソフト・ハードコンタクト装着時の不快感の緩和
- 用法：1回1滴、1日5〜6回点眼
- カラーコンタクトレンズ以外、すべてのコンタクトレンズで使用可
- 5mL×2本入り

**Best suited for:** 目の乾き・コロコロ感・疲れが気になる方、コンタクトレンズ使用者（カラーコンタクト除く）で、症状が表示に当てはまる方に。

**Limitations:** 成分にアレルギーのある方は使用できません。ドライアイ（乾性角結膜炎）、シェーグレン症候群、スティーブンス・ジョンソン症候群、角膜感染症と診断された方は使用できません（医師の治療が必要です）。急な視力低下や強い目の痛みは自己判断せず受診してください。医師の治療を受けている方、薬でアレルギーを起こしたことがある方、口や鼻の乾きや全身症状（発熱、口唇のただれ、のどの痛み、全身の発疹）がある方、緑内障と診断された方は使用前に相談してください。発疹が出た場合、目が赤くなる・かゆい・はれる・痛い・刺激感・目やにが出る場合は中止して相談してください。かすみが改善しない場合、使用後約1週間（1本程度）で症状が改善しない場合は2本目を使う前に相談してください。改善していても2週間を超えて使う場合は相談してください。開封後は早めに使い、濁っているものは使わないでください。容器の先を目やまつ毛に触れさせないでください。ご購入前に薬剤師または登録販売者にご相談ください。

**Say to the customer:** 「こちらはヒアレインSです。ヒアルロン酸0.1％配合で、医療用と同じ濃度です。目の乾きや疲れに、1回1滴を1日5〜6回。カラーコンタクト以外ならコンタクトをしたまま使えます。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 1回1滴、1日5〜6回点眼します。ソフト・ハード・使い捨てのコンタクトレンズ装着中に使えますが、カラーコンタクトレンズでは使えません。

### 5.41 サンテメディカルプラス12 — `medplus12`

- **Japanese name:** サンテメディカルプラス12
- **English name:** Sante Medical Plus 12 Eye Drops (12mL)
- **Brand key:** `santen`
- **Category:** `medicine`
- **Maker:** Santen 参天製薬
- **Size:** 12mL
- **OTC classification:** 第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/medplus12-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `eyeCare`
- **Search keywords (`kw`):** sante medical plus 12 eyestrain vitamin b12 e サンテ メディカルプラス 参天 參天 眼疲労 眼疲劳 眼疲勞 点眼 目薬 santen red 赤

#### Staff-only detail (Japanese)

**What it is:** 参天製薬の第2類医薬品の点眼薬で、有効成分は12種類。集中作業などによるつらい眼疲労向けです。従来のメディカル12との違い（「プラス」）は、血行促進のための天然型ビタミンE（酢酸d-α-トコフェロール）の追加で、赤い箱が目印です。

**Why:** 見た目が似ているメディカルプラス3製品の中で、この赤い箱は眼疲労が主役のタイプです。追加されたビタミンEが血行を促し、ビタミンB12やネオスチグミンメチル硫酸塩がピント調節を助けます。液の赤色はビタミンB12そのものの色です。

**Features:**

- 有効成分12種類——「プラス」は血行促進の天然型ビタミンE（酢酸d-α-トコフェロール）0.025％
- ビタミンB12（シアノコバラミン）0.02％、ネオスチグミンメチル硫酸塩0.005％、コンドロイチン硫酸エステルナトリウム0.5％
- その他：ビタミンB6 0.05％、L-アスパラギン酸カリウム0.5％、タウリン0.5％、クロルフェニラミンマレイン酸塩0.03％、イプシロン-アミノカプロン酸1.0％、グリチルリチン酸二カリウム0.25％、硫酸亜鉛水和物0.05％、テトラヒドロゾリン塩酸塩0.05％
- 効能：眼疲労、結膜充血、かすみ目（目やにの多いときなど）、目のかゆみ、眼病予防（水泳のあと、ほこりや汗が目に入ったときなど）、眼瞼炎（まぶたのただれ）、紫外線その他の光線による眼炎（雪目など）、ハードコンタクトレンズ装着時の不快感
- 用法：1回1〜3滴、1日5〜6回点眼
- 12mL

**Best for:** デスクワークや画面作業で眼疲労が強く、表示の効能に当てはまる方に。メディカルプラスシリーズの「赤い箱」です。

**Limits / cautions:** ソフトコンタクトレンズ装着中は使用しないでください（ハードは可）。医師の治療を受けている方、薬でアレルギーを起こしたことがある方、激しい目の痛みがある方、緑内障と診断された方は使用前に相談してください。皮膚に発疹・発赤・かゆみが出た場合、目が赤くなる・かゆい・はれる・しみる場合は中止して相談してください。かすみが改善しない場合、5〜6日使っても改善しない場合は中止して相談してください。使いすぎは異常なまぶしさや充血の悪化につながることがあります。赤い色はビタミンB12によるもので、衣服についたら早めに水で洗ってください。ご購入前に薬剤師または登録販売者にご相談ください。

#### Also in this product (`SUPPORTS`)

**English:**

- Natural vitamin E (d-α-tocopherol acetate) 0.025% — the “Plus” ingredient; it promotes blood flow around the eyes
- Vitamin B12 (cyanocobalamin) 0.02% — helps tired eyes recover; the red colour of the liquid is this vitamin itself
- Neostigmine methylsulfate 0.005% — helps the eye adjust its focus
- Chondroitin sulfate sodium 0.5% — supports the cornea and helps the eye's surface hold moisture
- Vitamin B6 0.05% — supports the normal metabolism of the eye tissues
- Potassium L-aspartate 0.5% — an amino-acid salt that supports recovery from eyestrain
- Taurine 0.5% — an amino acid that supports the eye tissues' metabolism and recovery from tiredness
- Chlorpheniramine maleate 0.03% — eases eye itch by blocking histamine
- Epsilon-aminocaproic acid 1.0% — calms inflammation in the eyes
- Dipotassium glycyrrhizate 0.25% — a liquorice-derived ingredient that calms inflammation in the eyes
- Zinc sulfate hydrate 0.05% — helps tighten and calm the eye's surface, easing irritation
- Tetrahydrozoline HCl 0.05% — reduces redness of the conjunctiva

**Simplified Chinese (简体中文):**

- 天然型维生素E（d-α-生育酚乙酸酯）0.025%——“Plus”成分，促进眼部周围的血液循环
- 维生素B12（氰钴胺）0.02%——帮助疲劳的眼睛恢复；药液的红色就是这种维生素本身的颜色
- 甲基硫酸新斯的明0.005%——帮助眼睛调节焦点
- 硫酸软骨素钠0.5%——帮助角膜，并让眼部表面保持湿润
- 维生素B6 0.05%——帮助眼部组织的正常代谢
- L-天冬氨酸钾0.5%——氨基酸盐，帮助眼疲劳恢复
- 牛磺酸0.5%——一种氨基酸，帮助眼部组织的代谢和疲劳恢复
- 马来酸氯苯那敏0.03%——阻断组胺，缓解眼痒
- ε-氨基己酸1.0%——镇静眼部炎症
- 甘草酸二钾0.25%——甘草来源的成分，镇静眼部炎症
- 硫酸锌水合物0.05%——帮助收紧、镇静眼部表面，缓解刺激感
- 盐酸四氢唑啉0.05%——减轻结膜充血

**Traditional Chinese (繁體中文):**

- 天然型維生素E（d-α-生育酚乙酸酯）0.025%——「Plus」成分，促進眼部周圍的血液循環
- 維生素B12（氰鈷胺）0.02%——幫助疲勞的眼睛恢復；藥液的紅色就是這種維生素本身的顏色
- 甲基硫酸新斯的明0.005%——幫助眼睛調節焦點
- 硫酸軟骨素鈉0.5%——幫助角膜，並讓眼部表面保持濕潤
- 維生素B6 0.05%——幫助眼部組織的正常代謝
- L-天冬氨酸鉀0.5%——氨基酸鹽，幫助眼疲勞恢復
- 牛磺酸0.5%——一種氨基酸，幫助眼部組織的代謝和疲勞恢復
- 馬來酸氯苯那敏0.03%——阻斷組胺，緩解眼癢
- ε-氨基己酸1.0%——鎮靜眼部炎症
- 甘草酸二鉀0.25%——甘草來源的成分，鎮靜眼部炎症
- 硫酸鋅水合物0.05%——幫助收緊、鎮靜眼部表面，緩解刺激感
- 鹽酸四氫唑啉0.05%——減輕結膜充血

**Japanese (日本語):**

- 天然型ビタミンE（酢酸d-α-トコフェロール）0.025％ — 「プラス」の成分で、目のまわりの血行を促します
- ビタミンB12（シアノコバラミン）0.02％ — 疲れた目の回復を助けます。液の赤い色はこのビタミンそのものの色です
- ネオスチグミンメチル硫酸塩0.005％ — 目のピント調節を助けます
- コンドロイチン硫酸エステルナトリウム0.5％ — 角膜を支え、目の表面のうるおいを保ちます
- ビタミンB6 0.05％ — 目の組織の正常な代謝を支えます
- L-アスパラギン酸カリウム0.5％ — 眼疲労からの回復を支えるアミノ酸塩です
- タウリン0.5％ — 目の組織の代謝と、疲れからの回復を支えるアミノ酸です
- クロルフェニラミンマレイン酸塩0.03％ — ヒスタミンを抑えて目のかゆみをやわらげます
- イプシロン-アミノカプロン酸1.0％ — 目の炎症を鎮めます
- グリチルリチン酸二カリウム0.25％ — 甘草由来の成分で、目の炎症を鎮めます
- 硫酸亜鉛水和物0.05％ — 目の表面を引きしめて整え、刺激感をやわらげます
- テトラヒドロゾリン塩酸塩0.05％ — 結膜の充血を抑えます

#### Customer text by language

##### English (`en`) — Sante Medical Plus 12 Eye Drops (12mL)

**Name:** Sante Medical Plus 12 Eye Drops (12mL)

**What it does:** For stubborn eyestrain from concentrated desk and screen work: 12 active ingredients led by vitamin E to promote blood flow, with vitamin B12 and a focus-adjustment ingredient — this is the red box of the Medical Plus series.

**Why it is good:** Among the three look-alike Medical Plus boxes, this red one is the eyestrain-focused type: the added vitamin E promotes blood circulation, alongside vitamin B12 and neostigmine methylsulfate, which support focus adjustment. The liquid is red because of the vitamin B12 itself.

**Key features:**

- 12 active ingredients — the “Plus”: natural vitamin E (d-α-tocopherol acetate) 0.025% for blood-flow promotion
- Vitamin B12 (cyanocobalamin) 0.02%; neostigmine methylsulfate 0.005%; chondroitin sulfate sodium 0.5%
- Also: vitamin B6 0.05%, potassium L-aspartate 0.5%, taurine 0.5%, chlorpheniramine maleate 0.03%, epsilon-aminocaproic acid 1.0%, dipotassium glycyrrhizate 0.25%, zinc sulfate hydrate 0.05%, tetrahydrozoline HCl 0.05%
- Indications: eyestrain; conjunctival redness; blurred vision (e.g. with much discharge); eye itch; eye-disease prevention (after swimming, when dust/sweat gets in); blepharitis (sore eyelids); eye inflammation from UV/other rays (snow blindness); discomfort while wearing hard contact lenses
- Dosage: 1–3 drops, 5–6 times a day
- 12mL

**Best suited for:** Customers with heavy eyestrain from desk or screen work whose symptoms match the label — the red box of the Medical Plus series.

**Limitations:** Do NOT use while wearing SOFT contact lenses (hard lenses are OK). Consult first if under a doctor's treatment, with a drug-allergy history, with severe eye pain, or diagnosed with glaucoma. Stop and consult if skin rash, redness or itch appears, or the eyes become red, itchy, swollen or stinging; if blur does not improve; or if there is no improvement after 5–6 days. Overuse can cause abnormal glare or worsen redness. The red colour is the vitamin B12 itself — if it stains clothing, wash with water promptly. Please ask the pharmacist or a registered seller before purchase.

**Say to the customer:** “This is Sante Medical Plus 12 — the red box. It is for strong eyestrain, and the 'plus' is vitamin E, which helps blood flow around the eyes. One to three drops, five or six times a day. Please do not use it with soft contact lenses, and please ask our pharmacist first.”

**Dose / how to use (`dose`):** Use 1–3 drops in each eye, 5–6 times a day. Do not use while wearing soft contact lenses.

##### Simplified Chinese (简体中文) (`sc`) — 参天 Medical Plus 12 眼药水（12mL）

**Name:** 参天 Medical Plus 12 眼药水（12mL）

**What it does:** 针对伏案和屏幕工作引起的顽固眼疲劳：以促进血流的维生素E为核心，配合维生素B12和焦点调节成分，共12种有效成分——这是Medical Plus系列的红色包装。

**Why it is good:** 在外观相似的三款Medical Plus中，这款红色的是眼疲劳主打型：添加的维生素E促进眼部血液循环，并配合维生素B12和甲基硫酸新斯的明调节焦点。药液的红色来自维生素B12本身。

**Key features:**

- 12种有效成分——“Plus”成分：天然型维生素E（d-α-生育酚乙酸酯）0.025%，促进血流
- 维生素B12（氰钴胺）0.02%；甲基硫酸新斯的明0.005%；硫酸软骨素钠0.5%
- 其他成分：维生素B6 0.05%、L-天冬氨酸钾0.5%、牛磺酸0.5%、马来酸氯苯那敏0.03%、ε-氨基己酸1.0%、甘草酸二钾0.25%、硫酸锌水合物0.05%、盐酸四氢唑啉0.05%
- 适应症：眼疲劳；结膜充血；视线模糊（如分泌物多时）；眼痒；预防眼病（游泳后、灰尘汗水进入眼睛时）；睑缘炎（眼睑溃烂）；紫外线等引起的眼部炎症（雪盲）；佩戴硬性隐形眼镜时的不适
- 用法：每次1–3滴，每日5–6次
- 12mL

**Best suited for:** 因伏案或屏幕工作导致眼疲劳严重、且符合标签适应症的顾客——即Medical Plus系列的红色包装。

**Limitations:** 佩戴软性隐形眼镜时禁止使用（硬性隐形眼镜可以）。使用前请先咨询的情形：正在接受治疗、有药物过敏史、眼部剧烈疼痛、已确诊青光眼。出现皮肤皮疹、发红、发痒，或眼睛发红、发痒、肿胀、刺痛时请停用并咨询；视线模糊无改善时请停用并咨询；5–6天无改善时请停用并咨询。过度使用可能导致异常畏光或充血加重。药液红色来自维生素B12，沾到衣物请立即用水清洗。购买前请咨询药剂师或登录贩卖者。

**Say to the customer:** “这是参天Medical Plus 12，红色包装。针对严重眼疲劳，‘Plus’是促进眼部血流的维生素E。每次1到3滴，每天5到6次。软性隐形眼镜佩戴时不能用，购买前请先咨询药剂师。”

**Dose / how to use (`dose`):** 每次1–3滴，每日5–6次。佩戴软性隐形眼镜时请勿使用。

##### Traditional Chinese (繁體中文) (`tc`) — 參天 Medical Plus 12 眼藥水（12mL）

**Name:** 參天 Medical Plus 12 眼藥水（12mL）

**What it does:** 針對伏案和螢幕工作引起的頑固眼疲勞：以促進血流的維生素E為核心，配合維生素B12和焦點調節成分，共12種有效成分——這是Medical Plus系列的紅色包裝。

**Why it is good:** 在外觀相似的三款Medical Plus中，這款紅色的是眼疲勞主打型：添加的維生素E促進眼部血液循環，並配合維生素B12和甲基硫酸新斯的明調節焦點。藥液的紅色來自維生素B12本身。

**Key features:**

- 12種有效成分——「Plus」成分：天然型維生素E（d-α-生育酚乙酸酯）0.025%，促進血流
- 維生素B12（氰鈷胺）0.02%；甲基硫酸新斯的明0.005%；硫酸軟骨素鈉0.5%
- 其他成分：維生素B6 0.05%、L-天冬氨酸鉀0.5%、牛磺酸0.5%、馬來酸氯苯那敏0.03%、ε-氨基己酸1.0%、甘草酸二鉀0.25%、硫酸鋅水合物0.05%、鹽酸四氫唑啉0.05%
- 適應症：眼疲勞；結膜充血；視線模糊（如分泌物多時）；眼癢；預防眼病（游泳後、灰塵汗水進入眼睛時）；瞼緣炎（眼瞼潰爛）；紫外線等引起的眼部炎症（雪盲）；配戴硬性隱形眼鏡時的不適
- 用法：每次1–3滴，每日5–6次
- 12mL

**Best suited for:** 因伏案或螢幕工作導致眼疲勞嚴重、且符合標籤適應症的顧客——即Medical Plus系列的紅色包裝。

**Limitations:** 配戴軟性隱形眼鏡時禁止使用（硬性隱形眼鏡可以）。使用前請先諮詢的情形：正在接受治療、有藥物過敏史、眼部劇烈疼痛、已確診青光眼。出現皮膚皮疹、發紅、發癢，或眼睛發紅、發癢、腫脹、刺痛時請停用並諮詢；視線模糊無改善時請停用並諮詢；5–6天無改善時請停用並諮詢。過度使用可能導致異常畏光或充血加重。藥液紅色來自維生素B12，沾到衣物請立即用水清洗。購買前請諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是參天Medical Plus 12，紅色包裝。針對嚴重眼疲勞，『Plus』是促進眼部血流的維生素E。每次1到3滴，每天5到6次。軟性隱形眼鏡配戴時不能用，購買前請先諮詢藥劑師。”

**Dose / how to use (`dose`):** 每次1–3滴，每日5–6次。配戴軟性隱形眼鏡時請勿使用。

##### Japanese (日本語) (`ja`) — サンテメディカルプラス12（12mL）

**Name:** サンテメディカルプラス12（12mL）

**What it does:** 集中作業や画面作業による、つらい眼疲労のために。血行を促すビタミンEを中心に、ビタミンB12やピント調節成分など有効成分12種類入りで、メディカルプラスシリーズの「赤い箱」です。

**Why it is good:** 見た目が似ているメディカルプラス3製品の中で、この赤い箱は眼疲労が主役のタイプです。追加されたビタミンEが血行を促し、ビタミンB12やネオスチグミンメチル硫酸塩がピント調節を助けます。液の赤色はビタミンB12そのものの色です。

**Key features:**

- 有効成分12種類——「プラス」は血行促進の天然型ビタミンE（酢酸d-α-トコフェロール）0.025％
- ビタミンB12（シアノコバラミン）0.02％、ネオスチグミンメチル硫酸塩0.005％、コンドロイチン硫酸エステルナトリウム0.5％
- その他：ビタミンB6 0.05％、L-アスパラギン酸カリウム0.5％、タウリン0.5％、クロルフェニラミンマレイン酸塩0.03％、イプシロン-アミノカプロン酸1.0％、グリチルリチン酸二カリウム0.25％、硫酸亜鉛水和物0.05％、テトラヒドロゾリン塩酸塩0.05％
- 効能：眼疲労、結膜充血、かすみ目（目やにの多いときなど）、目のかゆみ、眼病予防（水泳のあと、ほこりや汗が目に入ったときなど）、眼瞼炎（まぶたのただれ）、紫外線その他の光線による眼炎（雪目など）、ハードコンタクトレンズ装着時の不快感
- 用法：1回1〜3滴、1日5〜6回点眼
- 12mL

**Best suited for:** デスクワークや画面作業で眼疲労が強く、表示の効能に当てはまる方に。メディカルプラスシリーズの「赤い箱」です。

**Limitations:** ソフトコンタクトレンズ装着中は使用しないでください（ハードは可）。医師の治療を受けている方、薬でアレルギーを起こしたことがある方、激しい目の痛みがある方、緑内障と診断された方は使用前に相談してください。皮膚に発疹・発赤・かゆみが出た場合、目が赤くなる・かゆい・はれる・しみる場合は中止して相談してください。かすみが改善しない場合、5〜6日使っても改善しない場合は中止して相談してください。使いすぎは異常なまぶしさや充血の悪化につながることがあります。赤い色はビタミンB12によるもので、衣服についたら早めに水で洗ってください。ご購入前に薬剤師または登録販売者にご相談ください。

**Say to the customer:** 「こちらはサンテメディカルプラス12、赤い箱です。つらい眼疲労向けで、『プラス』は血行を促すビタミンEです。1回1〜3滴、1日5〜6回。ソフトコンタクトをしたままでは使えません。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 1回1〜3滴、1日5〜6回点眼します。ソフトコンタクトレンズ装着中は使用しないでください。

### 5.42 サンテメディカルプラス ガードEX — `guard-ex`

- **Japanese name:** サンテメディカルプラス ガードEX
- **English name:** Sante Medical Plus Guard EX Eye Drops (12mL)
- **Brand key:** `santen`
- **Category:** `medicine`
- **Maker:** Santen 参天製薬
- **Size:** 12mL
- **OTC classification:** 第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/guard-ex-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `eyeCare`
- **Search keywords (`kw`):** sante medical plus guard ex allantoin cornea inflammation サンテ メディカルプラス ガード 参天 參天 炎症 角膜 点眼 目薬 santen gold 黄色 黃色

#### Staff-only detail (Japanese)

**What it is:** 参天製薬の第2類医薬品の点眼薬で、有効成分は10種類。乾燥などによるヒリつき・目の炎症が主役です。従来のガードEXとの違い（「プラス」）は、角膜修復のためのアラントインの追加で、金色（黄色）の箱が目印です。

**Why:** 見た目が似ているメディカルプラス3製品の中で、この金色の箱は炎症・乾燥が主役のタイプです。追加されたアラントインが角膜の修復を助け、活性型ビタミンB2（FADナトリウム）やパンテノールも配合されています。使用後に口の中が甘く感じるのは正常な現象です（注意点参照）。

**Features:**

- 有効成分10種類——「プラス」は角膜修復のアラントイン0.3％
- フラビンアデニンジヌクレオチドナトリウム（活性型ビタミンB2）0.05％、コンドロイチン硫酸エステルナトリウム0.5％、パンテノール0.1％
- その他：タウリン0.5％、L-アスパラギン酸カリウム0.5％、ネオスチグミンメチル硫酸塩0.005％、クロルフェニラミンマレイン酸塩0.03％、グリチルリチン酸二カリウム0.25％、テトラヒドロゾリン塩酸塩0.01％
- 効能：紫外線その他の光線による眼炎（雪目など）、眼瞼炎（まぶたのただれ）、眼病予防（水泳のあと、ほこりや汗が目に入ったときなど）、眼疲労、目のかゆみ、かすみ目（目やにの多いときなど）、結膜充血、ハードコンタクトレンズ装着時の不快感
- 用法：1回1〜3滴、1日5〜6回点眼
- 12mL

**Best for:** 目の乾燥によるヒリつきや炎症が主な悩みの方に。メディカルプラスシリーズの「金色の箱」です。

**Limits / cautions:** 【スタッフ注意】参天製薬は本製品の生産を終了しています。在庫限りですので、再入荷の約束はしないでください。ソフトコンタクトレンズ装着中は使用しないでください。医師の治療を受けている方、薬でアレルギーを起こしたことがある方、激しい目の痛みがある方、緑内障と診断された方は使用前に相談してください。皮膚に発疹・発赤・かゆみが出た場合、目が赤くなる・かゆい・はれる・しみる場合は中止して相談してください。かすみが改善しない場合、5〜6日使っても改善しない場合は中止して相談してください。使用後に口の中が甘く感じるのは、グリチルリチン酸が涙の通り道を通って流れるためで、正常な現象です。ご購入前に薬剤師または登録販売者にご相談ください。

#### Also in this product (`SUPPORTS`)

**English:**

- Allantoin 0.3% — supports repair of the cornea, the eye's front surface
- Flavin adenine dinucleotide sodium (activated vitamin B2) 0.05% — vitamin B2 in its active form, supporting the metabolism of the cornea and eye tissue
- Chondroitin sulfate sodium 0.5% — supports the cornea and helps the eye's surface hold moisture
- Panthenol 0.1% — supports the repair and health of the eye's surface tissues
- Taurine 0.5% — an amino acid that supports the eye tissues' metabolism and recovery from tiredness
- Potassium L-aspartate 0.5% — an amino-acid salt that supports recovery from eyestrain
- Neostigmine methylsulfate 0.005% — helps the eye adjust its focus
- Chlorpheniramine maleate 0.03% — eases eye itch by blocking histamine
- Dipotassium glycyrrhizate 0.25% — a liquorice-derived ingredient that calms inflammation in the eyes
- Tetrahydrozoline HCl 0.01% — reduces redness of the conjunctiva

**Simplified Chinese (简体中文):**

- 尿囊素0.3%——帮助修复角膜，也就是眼睛的表面
- 黄素腺嘌呤二核苷酸钠（活性型维生素B2）0.05%——活性形式的维生素B2，帮助角膜和眼部组织的代谢
- 硫酸软骨素钠0.5%——帮助角膜，并让眼部表面保持湿润
- 泛醇0.1%——帮助眼部表面组织的修复和健康
- 牛磺酸0.5%——一种氨基酸，帮助眼部组织的代谢和疲劳恢复
- L-天冬氨酸钾0.5%——氨基酸盐，帮助眼疲劳恢复
- 甲基硫酸新斯的明0.005%——帮助眼睛调节焦点
- 马来酸氯苯那敏0.03%——阻断组胺，缓解眼痒
- 甘草酸二钾0.25%——甘草来源的成分，镇静眼部炎症
- 盐酸四氢唑啉0.01%——减轻结膜充血

**Traditional Chinese (繁體中文):**

- 尿囊素0.3%——幫助修復角膜，也就是眼睛的表面
- 黃素腺嘌呤二核苷酸鈉（活性型維生素B2）0.05%——活性形式的維生素B2，幫助角膜和眼部組織的代謝
- 硫酸軟骨素鈉0.5%——幫助角膜，並讓眼部表面保持濕潤
- 泛醇0.1%——幫助眼部表面組織的修復和健康
- 牛磺酸0.5%——一種氨基酸，幫助眼部組織的代謝和疲勞恢復
- L-天冬氨酸鉀0.5%——氨基酸鹽，幫助眼疲勞恢復
- 甲基硫酸新斯的明0.005%——幫助眼睛調節焦點
- 馬來酸氯苯那敏0.03%——阻斷組胺，緩解眼癢
- 甘草酸二鉀0.25%——甘草來源的成分，鎮靜眼部炎症
- 鹽酸四氫唑啉0.01%——減輕結膜充血

**Japanese (日本語):**

- アラントイン0.3％ — 目の表面である角膜の修復を助けます
- フラビンアデニンジヌクレオチドナトリウム（活性型ビタミンB2）0.05％ — 活性型のビタミンB2で、角膜や目の組織の代謝を支えます
- コンドロイチン硫酸エステルナトリウム0.5％ — 角膜を支え、目の表面のうるおいを保ちます
- パンテノール0.1％ — 目の表面の組織の修復と健康を支えます
- タウリン0.5％ — 目の組織の代謝と、疲れからの回復を支えるアミノ酸です
- L-アスパラギン酸カリウム0.5％ — 眼疲労からの回復を支えるアミノ酸塩です
- ネオスチグミンメチル硫酸塩0.005％ — 目のピント調節を助けます
- クロルフェニラミンマレイン酸塩0.03％ — ヒスタミンを抑えて目のかゆみをやわらげます
- グリチルリチン酸二カリウム0.25％ — 甘草由来の成分で、目の炎症を鎮めます
- テトラヒドロゾリン塩酸塩0.01％ — 結膜の充血を抑えます

#### Customer text by language

##### English (`en`) — Sante Medical Plus Guard EX Eye Drops (12mL)

**Name:** Sante Medical Plus Guard EX Eye Drops (12mL)

**What it does:** For eyes that sting and feel inflamed from dryness: 10 active ingredients led by allantoin, which supports corneal repair — this is the gold box of the Medical Plus series. (A sweet taste in the mouth after use is normal.)

**Why it is good:** Among the three look-alike Medical Plus boxes, this gold one is the inflammation-and-dryness type: the added allantoin supports corneal repair, with activated vitamin B2 (FAD sodium) and panthenol alongside. A sweet taste in the mouth after use is normal (see Limitations).

**Key features:**

- 10 active ingredients — the “Plus”: allantoin 0.3% for corneal repair
- Flavin adenine dinucleotide sodium (activated vitamin B2) 0.05%; chondroitin sulfate sodium 0.5%; panthenol 0.1%
- Also: taurine 0.5%, potassium L-aspartate 0.5%, neostigmine methylsulfate 0.005%, chlorpheniramine maleate 0.03%, dipotassium glycyrrhizate 0.25%, tetrahydrozoline HCl 0.01%
- Indications: eye inflammation from UV/other rays (snow blindness); blepharitis (sore eyelids); eye-disease prevention (after swimming, dust/sweat); eyestrain; eye itch; blurred vision (with much discharge); conjunctival redness; discomfort while wearing hard contact lenses
- Dosage: 1–3 drops, 5–6 times a day
- 12mL

**Best suited for:** Customers whose main complaint is stinging or inflammation from dry eyes — the gold box of the Medical Plus series.

**Limitations:** STAFF NOTE: Santen has DISCONTINUED production of this product — it is shelf stock only, so please do not promise restocks. Do NOT use while wearing soft contact lenses. Consult first if under a doctor's treatment, with a drug-allergy history, with severe eye pain, or diagnosed with glaucoma. Stop and consult if skin rash, redness or itch appears, or the eyes become red, itchy, swollen or stinging; if blur does not improve; or if there is no improvement after 5–6 days. A sweet taste in the mouth after use is the glycyrrhizinate draining through the tear duct — this is normal. Please ask the pharmacist or a registered seller before purchase.

**Say to the customer:** “This is Sante Medical Plus Guard EX — the gold box. It is for stinging and inflammation from dry eyes, and the 'plus' is allantoin, which helps repair the cornea. One to three drops, five or six times a day. Please do not use it with soft contact lenses, and please ask our pharmacist first.”

**Dose / how to use (`dose`):** Use 1–3 drops in each eye, 5–6 times a day. Do not use while wearing soft contact lenses.

##### Simplified Chinese (简体中文) (`sc`) — 参天 Medical Plus Guard EX 眼药水（12mL）

**Name:** 参天 Medical Plus Guard EX 眼药水（12mL）

**What it does:** 针对干燥引起的眼睛刺痛和炎症：以帮助修复角膜的尿囊素为核心，共10种有效成分——这是Medical Plus系列的金色包装。（使用后口中感到甜味属正常现象。）

**Why it is good:** 在外观相似的三款Medical Plus中，这款金色的是炎症・干燥主打型：添加的尿囊素帮助修复角膜，并配合活性型维生素B2（FAD钠）和泛醇。使用后口中感到甜味属正常现象（见注意事项）。

**Key features:**

- 10种有效成分——“Plus”成分：尿囊素0.3%，帮助修复角膜
- 黄素腺嘌呤二核苷酸钠（活性型维生素B2）0.05%；硫酸软骨素钠0.5%；泛醇0.1%
- 其他成分：牛磺酸0.5%、L-天冬氨酸钾0.5%、甲基硫酸新斯的明0.005%、马来酸氯苯那敏0.03%、甘草酸二钾0.25%、盐酸四氢唑啉0.01%
- 适应症：紫外线等引起的眼部炎症（雪盲）；睑缘炎（眼睑溃烂）；预防眼病（游泳后、灰尘汗水进入眼睛时）；眼疲劳；眼痒；视线模糊（分泌物多时）；结膜充血；佩戴硬性隐形眼镜时的不适
- 用法：每次1–3滴，每日5–6次
- 12mL

**Best suited for:** 主要困扰为眼睛干燥引起的刺痛或炎症的顾客——即Medical Plus系列的金色包装。

**Limitations:** 员工注意：参天已停止生产本产品——仅售现有库存，请勿向顾客承诺会补货。佩戴软性隐形眼镜时禁止使用。使用前请先咨询的情形：正在接受治疗、有药物过敏史、眼部剧烈疼痛、已确诊青光眼。出现皮肤皮疹、发红、发痒，或眼睛发红、发痒、肿胀、刺痛时请停用并咨询；视线模糊无改善时请停用并咨询；5–6天无改善时请停用并咨询。使用后口中感到甜味，是甘草酸盐经泪管流入口腔所致，属正常现象。购买前请咨询药剂师或登录贩卖者。

**Say to the customer:** “这是参天Medical Plus Guard EX，金色包装。针对干燥引起的刺痛和眼部炎症，‘Plus’是帮助修复角膜的尿囊素。每次1到3滴，每天5到6次。软性隐形眼镜佩戴时不能用，购买前请先咨询药剂师。”

**Dose / how to use (`dose`):** 每次1–3滴，每日5–6次。佩戴软性隐形眼镜时请勿使用。

##### Traditional Chinese (繁體中文) (`tc`) — 參天 Medical Plus Guard EX 眼藥水（12mL）

**Name:** 參天 Medical Plus Guard EX 眼藥水（12mL）

**What it does:** 針對乾燥引起的眼睛刺痛和炎症：以幫助修復角膜的尿囊素為核心，共10種有效成分——這是Medical Plus系列的金色包裝。（使用後口中感到甜味屬正常現象。）

**Why it is good:** 在外觀相似的三款Medical Plus中，這款金色的是炎症・乾燥主打型：添加的尿囊素幫助修復角膜，並配合活性型維生素B2（FAD鈉）和泛醇。使用後口中感到甜味屬正常現象（見注意事項）。

**Key features:**

- 10種有效成分——「Plus」成分：尿囊素0.3%，幫助修復角膜
- 黃素腺嘌呤二核苷酸鈉（活性型維生素B2）0.05%；硫酸軟骨素鈉0.5%；泛醇0.1%
- 其他成分：牛磺酸0.5%、L-天冬氨酸鉀0.5%、甲基硫酸新斯的明0.005%、馬來酸氯苯那敏0.03%、甘草酸二鉀0.25%、鹽酸四氫唑啉0.01%
- 適應症：紫外線等引起的眼部炎症（雪盲）；瞼緣炎（眼瞼潰爛）；預防眼病（游泳後、灰塵汗水進入眼睛時）；眼疲勞；眼癢；視線模糊（分泌物多時）；結膜充血；配戴硬性隱形眼鏡時的不適
- 用法：每次1–3滴，每日5–6次
- 12mL

**Best suited for:** 主要困擾為眼睛乾燥引起的刺痛或炎症的顧客——即Medical Plus系列的金色包裝。

**Limitations:** 員工注意：參天已停止生產本產品——僅售現有庫存，請勿向顧客承諾會補貨。配戴軟性隱形眼鏡時禁止使用。使用前請先諮詢的情形：正在接受治療、有藥物過敏史、眼部劇烈疼痛、已確診青光眼。出現皮膚皮疹、發紅、發癢，或眼睛發紅、發癢、腫脹、刺痛時請停用並諮詢；視線模糊無改善時請停用並諮詢；5–6天無改善時請停用並諮詢。使用後口中感到甜味，是甘草酸鹽經淚管流入口腔所致，屬正常現象。購買前請諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是參天Medical Plus Guard EX，金色包裝。針對乾燥引起的刺痛和眼部炎症，『Plus』是幫助修復角膜的尿囊素。每次1到3滴，每天5到6次。軟性隱形眼鏡配戴時不能用，購買前請先諮詢藥劑師。”

**Dose / how to use (`dose`):** 每次1–3滴，每日5–6次。配戴軟性隱形眼鏡時請勿使用。

##### Japanese (日本語) (`ja`) — サンテメディカルプラス ガードEX（12mL）

**Name:** サンテメディカルプラス ガードEX（12mL）

**What it does:** 乾燥によるヒリつきや目の炎症が気になる方に。角膜の修復を助けるアラントインを中心にした有効成分10種類入りで、メディカルプラスシリーズの「金色の箱」です。（使用後に口の中が甘く感じるのは正常な現象です。）

**Why it is good:** 見た目が似ているメディカルプラス3製品の中で、この金色の箱は炎症・乾燥が主役のタイプです。追加されたアラントインが角膜の修復を助け、活性型ビタミンB2（FADナトリウム）やパンテノールも配合されています。使用後に口の中が甘く感じるのは正常な現象です（注意点参照）。

**Key features:**

- 有効成分10種類——「プラス」は角膜修復のアラントイン0.3％
- フラビンアデニンジヌクレオチドナトリウム（活性型ビタミンB2）0.05％、コンドロイチン硫酸エステルナトリウム0.5％、パンテノール0.1％
- その他：タウリン0.5％、L-アスパラギン酸カリウム0.5％、ネオスチグミンメチル硫酸塩0.005％、クロルフェニラミンマレイン酸塩0.03％、グリチルリチン酸二カリウム0.25％、テトラヒドロゾリン塩酸塩0.01％
- 効能：紫外線その他の光線による眼炎（雪目など）、眼瞼炎（まぶたのただれ）、眼病予防（水泳のあと、ほこりや汗が目に入ったときなど）、眼疲労、目のかゆみ、かすみ目（目やにの多いときなど）、結膜充血、ハードコンタクトレンズ装着時の不快感
- 用法：1回1〜3滴、1日5〜6回点眼
- 12mL

**Best suited for:** 目の乾燥によるヒリつきや炎症が主な悩みの方に。メディカルプラスシリーズの「金色の箱」です。

**Limitations:** 【スタッフ注意】参天製薬は本製品の生産を終了しています。在庫限りですので、再入荷の約束はしないでください。ソフトコンタクトレンズ装着中は使用しないでください。医師の治療を受けている方、薬でアレルギーを起こしたことがある方、激しい目の痛みがある方、緑内障と診断された方は使用前に相談してください。皮膚に発疹・発赤・かゆみが出た場合、目が赤くなる・かゆい・はれる・しみる場合は中止して相談してください。かすみが改善しない場合、5〜6日使っても改善しない場合は中止して相談してください。使用後に口の中が甘く感じるのは、グリチルリチン酸が涙の通り道を通って流れるためで、正常な現象です。ご購入前に薬剤師または登録販売者にご相談ください。

**Say to the customer:** 「こちらはサンテメディカルプラス ガードEX、金色の箱です。乾燥によるヒリつきや目の炎症向けで、『プラス』は角膜の修復を助けるアラントインです。1回1〜3滴、1日5〜6回。ソフトコンタクトをしたままでは使えません。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 1回1〜3滴、1日5〜6回点眼します。ソフトコンタクトレンズ装着中は使用しないでください。

### 5.43 サンテメディカルプラス アクティブ — `medplus-active`

- **Japanese name:** サンテメディカルプラス アクティブ
- **English name:** Sante Medical Plus Active Eye Drops (12mL)
- **Brand key:** `santen`
- **Category:** `medicine`
- **Maker:** Santen 参天製薬
- **Size:** 12mL
- **OTC classification:** 第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/active-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `eyeCare`
- **Search keywords (`kw`):** sante medical plus active vitamin a dryness aging サンテ メディカルプラス アクティブ 参天 參天 ビタミンA 点眼 目薬 santen purple 紫 かすみ

#### Staff-only detail (Japanese)

**What it is:** 参天製薬の第2類医薬品の点眼薬で、有効成分は9種類。年齢・乾きなどによる目の疲れ・かすみが主役です。目玉の「プラス」成分はビタミンA（レチノールパルミチン酸エステル）で、100mL中50,000単位を配合。ムチンなどの涙液成分の分泌を促し、涙を安定させる働きがあります。紫色の箱が目印です。

**Why:** 見た目が似ているメディカルプラス3製品の中で、この紫の箱は年齢・乾燥が主役のタイプです。ビタミンAが涙そのものに働きかけ、抗炎症成分のイプシロン-アミノカプロン酸は従来のアクティブの2倍（2.0％）に増量されています。

**Features:**

- 有効成分9種類——目玉の「プラス」はビタミンA（レチノールパルミチン酸エステル）50,000単位/100mL。ムチン等の涙液成分の分泌を促し、涙を安定化
- コンドロイチン硫酸エステルナトリウム0.5％、天然型ビタミンE（酢酸d-α-トコフェロール）0.05％、タウリン0.5％、L-アスパラギン酸カリウム0.5％
- その他：ネオスチグミンメチル硫酸塩0.005％、クロルフェニラミンマレイン酸塩0.03％、イプシロン-アミノカプロン酸2.0％（従来のアクティブの2倍）、テトラヒドロゾリン塩酸塩0.01％
- 効能：かすみ目（目やにの多いときなど）、眼疲労、結膜充血、目のかゆみ、眼病予防（水泳のあと、ほこりや汗が目に入ったときなど）、眼瞼炎（まぶたのただれ）、紫外線その他の光線による眼炎、ハードコンタクトレンズ装着時の不快感
- 用法：1回1〜3滴、1日5〜6回点眼
- 12mL

**Best for:** 年齢や乾きによる目の疲れ・かすみが気になる方に。メディカルプラスシリーズの「紫の箱」です。

**Limits / cautions:** ソフトコンタクトレンズ装着中は使用しないでください。医師の治療を受けている方、薬でアレルギーを起こしたことがある方、激しい目の痛みがある方、緑内障と診断された方は使用前に相談してください。皮膚に発疹・発赤・かゆみが出た場合、目が赤くなる・かゆい・はれる・しみて痛い場合は中止して相談してください。かすみが改善しない場合、5〜6日使っても改善しない場合は中止して相談してください。使いすぎは異常なまぶしさや充血の増加につながることがあります。ご購入前に薬剤師または登録販売者にご相談ください。

#### Also in this product (`SUPPORTS`)

**English:**

- Vitamin A (retinol palmitate) 50,000 units per 100mL — supports the secretion of mucin and other tear components, helping to stabilise the tear layer
- Chondroitin sulfate sodium 0.5% — supports the cornea and helps the eye's surface hold moisture
- Natural vitamin E (d-α-tocopherol acetate) 0.05% — promotes blood flow around the eyes
- Taurine 0.5% — an amino acid that supports the eye tissues' metabolism and recovery from tiredness
- Potassium L-aspartate 0.5% — an amino-acid salt that supports recovery from eyestrain
- Neostigmine methylsulfate 0.005% — helps the eye adjust its focus
- Chlorpheniramine maleate 0.03% — eases eye itch by blocking histamine
- Epsilon-aminocaproic acid 2.0% — calms inflammation in the eyes (doubled from the former Active formula)
- Tetrahydrozoline HCl 0.01% — reduces redness of the conjunctiva

**Simplified Chinese (简体中文):**

- 维生素A（视黄醇棕榈酸酯）每100mL含50,000单位——促进黏蛋白等泪液成分的分泌，帮助稳定泪液层
- 硫酸软骨素钠0.5%——帮助角膜，并让眼部表面保持湿润
- 天然型维生素E（d-α-生育酚乙酸酯）0.05%——促进眼部周围的血液循环
- 牛磺酸0.5%——一种氨基酸，帮助眼部组织的代谢和疲劳恢复
- L-天冬氨酸钾0.5%——氨基酸盐，帮助眼疲劳恢复
- 甲基硫酸新斯的明0.005%——帮助眼睛调节焦点
- 马来酸氯苯那敏0.03%——阻断组胺，缓解眼痒
- ε-氨基己酸2.0%——镇静眼部炎症（是旧款Active的2倍）
- 盐酸四氢唑啉0.01%——减轻结膜充血

**Traditional Chinese (繁體中文):**

- 維生素A（視黃醇棕櫚酸酯）每100mL含50,000單位——促進黏蛋白等淚液成分的分泌，幫助穩定淚液層
- 硫酸軟骨素鈉0.5%——幫助角膜，並讓眼部表面保持濕潤
- 天然型維生素E（d-α-生育酚乙酸酯）0.05%——促進眼部周圍的血液循環
- 牛磺酸0.5%——一種氨基酸，幫助眼部組織的代謝和疲勞恢復
- L-天冬氨酸鉀0.5%——氨基酸鹽，幫助眼疲勞恢復
- 甲基硫酸新斯的明0.005%——幫助眼睛調節焦點
- 馬來酸氯苯那敏0.03%——阻斷組胺，緩解眼癢
- ε-氨基己酸2.0%——鎮靜眼部炎症（是舊款Active的2倍）
- 鹽酸四氫唑啉0.01%——減輕結膜充血

**Japanese (日本語):**

- ビタミンA（レチノールパルミチン酸エステル）100mL中50,000単位 — ムチンなどの涙液成分の分泌を促し、涙の層を安定させます
- コンドロイチン硫酸エステルナトリウム0.5％ — 角膜を支え、目の表面のうるおいを保ちます
- 天然型ビタミンE（酢酸d-α-トコフェロール）0.05％ — 目のまわりの血行を促します
- タウリン0.5％ — 目の組織の代謝と、疲れからの回復を支えるアミノ酸です
- L-アスパラギン酸カリウム0.5％ — 眼疲労からの回復を支えるアミノ酸塩です
- ネオスチグミンメチル硫酸塩0.005％ — 目のピント調節を助けます
- クロルフェニラミンマレイン酸塩0.03％ — ヒスタミンを抑えて目のかゆみをやわらげます
- イプシロン-アミノカプロン酸2.0％ — 目の炎症を鎮めます（従来のアクティブの2倍）
- テトラヒドロゾリン塩酸塩0.01％ — 結膜の充血を抑えます

#### Customer text by language

##### English (`en`) — Sante Medical Plus Active Eye Drops (12mL)

**Name:** Sante Medical Plus Active Eye Drops (12mL)

**What it does:** For tired, blurry eyes linked to age and dryness: vitamin A works on the tear layer itself, supporting the secretion of mucin and other tear components and helping to stabilise tears — this is the purple box of the Medical Plus series.

**Why it is good:** Among the three look-alike Medical Plus boxes, this purple one is the age-and-dryness type: vitamin A works on the tear layer itself, and its anti-inflammatory epsilon-aminocaproic acid is doubled to 2.0% versus the former Active.

**Key features:**

- 9 active ingredients — the headline “Plus”: vitamin A (retinol palmitate) 50,000 units/100mL, supporting mucin/tear secretion and tear stability
- Chondroitin sulfate sodium 0.5%; natural vitamin E (d-α-tocopherol acetate) 0.05%; taurine 0.5%; potassium L-aspartate 0.5%
- Also: neostigmine methylsulfate 0.005%, chlorpheniramine maleate 0.03%, epsilon-aminocaproic acid 2.0% (doubled from the former Active), tetrahydrozoline HCl 0.01%
- Indications: blurred vision (with much discharge); eyestrain; conjunctival redness; eye itch; eye-disease prevention (after swimming, dust/sweat); blepharitis (sore eyelids); eye inflammation from UV/other rays; discomfort while wearing hard contact lenses
- Dosage: 1–3 drops, 5–6 times a day
- 12mL

**Best suited for:** Customers with eye fatigue and blur linked to age or dryness — the purple box of the Medical Plus series.

**Limitations:** Do NOT use while wearing soft contact lenses. Consult first if under a doctor's treatment, with a drug-allergy history, with severe eye pain, or diagnosed with glaucoma. Stop and consult if skin rash, redness or itch appears, or the eyes become red, itchy, swollen or have stinging pain; if blur does not improve; or if there is no improvement after 5–6 days. Overuse may cause abnormal glare or increased redness. Please ask the pharmacist or a registered seller before purchase.

**Say to the customer:** “This is Sante Medical Plus Active — the purple box. It is for tired, blurry eyes from age and dryness, and the 'plus' is vitamin A, which supports your tears. One to three drops, five or six times a day. Please do not use it with soft contact lenses, and please ask our pharmacist first.”

**Dose / how to use (`dose`):** Use 1–3 drops in each eye, 5–6 times a day. Do not use while wearing soft contact lenses.

##### Simplified Chinese (简体中文) (`sc`) — 参天 Medical Plus Active 眼药水（12mL）

**Name:** 参天 Medical Plus Active 眼药水（12mL）

**What it does:** 针对年龄增长和干燥引起的眼疲劳、视线模糊：维生素A直接作用于泪液层，促进黏蛋白等泪液成分分泌，帮助稳定泪液——这是Medical Plus系列的紫色包装。

**Why it is good:** 在外观相似的三款Medical Plus中，这款紫色的是年龄・干燥主打型：维生素A直接作用于泪液层，抗炎成分ε-氨基己酸也比旧款Active增倍至2.0%。

**Key features:**

- 9种有效成分——核心“Plus”成分：维生素A（视黄醇棕榈酸酯）50,000单位/100mL，促进黏蛋白・泪液成分分泌、稳定泪液
- 硫酸软骨素钠0.5%；天然型维生素E（d-α-生育酚乙酸酯）0.05%；牛磺酸0.5%；L-天冬氨酸钾0.5%
- 其他成分：甲基硫酸新斯的明0.005%、马来酸氯苯那敏0.03%、ε-氨基己酸2.0%（为旧款Active的2倍）、盐酸四氢唑啉0.01%
- 适应症：视线模糊（分泌物多时）；眼疲劳；结膜充血；眼痒；预防眼病（游泳后、灰尘汗水进入眼睛时）；睑缘炎（眼睑溃烂）；紫外线等引起的眼部炎症；佩戴硬性隐形眼镜时的不适
- 用法：每次1–3滴，每日5–6次
- 12mL

**Best suited for:** 因年龄增长或干燥导致眼疲劳、视线模糊的顾客——即Medical Plus系列的紫色包装。

**Limitations:** 佩戴软性隐形眼镜时禁止使用。使用前请先咨询的情形：正在接受治疗、有药物过敏史、眼部剧烈疼痛、已确诊青光眼。出现皮肤皮疹、发红、发痒，或眼睛发红、发痒、肿胀、刺痛时请停用并咨询；视线模糊无改善时请停用并咨询；5–6天无改善时请停用并咨询。过度使用可能导致异常畏光或充血加重。购买前请咨询药剂师或登录贩卖者。

**Say to the customer:** “这是参天Medical Plus Active，紫色包装。针对年龄和干燥引起的眼疲劳、视线模糊，‘Plus’是帮助泪液的维生素A。每次1到3滴，每天5到6次。软性隐形眼镜佩戴时不能用，购买前请先咨询药剂师。”

**Dose / how to use (`dose`):** 每次1–3滴，每日5–6次。佩戴软性隐形眼镜时请勿使用。

##### Traditional Chinese (繁體中文) (`tc`) — 參天 Medical Plus Active 眼藥水（12mL）

**Name:** 參天 Medical Plus Active 眼藥水（12mL）

**What it does:** 針對年齡增長和乾燥引起的眼疲勞、視線模糊：維生素A直接作用於淚液層，促進黏蛋白等淚液成分分泌，幫助穩定淚液——這是Medical Plus系列的紫色包裝。

**Why it is good:** 在外觀相似的三款Medical Plus中，這款紫色的是年齡・乾燥主打型：維生素A直接作用於淚液層，抗炎成分ε-氨基己酸也比舊款Active增倍至2.0%。

**Key features:**

- 9種有效成分——核心「Plus」成分：維生素A（視黃醇棕櫚酸酯）50,000單位/100mL，促進黏蛋白・淚液成分分泌、穩定淚液
- 硫酸軟骨素鈉0.5%；天然型維生素E（d-α-生育酚乙酸酯）0.05%；牛磺酸0.5%；L-天冬氨酸鉀0.5%
- 其他成分：甲基硫酸新斯的明0.005%、馬來酸氯苯那敏0.03%、ε-氨基己酸2.0%（為舊款Active的2倍）、鹽酸四氫唑啉0.01%
- 適應症：視線模糊（分泌物多時）；眼疲勞；結膜充血；眼癢；預防眼病（游泳後、灰塵汗水進入眼睛時）；瞼緣炎（眼瞼潰爛）；紫外線等引起的眼部炎症；配戴硬性隱形眼鏡時的不適
- 用法：每次1–3滴，每日5–6次
- 12mL

**Best suited for:** 因年齡增長或乾燥導致眼疲勞、視線模糊的顧客——即Medical Plus系列的紫色包裝。

**Limitations:** 配戴軟性隱形眼鏡時禁止使用。使用前請先諮詢的情形：正在接受治療、有藥物過敏史、眼部劇烈疼痛、已確診青光眼。出現皮膚皮疹、發紅、發癢，或眼睛發紅、發癢、腫脹、刺痛時請停用並諮詢；視線模糊無改善時請停用並諮詢；5–6天無改善時請停用並諮詢。過度使用可能導致異常畏光或充血加重。購買前請諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是參天Medical Plus Active，紫色包裝。針對年齡和乾燥引起的眼疲勞、視線模糊，『Plus』是幫助淚液的維生素A。每次1到3滴，每天5到6次。軟性隱形眼鏡配戴時不能用，購買前請先諮詢藥劑師。”

**Dose / how to use (`dose`):** 每次1–3滴，每日5–6次。配戴軟性隱形眼鏡時請勿使用。

##### Japanese (日本語) (`ja`) — サンテメディカルプラス アクティブ（12mL）

**Name:** サンテメディカルプラス アクティブ（12mL）

**What it does:** 年齢や乾きによる目の疲れ・かすみが気になる方に。ビタミンAが涙そのものに働きかけ、ムチンなどの涙液成分の分泌を促して涙を安定させます。メディカルプラスシリーズの「紫の箱」です。

**Why it is good:** 見た目が似ているメディカルプラス3製品の中で、この紫の箱は年齢・乾燥が主役のタイプです。ビタミンAが涙そのものに働きかけ、抗炎症成分のイプシロン-アミノカプロン酸は従来のアクティブの2倍（2.0％）に増量されています。

**Key features:**

- 有効成分9種類——目玉の「プラス」はビタミンA（レチノールパルミチン酸エステル）50,000単位/100mL。ムチン等の涙液成分の分泌を促し、涙を安定化
- コンドロイチン硫酸エステルナトリウム0.5％、天然型ビタミンE（酢酸d-α-トコフェロール）0.05％、タウリン0.5％、L-アスパラギン酸カリウム0.5％
- その他：ネオスチグミンメチル硫酸塩0.005％、クロルフェニラミンマレイン酸塩0.03％、イプシロン-アミノカプロン酸2.0％（従来のアクティブの2倍）、テトラヒドロゾリン塩酸塩0.01％
- 効能：かすみ目（目やにの多いときなど）、眼疲労、結膜充血、目のかゆみ、眼病予防（水泳のあと、ほこりや汗が目に入ったときなど）、眼瞼炎（まぶたのただれ）、紫外線その他の光線による眼炎、ハードコンタクトレンズ装着時の不快感
- 用法：1回1〜3滴、1日5〜6回点眼
- 12mL

**Best suited for:** 年齢や乾きによる目の疲れ・かすみが気になる方に。メディカルプラスシリーズの「紫の箱」です。

**Limitations:** ソフトコンタクトレンズ装着中は使用しないでください。医師の治療を受けている方、薬でアレルギーを起こしたことがある方、激しい目の痛みがある方、緑内障と診断された方は使用前に相談してください。皮膚に発疹・発赤・かゆみが出た場合、目が赤くなる・かゆい・はれる・しみて痛い場合は中止して相談してください。かすみが改善しない場合、5〜6日使っても改善しない場合は中止して相談してください。使いすぎは異常なまぶしさや充血の増加につながることがあります。ご購入前に薬剤師または登録販売者にご相談ください。

**Say to the customer:** 「こちらはサンテメディカルプラス アクティブ、紫の箱です。年齢や乾きによる目の疲れ・かすみ向けで、『プラス』は涙を助けるビタミンAです。1回1〜3滴、1日5〜6回。ソフトコンタクトをしたままでは使えません。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 1回1〜3滴、1日5〜6回点眼します。ソフトコンタクトレンズ装着中は使用しないでください。

### 5.44 スティーブンノル ディープリニュー トリートメントマスク — `knoll-mask`

- **Japanese name:** スティーブンノル ディープリニュー トリートメントマスク
- **English name:** STEPHEN KNOLL NEW YORK Deep & Renew Treatment Mask
- **Brand key:** `knoll`
- **Category:** `hair`
- **Maker:** KOSÉ コーセー
- **Size:** 260g
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/knoll-photo.jpg`
- **Tags:** `effect`, `quality`
- **Concerns:** `damagedHair`, `frizz`, `dryHair`
- **Search keywords (`kw`):** stephen knoll kose deep renew treatment mask hair mask damage dry frizz スティーブンノル コーセー ヘアマスク トリートメント ダメージ 乾燥 うねり 広がり 发膜 護髮 髮膜 修护 修護

#### Staff-only detail (Japanese)

**What it is:** コーセー「スティーブンノル ニューヨーク」の洗い流すタイプの集中補修ヘアマスク（化粧品）です。日本国内の正規仕様は260gです。

**Why:** メーカーの「トータルダメージケア」処方で、カラー・パーマ・熱・ブリーチ・紫外線・ブラッシングの6つのダメージ要因に対応します。高浸透の補修カプセルと保水カプセルの2種のカプセルを配合し、湿気で広がるのを防ぐ湿気プロテクト機能もあります。仕上がりは毛先までしっとり・しなやかでツヤがあり、重すぎない適度なコート感です。香りはフローラルウッディです。

**Features:**

- 内容量：日本仕様は260g（撮影した在庫品は輸出向け表示のため「259 mL」と印刷されています）
- 高浸透補修カプセル：アミノ酸グリシン、セラミドNG、セラミドNP、コレステロール — 髪の内部まで届いて深いダメージを補修
- 高浸透保水カプセル：フィトステロールズ、パルミチン酸 — 髪の内部に水分をとどめて保持
- カプセルの濃度について：メーカー表示の「最高濃度」はスティーブンノルブランドのインバス商品の中での最高濃度という意味で、市場全体での主張ではありません
- 持続型ヒアルロン酸（ヒアルロン酸誘導体＋グリセリン）、アルガンオイル、ホホバオイル、ツバキオイル、イソステアリン酸、オリーブ油酸エチル、シロキクラゲエキス、ジカプリン酸ネオペンチルグリコール（UVダメージケア）も配合
- 香り：フローラルウッディ（フローラルムスクにピーチ・ペアーの果実の甘さ、ラベンダー、シダーウッド）
- 公式の使い方：シャンプー後、水気を軽く切り、適量（セミロングでピンポン玉1つ分が目安）を髪全体になじませ、2〜3分おいてからよくすすぐ。週1〜2回のスペシャルケア用で、毎日使うと重くなることがあるため多くても1日おき

**Best for:** 乾燥してパサつき、まとまらない髪の方、カラー・パーマ・ブリーチ・熱スタイリングで傷んだ髪の方、重いコート感ではなくしっとりしなやかな仕上がりが好きな方に。

**Limits / cautions:** 公式の注意：頭皮に異常があらわれたら使用を中止してください。目に入ったらすぐに洗い流してください。容器の中に水が入らないようにし、使用後はキャップをきちんと閉めてください。乳幼児の手の届かないところに保管し、高温の場所や直射日光のあたる場所には置かないでください。

#### Also in this product (`SUPPORTS`)

**English:**

- High-penetration repair capsule (amino acid glycine, ceramide NG, ceramide NP, cholesterol) — reaches inside the hair to repair deep damage
- High-penetration water-retention capsule (phytosterols, palmitic acid) — holds water inside the hair so the moisture stays in
- Long-lasting hyaluronic acid (hyaluronate derivative + glycerin) — keeps hair moisturised for longer
- Argan oil — smooths hair and adds shine
- Jojoba oil — smooths hair and adds shine
- Camellia oil — smooths hair and adds shine
- Isostearic acid — targets the damaged spots in the hair
- Ethyl olivate — penetrates the hair to repair it
- Tremella (snow mushroom) extract — coats and repairs the cuticle surface
- Neopentyl glycol dicaprate — cares for UV damage

**Simplified Chinese (简体中文):**

- 高渗透修护胶囊（氨基酸甘氨酸、神经酰胺NG、神经酰胺NP、胆固醇）——深入发丝内部，修护深层受损
- 高渗透保水胶囊（植物甾醇、棕榈酸）——把水分锁在发丝内部，让滋润留得住
- 持久型玻尿酸（透明质酸衍生物＋甘油）——让头发长时间保持水润
- 摩洛哥坚果油——让头发顺滑有光泽
- 霍霍巴油——让头发顺滑有光泽
- 山茶油——让头发顺滑有光泽
- 异硬脂酸——针对头发的受损部位进行护理
- 橄榄油酸乙酯——渗透进发丝，帮助修护
- 银耳提取物——包覆并修护发丝表面的毛鳞片
- 新戊二醇二癸酸酯——护理紫外线造成的损伤

**Traditional Chinese (繁體中文):**

- 高滲透修護膠囊（胺基酸甘胺酸、神經醯胺NG、神經醯胺NP、膽固醇）——深入髮絲內部，修護深層受損
- 高滲透保水膠囊（植物固醇、棕櫚酸）——把水分鎖在髮絲內部，讓滋潤留得住
- 持久型玻尿酸（透明質酸衍生物＋甘油）——讓頭髮長時間保持水潤
- 摩洛哥堅果油——讓頭髮順滑有光澤
- 荷荷巴油——讓頭髮順滑有光澤
- 山茶油——讓頭髮順滑有光澤
- 異硬脂酸——針對頭髮的受損部位進行護理
- 橄欖油酸乙酯——滲透進髮絲，幫助修護
- 銀耳萃取物——包覆並修護髮絲表面的毛鱗片
- 新戊二醇二癸酸酯——護理紫外線造成的損傷

**Japanese (日本語):**

- 高浸透補修カプセル（アミノ酸グリシン、セラミドNG、セラミドNP、コレステロール）— 髪の内部まで届き、深いダメージを補修します
- 高浸透保水カプセル（フィトステロールズ、パルミチン酸）— 髪の内部に水分をとどめ、うるおいをキープします
- 持続型ヒアルロン酸（ヒアルロン酸誘導体＋グリセリン）— うるおいを長く保ちます
- アルガンオイル — 髪をなめらかにし、ツヤを与えます
- ホホバオイル — 髪をなめらかにし、ツヤを与えます
- ツバキオイル — 髪をなめらかにし、ツヤを与えます
- イソステアリン酸 — 髪の傷んだ部分を狙ってケアします
- オリーブ油酸エチル — 髪に浸透して補修します
- シロキクラゲエキス — キューティクルの表面をコートして補修します
- ジカプリン酸ネオペンチルグリコール — 紫外線によるダメージをケアします

#### Customer text by language

##### English (`en`) — STEPHEN KNOLL NEW YORK Deep & Renew Treatment Mask

**Name:** STEPHEN KNOLL NEW YORK Deep & Renew Treatment Mask

**What it does:** An intensive repair mask that fills hair with luxurious moisture from the inside. Its Total Damage Care approach works on damage from six everyday causes — colour, perm, heat, bleach, UV and brushing — and a humidity-protect function stops hair soaking up excess moisture and spreading on humid days. Hair finishes moist, supple and glossy right to the ends, with a moderate coat that never feels heavy. The scent is “Floral Woody” — floral musk with a fresh fruity sweetness (peach and pear), lavender and calm cedarwood.

**Why it is good:** From KOSÉ's Stephen Knoll New York line. Two kinds of high-penetration capsules — one that repairs inside the hair, one that holds water inside it — plus long-lasting hyaluronic acid and three oils (argan, jojoba and camellia) care for damage and dryness together.

**Key features:**

- Two high-penetration capsule systems: a repair capsule (glycine, ceramides NG and NP, cholesterol) and a water-retention capsule (phytosterols, palmitic acid)
- Total Damage Care: colour, perm, heat, bleach, UV and brushing
- Humidity-protect function — hair stays manageable even on humid days
- Floral Woody scent (peach, pear, lavender, cedarwood)
- 260g rinse-out treatment mask

**Best suited for:** Dry, frizzy hair that won't stay manageable; hair damaged by colour, perm, bleach or heat styling; anyone who wants a moist, supple finish without a heavy coating.

**Limitations:** Stop using it if a scalp problem appears. If it gets in your eyes, rinse immediately. Keep water out of the jar, and close the cap after use.

**Say to the customer:** “This is an intensive repair hair mask from Japan. It repairs damage from colouring and heat, and keeps hair moist and smooth. After shampooing, use it once or twice a week, leave it 2 to 3 minutes, then rinse.”

**Dose / how to use (`dose`):** After shampooing, lightly squeeze the water out of your hair and work an appropriate amount through the hair (guide: about one ping-pong ball for semi-long hair). Leave 2–3 minutes, then rinse well. Use as special care 1–2 times a week; using it every day can weigh hair down, so every other day at most.

##### Simplified Chinese (简体中文) (`sc`) — STEPHEN KNOLL NEW YORK 深度修护发膜

**Name:** STEPHEN KNOLL NEW YORK 深度修护发膜

**What it does:** 一款集中修护发膜，从发丝内部为头发注入丰盈滋润。它的“全面损伤护理”针对日常六大损伤因素——染发、烫发、热损伤、漂发、紫外线和梳发摩擦——进行修护；还有防潮保护功能，防止头发在潮湿天气吸收过多水分而变得蓬松散乱。用后发梢水润、柔顺、有光泽，包裹感适中，不厚重。香型为“花香木质调”：花香麝香中带着清新的果香甜味（桃子、梨）、薰衣草和沉稳的雪松香。

**Why it is good:** 来自高丝（KOSÉ）的STEPHEN KNOLL NEW YORK系列。两种高渗透胶囊——深入发丝内部修护的胶囊和把水分锁在发丝内的胶囊——加上持久型玻尿酸和三种油脂（摩洛哥坚果油、霍霍巴油、山茶油），同时护理受损和干燥。

**Key features:**

- 两种高渗透胶囊：修护胶囊（甘氨酸、神经酰胺NG・NP、胆固醇）＋保水胶囊（植物甾醇、棕榈酸）
- 全面损伤护理：针对染发、烫发、热、漂发、紫外线、梳发六大因素
- 防潮保护：潮湿天气也不容易蓬松散乱
- 花香木质调香型（桃子、梨、薰衣草、雪松）
- 260g，洗后冲洗型发膜

**Best suited for:** 头发干燥、毛躁、难以服帖的人；因染发、烫发、漂发或热造型受损的头发；想要水润柔顺效果、又不喜欢厚重包裹感的人。

**Limitations:** 如果头皮出现异常，请停止使用。不慎入眼时请立即冲洗。请勿让水进入罐内，使用后请盖紧盖子。

**Say to the customer:** “这是日本的集中修护发膜。可以修护染发和热造型造成的损伤，让头发水润顺滑。洗发后每周使用1到2次，停留2到3分钟后冲洗干净。”

**Dose / how to use (`dose`):** 洗发后，轻轻挤掉头发上的水分，取适量涂抹于整个头发（参考量：中长发约一个乒乓球大小），停留2～3分钟后充分冲洗。作为特别护理每周使用1～2次；每天使用可能会让头发变沉重，最多隔天使用一次。

##### Traditional Chinese (繁體中文) (`tc`) — STEPHEN KNOLL NEW YORK 深度修護髮膜

**Name:** STEPHEN KNOLL NEW YORK 深度修護髮膜

**What it does:** 一款集中修護髮膜，從髮絲內部為頭髮注入豐盈滋潤。它的「全面損傷護理」針對日常六大損傷因素——染髮、燙髮、熱損傷、漂髮、紫外線和梳髮摩擦——進行修護；還有防潮保護功能，防止頭髮在潮濕天氣吸收過多水分而變得蓬鬆散亂。用後髮尾水潤、柔順、有光澤，包覆感適中，不厚重。香型為「花香木質調」：花香麝香中帶著清新的果香甜味（桃子、梨）、薰衣草和沉穩的雪松香。

**Why it is good:** 來自高絲（KOSÉ）的STEPHEN KNOLL NEW YORK系列。兩種高滲透膠囊——深入髮絲內部修護的膠囊和把水分鎖在髮絲內的膠囊——加上持久型玻尿酸和三種油脂（摩洛哥堅果油、荷荷巴油、山茶油），同時護理受損和乾燥。

**Key features:**

- 兩種高滲透膠囊：修護膠囊（甘胺酸、神經醯胺NG・NP、膽固醇）＋保水膠囊（植物固醇、棕櫚酸）
- 全面損傷護理：針對染髮、燙髮、熱、漂髮、紫外線、梳髮六大因素
- 防潮保護：潮濕天氣也不容易蓬鬆散亂
- 花香木質調香型（桃子、梨、薰衣草、雪松）
- 260g，洗後沖洗型髮膜

**Best suited for:** 頭髮乾燥、毛躁、難以服貼的人；因染髮、燙髮、漂髮或熱造型受損的頭髮；想要水潤柔順效果、又不喜歡厚重包覆感的人。

**Limitations:** 如果頭皮出現異常，請停止使用。不慎入眼時請立即沖洗。請勿讓水進入罐內，使用後請蓋緊蓋子。

**Say to the customer:** “這是日本的集中修護髮膜。可以修護染髮和熱造型造成的損傷，讓頭髮水潤順滑。洗髮後每週使用1到2次，停留2到3分鐘後沖洗乾淨。”

**Dose / how to use (`dose`):** 洗髮後，輕輕擠掉頭髮上的水分，取適量塗抹於整個頭髮（參考量：中長髮約一個乒乓球大小），停留2～3分鐘後充分沖洗。作為特別護理每週使用1～2次；每天使用可能會讓頭髮變沉重，最多隔天使用一次。

##### Japanese (日本語) (`ja`) — スティーブンノル ニューヨーク ディープリニュー トリートメントマスク

**Name:** スティーブンノル ニューヨーク ディープリニュー トリートメントマスク

**What it does:** 髪の内側から贅沢なうるおいで満たす、集中補修のヘアマスクです。「トータルダメージケア」で、カラー・パーマ・熱・ブリーチ・紫外線・ブラッシングという日常の6つのダメージ要因に働きかけます。湿気を吸いすぎて広がるのを防ぐ「湿気プロテクト」機能つきで、毛先までしっとり、しなやかでツヤのある仕上がり。重すぎない適度なコート感です。香りは「フローラルウッディ」——ピーチやペアーの爽やかな果実の甘さのあるフローラルムスクに、ラベンダーと落ち着いたシダーウッドの香りです。

**Why it is good:** コーセーのスティーブンノル ニューヨークの商品です。高浸透の補修カプセルと保水カプセルの2種のカプセルに、持続型ヒアルロン酸と、アルガン・ホホバ・ツバキの3種のオイルを組み合わせ、ダメージと乾燥を一緒にケアします。

**Key features:**

- 高浸透カプセル2種：補修カプセル（グリシン・セラミドNG・NP・コレステロール）＋保水カプセル（フィトステロールズ・パルミチン酸）
- トータルダメージケア：カラー・パーマ・熱・ブリーチ・紫外線・ブラッシングの6要因に対応
- 湿気プロテクト：湿気の多い日も広がりにくい
- 香りはフローラルウッディ（ピーチ・ペアー・ラベンダー・シダーウッド）
- 260g／洗い流すタイプのヘアマスク

**Best suited for:** 乾燥してパサつき、まとまらない髪に。カラー・パーマ・ブリーチ・熱スタイリングで傷んだ髪に。重いコート感ではなく、しっとりしなやかな仕上がりが好きな方に。

**Limitations:** 頭皮に異常があらわれたら使用を中止してください。目に入ったらすぐに洗い流してください。容器に水が入らないようにし、使用後はキャップを閉めてください。

**Say to the customer:** 「こちらは集中補修のヘアマスクです。カラーや熱のダメージをケアして、しっとりまとまる髪に。シャンプーのあと週1〜2回、2〜3分おいてから洗い流します。」

**Dose / how to use (`dose`):** シャンプーのあと、髪の水気を軽く切り、適量を髪全体になじませます（目安：セミロングでピンポン玉1つ分ほど）。2〜3分おいてから、よく洗い流してください。週1〜2回のスペシャルケアとしてお使いください。毎日使うと髪が重くなることがあるため、多くても1日おきにしてください。

### 5.45 薬日本堂 nu N-アセチルグルコサミン50000＆MSM — `nu-glucosamine`

- **Japanese name:** 薬日本堂 nu N-アセチルグルコサミン50000＆MSM
- **English name:** NIHONDO nu N-Acetyl Glucosamine 50000 & MSM (600 tablets)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 600粒（約60日分）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/nu-glucosamine-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** `joints`
- **Search keywords (`kw`):** glucosamine msm joint cartilage nihondo nu グルコサミン 関節 軟骨 氨基葡萄糖 关节 薬日本堂 サプリ

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」シリーズのグルコサミンサプリメント（食品）です。医薬品ではなく、承認された効能・効果はありません。600粒入り（165g、275mg×600粒）、1日10粒を水または白湯で摂る目安です。メーカーは「美しい所作を大切にしたいときに」と位置づけています。

**Why:** メーカーの公式原材料表示は「MSM（国内製造）、N-アセチルグルコサミン、硬化ナタネ油、マルトデキストリン、コンドロイチン含有エイ軟骨抽出物（エイ軟骨抽出物、デキストリン）、プロテオグリカン・Ⅱ型コラーゲン含有サケ鼻軟骨抽出物、ボスウェリアセラータエキス、山茱萸末、西洋白ヤナギ抽出物、コーンシルクエキス、田七人参末／ヒドロキシプロピルセルロース、微粒二酸化ケイ素、ステアリン酸カルシウム、ビタミンB1、ビタミンB12」です。なお、商品名の「50000」の根拠と、各成分の配合量は公式オンライン情報では公表されていません（箱の裏面写真があれば確定できます）。「50000」の意味は案内しないでください。

**Features:**

- 内容量：165g（275mg×600粒）
- 栄養成分表示（10粒2.75gあたり）：エネルギー11.5kcal、たんぱく質0.44g、脂質0.17g、炭水化物2.05g、食塩相当量0.004g
- 公式原材料：MSM、N-アセチルグルコサミン、コンドロイチン含有エイ軟骨抽出物、プロテオグリカン・Ⅱ型コラーゲン含有サケ鼻軟骨抽出物、ボスウェリアセラータエキス、山茱萸末、西洋白ヤナギ抽出物、コーンシルクエキス、田七人参末、ビタミンB1・B12など
- 「50000」の根拠と各成分の配合量は公式オンライン情報では未公表（裏面写真で確認可能）
- 600粒／1日10粒目安で約60日分

**Best for:** 階段・歩行・立ち仕事など、年齢とともに日常の動きが気になる方に（メーカーの位置づけによる）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。公式の注意：疾病の治療中の方、妊娠中・授乳中の方は、使用前に医師または薬剤師に相談してください。食物アレルギーのある方は原材料を確認してください。体質に合わない場合は使用を中止してください。

#### Also in this product (`SUPPORTS`)

**English:**

- N-acetyl glucosamine — a building block of cartilage, in the acetyl form the body can use with fewer conversion steps; supports smooth joint movement
- MSM — an organic sulfur material, a component of cartilage and protein; supports comfortable movement
- Ray cartilage extract (chondroitin source) — chondroitin is the cushioning component of cartilage, helping it hold water and stay springy
- Salmon nasal cartilage extract (proteoglycan & type II collagen) — cartilage components that support the cushion and elasticity of joints
- Boswellia serrata extract — a traditional resin long used to support comfortable, easy movement
- White willow extract — a traditional herb used for everyday comfort
- Sanchi ginseng powder — a traditional root supporting smooth circulation
- Japanese cornel powder — a traditional Kampo fruit supporting the lower body and daily steadiness
- Corn silk extract — a traditional herb supporting the body's smooth water flow

**Simplified Chinese (简体中文):**

- N-乙酰氨基葡萄糖——软骨的构成材料，采用身体能以更少转换步骤利用的乙酰型，帮助关节活动顺畅
- MSM——有机硫素材，是软骨和蛋白质的组成成分，帮助行动舒适
- 鳐鱼软骨提取物（软骨素来源）——软骨素是软骨的缓冲成分，帮助软骨保持水分和弹性
- 鲑鱼鼻软骨提取物（蛋白聚糖与II型胶原蛋白）——软骨的组成成分，帮助关节的缓冲和弹性
- 乳香（齿叶乳香树）提取物——自古用于帮助行动舒适从容的传统树脂
- 白柳提取物——用于日常舒适的传统草本
- 田七人参粉——帮助血液顺畅循环的传统根茎
- 山茱萸粉——帮助下半身和日常稳定感的传统和汉果实
- 玉米须提取物——帮助身体水分顺畅流动的传统草本

**Traditional Chinese (繁體中文):**

- N-乙醯氨基葡萄糖——軟骨的構成材料，採用身體能以更少轉換步驟利用的乙醯型，幫助關節活動順暢
- MSM——有機硫素材，是軟骨和蛋白質的組成成分，幫助行動舒適
- 鰩魚軟骨萃取物（軟骨素來源）——軟骨素是軟骨的緩衝成分，幫助軟骨保持水分和彈性
- 鮭魚鼻軟骨萃取物（蛋白聚醣與II型膠原蛋白）——軟骨的組成成分，幫助關節的緩衝和彈性
- 乳香（齒葉乳香樹）萃取物——自古用於幫助行動舒適從容的傳統樹脂
- 白柳萃取物——用於日常舒適的傳統草本
- 田七人參粉——幫助血液順暢循環的傳統根莖
- 山茱萸粉——幫助下半身和日常穩定感的傳統和漢果實
- 玉米鬚萃取物——幫助身體水分順暢流動的傳統草本

**Japanese (日本語):**

- N-アセチルグルコサミン — 軟骨の材料となる成分で、体内で変換の手間が少ないアセチル型。関節のスムーズな動きを支えます
- MSM — 軟骨やたんぱく質の構成に関わる有機イオウ素材で、心地よい動きを支えます
- エイ軟骨抽出物（コンドロイチンの供給源）— コンドロイチンは軟骨のクッション成分で、水分を保ち弾力を支えます
- サケ鼻軟骨抽出物（プロテオグリカン・Ⅱ型コラーゲン）— 関節のクッションと弾力を支える軟骨成分です
- ボスウェリアセラータエキス（乳香）— 楽な動きを支えるために古くから使われてきた樹脂です
- 西洋ヤナギ抽出物 — 毎日の心地よさに使われてきた伝統的なハーブです
- 田七人参末 — 血のめぐりのスムーズさを支える伝統的な根です
- 山茱萸末 — 下半身と毎日の安定感を支える伝統的な和漢の果実です
- コーンシルクエキス（南蛮毛）— 体の水分のめぐりを支える伝統的なハーブです

#### Customer text by language

##### English (`en`) — NIHONDO nu N-Acetyl Glucosamine 50000 & MSM (600 tablets)

**Name:** NIHONDO nu N-Acetyl Glucosamine 50000 & MSM (600 tablets)

**What it does:** For smooth, graceful movement as you age: a joint-and-movement support supplement built on the acetyl form of glucosamine, plus MSM and cartilage materials, with traditional Japanese Kampo herbs — made for keeping everyday movement smooth and graceful.

**Why it is good:** From Yakunippondo's Kampo-style “nu” series — the acetyl form of glucosamine combined with MSM, cartilage materials and traditional herbs in one daily routine.

**Key features:**

- 10 tablets a day (about 60 days per box)
- Acetyl-form glucosamine with MSM
- With cartilage materials and Kampo herbs
- Made in Japan

**Best suited for:** For people who feel their age in everyday movement — stairs, walking, standing — and want to keep moving gracefully.

**Limitations:** If you are under treatment for an illness, or pregnant or breastfeeding, consult a doctor or pharmacist before use. Please check the ingredients if you have allergies, and stop use if it does not suit your constitution.

**Say to the customer:** “This is a joint-support supplement from a Japanese Kampo shop, with acetyl glucosamine and MSM. Ten tablets a day with water. It is a food supplement, not a medicine.”

**Dose / how to use (`dose`):** 10 tablets a day with water or lukewarm water — one box is about 60 days.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu N-乙酰氨基葡萄糖50000＆MSM（600粒）

**Name:** 药日本堂 nu N-乙酰氨基葡萄糖50000＆MSM（600粒）

**What it does:** 为随着年龄增长依然行动顺畅、姿态优雅：以乙酰型氨基葡萄糖为核心，配合MSM和软骨素材，并加入传统和汉草本的关节与行动支持保健品，帮助日常动作保持顺畅从容。

**Why it is good:** 药日本堂汉方风格“nu”系列出品——乙酰型氨基葡萄糖与MSM、软骨素材和传统草本，一次到位的每日习惯。

**Key features:**

- 每日10粒（一盒约60天量）
- 乙酰型氨基葡萄糖＋MSM
- 配合软骨素材与汉方草本
- 日本制造

**Best suited for:** 适合在上下楼梯、走路、久站等日常动作中开始感觉到年龄、想保持行动从容的人。

**Limitations:** 正在接受疾病治疗，或怀孕、哺乳期的人，请先咨询医生或药剂师。对成分过敏的人请先确认原材料；如感觉不适合自己的体质，请停止食用。

**Say to the customer:** “这是日本汉方专卖店的关节支持保健品，含乙酰型氨基葡萄糖和MSM。每天10粒，用水送服。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 每日10粒，用水或温水送服 — 一盒约60天量。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu N-乙醯氨基葡萄糖50000＆MSM（600粒）

**Name:** 藥日本堂 nu N-乙醯氨基葡萄糖50000＆MSM（600粒）

**What it does:** 為隨著年齡增長依然行動順暢、姿態優雅：以乙醯型氨基葡萄糖為核心，配合MSM和軟骨素材，並加入傳統和漢草本的關節與行動支持保健品，幫助日常動作保持順暢從容。

**Why it is good:** 藥日本堂漢方風格「nu」系列出品——乙醯型氨基葡萄糖與MSM、軟骨素材和傳統草本，一次到位的每日習慣。

**Key features:**

- 每日10粒（一盒約60天量）
- 乙醯型氨基葡萄糖＋MSM
- 配合軟骨素材與漢方草本
- 日本製造

**Best suited for:** 適合在上下樓梯、走路、久站等日常動作中開始感覺到年齡、想保持行動從容的人。

**Limitations:** 正在接受疾病治療，或懷孕、哺乳期的人，請先諮詢醫生或藥劑師。對成分過敏的人請先確認原材料；如感覺不適合自己的體質，請停止食用。

**Say to the customer:** “這是日本漢方專賣店的關節支持保健品，含乙醯型氨基葡萄糖和MSM。每天10粒，用水送服。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 每日10粒，用水或溫水送服 — 一盒約60天量。

##### Japanese (日本語) (`ja`) — N-アセチルグルコサミン50000＆MSM（NIHONDO nu・600粒）

**Name:** N-アセチルグルコサミン50000＆MSM（NIHONDO nu・600粒）

**What it does:** 年齢とともに気になる毎日の動きを、しなやかに美しく。軟骨の材料となるアセチル型グルコサミンを中心に、MSMと軟骨素材、伝統的な和漢素材を合わせた、関節と動きのためのサプリメントです。

**Why it is good:** 漢方専門店・薬日本堂「nu」シリーズの商品です。アセチル型グルコサミンにMSM、軟骨素材と和漢素材を組み合わせました。

**Key features:**

- 1日10粒目安（約60日分）
- アセチル型グルコサミン＋MSM
- 軟骨素材と和漢素材を配合
- 日本製

**Best suited for:** 階段・歩行・立ち仕事など、年齢とともに日常の動きが気になり、しなやかに動きたい方に。

**Limitations:** 疾病の治療中の方、妊娠中・授乳中の方は、医師・薬剤師に相談してからお使いください。食物アレルギーのある方は原材料をご確認ください。体質に合わない場合は使用を中止してください。

**Say to the customer:** 「こちらは漢方専門店の関節サポートサプリです。アセチル型グルコサミンとMSM配合で、1日10粒を水でお摂りください。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日10粒を水または白湯で（1箱で約60日分）。

### 5.46 薬日本堂 nu 和漢植物酵素234＆乳酸菌 — `nu-koso234`

- **Japanese name:** 薬日本堂 nu 和漢植物酵素234＆乳酸菌
- **English name:** NIHONDO nu Fermented Plant Enzyme 234 & Lactic Acid Bacteria (30 sachets)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 180g（6g×30包）
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/nu-koso234-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** `stomach`
- **Search keywords (`kw`):** enzyme lactic acid bacteria fermented paste gut nihondo nu 酵素 乳酸菌 発酵 植物酵素 肠道 腸道 薬日本堂 サプリ ペースト

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」シリーズの植物発酵食品（ペーストタイプ）です。医薬品ではなく、承認された効能・効果はありません。180g（6g×30包）入り、目安は1日1〜2包です。メーカーは「ため込みがちな日々に健やかバランス」と位置づけています。

**Why:** メーカーによると、和漢植物・野菜・果物など234種類の素材を発酵・熟成させた植物発酵食品で、234種のうち126種類以上が和漢植物です。公式原材料表示は「植物発酵エキス（糖蜜、黒砂糖、ヨモギ、ウコン、その他）（国内製造）、プルーンエキストラクト、植物発酵エキス（糖蜜、黒砂糖、オリゴ糖、ヨモギ、ウコン、ドクダミ、ハスの葉、高麗人参、その他）、黒糖蜜、ガラクトオリゴ糖液糖、植物発酵エキス（デキストリン、糖蜜、黒砂糖、オリゴ糖、ヨモギ、ウコン、ドクダミ、ハスの葉、高麗人参、その他）、はちみつ発酵物、乳酸菌（乳酸菌（殺菌）、デキストリン）、発酵紅参エキス末、酒粕発酵物、穀物発酵エキス末（マルトデキストリン、穀物発酵抽出物）、サンザシ抽出物（デキストリン、サンザシエキス）、乳酸菌生産物質（大豆、乳酸菌）、ホップ乾燥エキス（ホップ抽出物、マルトデキストリン）／アラビアガム、微粒二酸化ケイ素、（一部に卵・乳成分・小麦・りんご・大豆・バナナ・やまいも・キウイフルーツ・オレンジ・ごま・カシューナッツを含む）」です。234種すべての素材名は公式オンライン情報では公表されておらず（「その他」にまとめられています）、乳酸菌数以外の各成分の配合量も公表されていません。

**Features:**

- 内容量：180g（6g×30包）／ペーストタイプの個包装
- 公表されている唯一の配合量：乳酸菌1包あたり1000億個（製造工程中に配合成分として数えた数／メーカー注記）
- 栄養成分表示（1包6gあたり）：エネルギー14.34kcal、たんぱく質0.19g、脂質0.02g、炭水化物3.35g、食塩相当量0.007g
- 234種の素材のうち126種以上が和漢植物（メーカー表示）。全素材名はオンライン未公表
- アレルギー表示：一部に卵・乳成分・小麦・りんご・大豆・バナナ・やまいも・キウイフルーツ・オレンジ・ごま・カシューナッツを含む

**Best for:** ため込みがちで重く感じやすい方、食生活が不規則な方、発酵食品と腸活の習慣を手軽に始めたい方に（メーカーの位置づけによる）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。公式の注意：疾病治療中の方、妊娠・授乳中の方は、使用前に医師または薬剤師に相談してください。原材料にアレルギーのある方は召し上がらないでください（卵・乳成分・小麦・りんご・大豆・バナナ・やまいも・キウイフルーツ・オレンジ・ごま・カシューナッツを含みます）。体質に合わない場合は使用を中止してください。個包装は開封後すぐに食べ、保存はできません。乳幼児の手の届かない所に保管してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Fermented plant extract (234 kinds of materials) — vegetables, fruits and Kampo plants fermented and matured; the base that supports daily rhythm and inner balance
- Fermented red ginseng extract (6-year-root Korean ginseng) — ginseng fermented to support daily energy and condition
- Reishi — a traditional mushroom among the fermented Kampo plants, supporting daily condition
- Lactic acid bacteria — good bacteria that support a balanced gut environment
- Lactic acid bacteria metabolites — the substances good bacteria produce, including short-chain fatty acids, supporting the gut from inside
- Fermented sake lees — its resistant protein feeds good gut bacteria
- Galacto-oligosaccharide — a prebiotic sugar that feeds good bacteria in the gut
- Prune extract — gives the paste its gentle sweetness and supports daily regularity
- Hawthorn extract — a traditional fruit supporting digestion and circulation

**Simplified Chinese (简体中文):**

- 植物发酵提取物（234种素材）——蔬菜、水果与和汉植物经发酵熟成，是帮助日常节奏和内在平衡的基础
- 发酵红参提取物（6年根高丽参）——经发酵的高丽参，帮助日常精力和状态
- 灵芝——发酵和汉植物中的传统菌菇，帮助维持日常状态
- 乳酸菌——帮助肠道环境平衡的好菌
- 乳酸菌生产物质——好菌产生的物质，包括短链脂肪酸，从内部呵护肠道
- 发酵酒粕——其中的抗性蛋白是肠道好菌的食物
- 低聚半乳糖——益生元糖类，是肠道好菌的食物
- 西梅提取物——带来膏体淡淡的甜味，也帮助每日排便规律
- 山楂提取物——帮助消化和循环的传统果实

**Traditional Chinese (繁體中文):**

- 植物發酵萃取物（234種素材）——蔬菜、水果與和漢植物經發酵熟成，是幫助日常節奏和內在平衡的基礎
- 發酵紅參萃取物（6年根高麗參）——經發酵的高麗參，幫助日常精力和狀態
- 靈芝——發酵和漢植物中的傳統菌菇，幫助維持日常狀態
- 乳酸菌——幫助腸道環境平衡的好菌
- 乳酸菌生產物質——好菌產生的物質，包括短鏈脂肪酸，從內部呵護腸道
- 發酵酒粕——其中的抗性蛋白是腸道好菌的食物
- 低聚半乳糖——益生元糖類，是腸道好菌的食物
- 西梅萃取物——帶來膏體淡淡的甜味，也幫助每日排便規律
- 山楂萃取物——幫助消化和循環的傳統果實

**Japanese (日本語):**

- 植物発酵エキス（234種の素材）— 野菜・果物・和漢植物を発酵・熟成させたベースで、毎日のリズムと内側のバランスを支えます
- 発酵紅参エキス（6年根高麗人参）— 発酵させた高麗人参で、毎日の活力とコンディションを支えます
- 霊芝 — 発酵させる和漢植物の一つで、毎日のコンディションを支える伝統的なキノコです
- 乳酸菌 — 腸内環境のバランスを支える善玉菌です
- 乳酸菌生産物質 — 善玉菌が生み出す物質（短鎖脂肪酸など）で、腸を内側から支えます
- 酒粕発酵物 — レジスタントプロテインが腸内の善玉菌のエサになります
- ガラクトオリゴ糖 — 腸内の善玉菌のエサになるプレバイオティクスの糖です
- プルーンエキストラクト — ペーストのやさしい甘みのもとで、毎日のお通じのリズムも支えます
- サンザシ抽出物 — 消化とめぐりを支える伝統的な果実です

#### Customer text by language

##### English (`en`) — NIHONDO nu Fermented Plant Enzyme 234 & Lactic Acid Bacteria (30 sachets)

**Name:** NIHONDO nu Fermented Plant Enzyme 234 & Lactic Acid Bacteria (30 sachets)

**What it does:** A daily fermented-food habit in a paste: 234 kinds of plant materials — vegetables, fruits and Kampo plants — fermented and matured, plus support for the gut. Made for people who feel sluggish and “accumulated”, it supports a healthy daily rhythm and beauty from inside, with a gentle prune sweetness.

**Why it is good:** From Yakunippondo's Kampo-style “nu” series — over half of the 234 fermented materials are Kampo plants, in an easy stick paste you eat straight from the sachet.

**Key features:**

- 1–2 sachets a day, eaten straight from the sachet
- Paste type with a gentle prune sweetness
- Fermented plants plus gut support

**Best suited for:** For busy people who feel “accumulated” and sluggish, eat irregularly, and want an easy fermented-food and gut-care habit.

**Limitations:** If you are under treatment for an illness, or pregnant or breastfeeding, consult a doctor or pharmacist first. Contains egg, milk, wheat, apple, soy, banana, yam, kiwi, orange, sesame and cashew — please check if you have allergies. Stop use if it does not suit you.

**Say to the customer:** “This is a fermented plant paste from a Japanese Kampo shop — 234 kinds of fermented plants with lactic acid bacteria for your gut. One or two sachets a day, eaten straight. It is a food, not a medicine.”

**Dose / how to use (`dose`):** 1–2 sachets a day, straight from the sachet. Eat soon after opening — an opened sachet cannot be stored.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 和汉植物酵素234＆乳酸菌（30包）

**Name:** 药日本堂 nu 和汉植物酵素234＆乳酸菌（30包）

**What it does:** 把发酵食品变成每日习惯的膏状产品：234种植物素材——蔬菜、水果与和汉植物——经发酵熟成，再加上对肠道的呵护。适合总觉得身体“积攒”、沉重的人，帮助维持健康的日常节奏和由内而外的美丽，带淡淡的西梅甜味。

**Why it is good:** 药日本堂汉方风格“nu”系列出品——234种发酵素材中一半以上是和汉植物，做成方便的条状膏体，开袋即食。

**Key features:**

- 每日1〜2包，开袋直接食用
- 膏状，西梅的淡淡甜味
- 发酵植物＋肠道呵护

**Best suited for:** 适合总觉得“积攒”、身体沉重、饮食不规律，想轻松养成发酵食品和肠道护理习惯的忙碌人士。

**Limitations:** 正在接受疾病治疗，或怀孕、哺乳期的人，请先咨询医生或药剂师。含有蛋、乳、小麦、苹果、大豆、香蕉、山药、猕猴桃、橙子、芝麻、腰果，过敏的人请勿食用。如感觉不适合，请停止食用。

**Say to the customer:** “这是日本汉方专卖店的发酵植物膏，234种发酵植物配合乳酸菌呵护肠道。每天1到2包，直接食用。它是食品，不是药品。”

**Dose / how to use (`dose`):** 每日1〜2包，开袋直接食用。开封后请尽快吃完，开过的不能保存。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 和漢植物酵素234＆乳酸菌（30包）

**Name:** 藥日本堂 nu 和漢植物酵素234＆乳酸菌（30包）

**What it does:** 把發酵食品變成每日習慣的膏狀產品：234種植物素材——蔬菜、水果與和漢植物——經發酵熟成，再加上對腸道的呵護。適合總覺得身體「積攢」、沉重的人，幫助維持健康的日常節奏和由內而外的美麗，帶淡淡的西梅甜味。

**Why it is good:** 藥日本堂漢方風格「nu」系列出品——234種發酵素材中一半以上是和漢植物，做成方便的條狀膏體，開袋即食。

**Key features:**

- 每日1〜2包，開袋直接食用
- 膏狀，西梅的淡淡甜味
- 發酵植物＋腸道呵護

**Best suited for:** 適合總覺得「積攢」、身體沉重、飲食不規律，想輕鬆養成發酵食品和腸道護理習慣的忙碌人士。

**Limitations:** 正在接受疾病治療，或懷孕、哺乳期的人，請先諮詢醫生或藥劑師。含有蛋、乳、小麥、蘋果、大豆、香蕉、山藥、奇異果、橙子、芝麻、腰果，過敏的人請勿食用。如感覺不適合，請停止食用。

**Say to the customer:** “這是日本漢方專賣店的發酵植物膏，234種發酵植物配合乳酸菌呵護腸道。每天1到2包，直接食用。它是食品，不是藥品。”

**Dose / how to use (`dose`):** 每日1〜2包，開袋直接食用。開封後請盡快吃完，開過的不能保存。

##### Japanese (日本語) (`ja`) — 和漢植物酵素234＆乳酸菌（NIHONDO nu・30包）

**Name:** 和漢植物酵素234＆乳酸菌（NIHONDO nu・30包）

**What it does:** 発酵食品を毎日の習慣に。和漢植物・野菜・果物など234種類の素材を発酵・熟成させたペーストに、腸を支える素材を合わせました。ため込みがちで重く感じやすい方の、健やかな毎日のリズムと内側からの美しさを支えます。プルーン由来のやさしい甘みです。

**Why it is good:** 漢方専門店・薬日本堂「nu」シリーズの商品です。234種の発酵素材のうち半分以上が和漢植物で、スティック状のペーストをそのまま食べられます。

**Key features:**

- 1日1〜2包目安、そのまま食べるペーストタイプ
- プルーン由来のやさしい甘み
- 発酵植物＋腸を支える素材

**Best suited for:** ため込みがちで重く感じやすい方、食生活が不規則な方、発酵食品と腸活の習慣を手軽に始めたい方に。

**Limitations:** 疾病治療中の方、妊娠・授乳中の方は、医師・薬剤師に相談してからお使いください。卵・乳成分・小麦・りんご・大豆・バナナ・やまいも・キウイフルーツ・オレンジ・ごま・カシューナッツを含みます。アレルギーのある方は召し上がらないでください。体質に合わない場合は使用を中止してください。

**Say to the customer:** 「こちらは漢方専門店の発酵植物ペーストです。234種の発酵植物に乳酸菌を合わせ、腸を支えます。1日1〜2包、そのままお召し上がりください。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日1〜2包を目安に、そのままお召し上がりください。開封後は保存できないので、すぐにお召し上がりください。

### 5.47 薬日本堂 nu 有機 田七人参 — `nu-denshichi`

- **Japanese name:** 薬日本堂 nu 有機 田七人参
- **English name:** NIHONDO nu Organic Sanchi Ginseng (Denshichi)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/nu-denshichi-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** sanchi ginseng notoginseng denshichi organic circulation 田七人参 三七 有機 めぐり 薬日本堂 nu サプリ jas

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「nu」シリーズの田七人参サプリメント（食品）です。医薬品ではなく、承認された効能・効果はありません。有機JAS認証の田七人参根の粉末だけを、有機JAS認証工場で錠剤にした、添加物不使用・純度100％の商品です。目安は1日4〜8粒です。メーカーは「めぐりのよい毎日」に位置づけています。田七人参は収穫まで3〜7年かかる根で、古くは「金不換（金にも換えがたい）」と呼ばれました。

**Why:** 公式の原材料は「有機田七人参末（国内製造）」のみです。サイズは120粒（30g、250mg×120粒）と240粒（60g、250mg×240粒）の2種類がありますが、撮影した箱のサイズは表面からは確定できません（そのため、お客様表示には粒数を出していません）。なお、ある小売店の掲載では1粒あたりサポニン約25mg（2020年測定）との記載がありますが、これは公式オンラインショップの仕様ではなく、スタッフ参考情報です。箱に印刷された有機JASの認証機関「OMIC 第1269号」は、公式オンラインのテキストでは確認できていません。

**Features:**

- 原材料：有機田七人参末（国内製造）のみ — 添加物不使用・純度100％
- サイズは120粒（30g）と240粒（60g）の2種 — 撮影した箱のサイズは表面から未確定
- 栄養成分表示（4粒1gあたり）：エネルギー3.9kcal、たんぱく質0.06g、脂質0.04g、炭水化物0.83g、食塩相当量0.00004g
- 添加物を使っていないため粒が崩れやすく、季節により色の変化があるのは正常（メーカー注記）
- サポニン約25mg/粒は小売店掲載の参考値（2020年測定）で、公式仕様ではありません

**Best for:** めぐりを支え、忙しい毎日をいきいきと過ごしたい方に（メーカーの位置づけによる）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。公式の注意：通院・入院中の方、妊娠・授乳中の方は、使用前に医師または薬剤師に相談してください。体質に合わない場合は使用を中止してください。乳幼児の手の届かないところに保管してください。粒が崩れやすいので衝撃に注意し、濡れた手で扱わないでください。

#### Also in this product (`SUPPORTS`)

**English:**

- Organic sanchi ginseng root powder — a saponin-rich traditional root supporting smooth circulation and daily vitality; organically grown, with no additives

**Simplified Chinese (简体中文):**

- 有机田七人参根粉——富含皂苷的传统根茎，帮助血液顺畅循环和日常活力；有机种植，无添加

**Traditional Chinese (繁體中文):**

- 有機田七人參根粉——富含皂苷的傳統根莖，幫助血液順暢循環和日常活力；有機種植，無添加

**Japanese (日本語):**

- 有機田七人参末 — サポニンを含む伝統的な根で、スムーズなめぐりと毎日の活力を支えます。有機栽培で、添加物は使っていません

#### Customer text by language

##### English (`en`) — NIHONDO nu Organic Sanchi Ginseng (Denshichi)

**Name:** NIHONDO nu Organic Sanchi Ginseng (Denshichi)

**What it does:** Pure organic sanchi ginseng root and nothing else: a traditional root that supports smooth circulation, for lively, energetic days. The root takes 3–7 years to harvest and was historically called “worth more than gold”.

**Why it is good:** From Yakunippondo's Kampo-style “nu” series — a single-ingredient tablet of certified-organic sanchi ginseng root powder, with no additives at all.

**Key features:**

- 4–8 tablets a day with water
- Single ingredient — organic sanchi ginseng root only
- No additives; organic JAS certified material

**Best suited for:** For busy people who want to support their circulation and stay lively and clear through the day.

**Limitations:** If you are under treatment, hospitalised, pregnant or breastfeeding, consult a doctor or pharmacist before use. Stop use if it does not suit you, and keep it away from infants and children.

**Say to the customer:** “This is pure organic sanchi ginseng from a Japanese Kampo shop — nothing added. Four to eight tablets a day with water. It is a food supplement, not a medicine.”

**Dose / how to use (`dose`):** 4–8 tablets a day with water or lukewarm water.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 有机田七人参

**Name:** 药日本堂 nu 有机田七人参

**What it does:** 只有纯有机田七人参根，别无其他：帮助血液顺畅循环的传统根茎，让忙碌的每一天充满活力。田七人参需要3到7年才能收获，古时被称为“金不换”。

**Why it is good:** 药日本堂汉方风格“nu”系列出品——单一成分，只有经有机JAS认证的田七人参根粉压成的片剂，完全不添加其他物质。

**Key features:**

- 每日4〜8粒，用水送服
- 单一成分——只有有机田七人参根
- 无添加；有机JAS认证原料

**Best suited for:** 适合想呵护血液循环、在忙碌中保持活力和清爽状态的人。

**Limitations:** 正在就医、住院，或怀孕、哺乳期的人，请先咨询医生或药剂师。如感觉不适合，请停止食用。请放在婴幼儿接触不到的地方。

**Say to the customer:** “这是日本汉方专卖店的纯有机田七人参，不添加任何其他成分。每天4到8粒，用水送服。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 每日4〜8粒，用水或温水送服。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 有機田七人參

**Name:** 藥日本堂 nu 有機田七人參

**What it does:** 只有純有機田七人參根，別無其他：幫助血液順暢循環的傳統根莖，讓忙碌的每一天充滿活力。田七人參需要3到7年才能收穫，古時被稱為「金不換」。

**Why it is good:** 藥日本堂漢方風格「nu」系列出品——單一成分，只有經有機JAS認證的田七人參根粉壓成的錠劑，完全不添加其他物質。

**Key features:**

- 每日4〜8粒，用水送服
- 單一成分——只有有機田七人參根
- 無添加；有機JAS認證原料

**Best suited for:** 適合想呵護血液循環、在忙碌中保持活力和清爽狀態的人。

**Limitations:** 正在就醫、住院，或懷孕、哺乳期的人，請先諮詢醫生或藥劑師。如感覺不適合，請停止食用。請放在嬰幼兒接觸不到的地方。

**Say to the customer:** “這是日本漢方專賣店的純有機田七人參，不添加任何其他成分。每天4到8粒，用水送服。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 每日4〜8粒，用水或溫水送服。

##### Japanese (日本語) (`ja`) — 有機 田七人参（NIHONDO nu）

**Name:** 有機 田七人参（NIHONDO nu）

**What it does:** 有機の田七人参の根だけ、それ以外は何も入っていません。めぐりを支える伝統の根で、忙しい毎日をいきいきと。収穫まで3〜7年かかる根で、古くは「金不換」と呼ばれました。

**Why it is good:** 漢方専門店・薬日本堂「nu」シリーズの商品です。有機JAS認証の田七人参末だけを錠剤にし、添加物は一切使っていません。

**Key features:**

- 1日4〜8粒目安、水または白湯で
- 原材料は有機田七人参末のみ
- 添加物不使用・有機JAS認証原料

**Best suited for:** めぐりを支え、忙しい毎日をはつらつと過ごしたい方に。

**Limitations:** 通院・入院中の方、妊娠・授乳中の方は、医師・薬剤師に相談してからお使いください。体質に合わない場合は使用を中止してください。乳幼児の手の届かないところに保管してください。

**Say to the customer:** 「こちらは漢方専門店の有機田七人参です。田七人参の粉末だけで、添加物は入っていません。1日4〜8粒を目安にお摂りください。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日4〜8粒を、水または白湯でお召し上がりください。

### 5.48 薬日本堂 nu 源生寿（人参タイプ） — `genseiju-ginseng`

- **Japanese name:** 薬日本堂 nu 源生寿（人参タイプ）
- **English name:** NIHONDO nu GEN-SEI-JU — Ginseng Type (Reishi & Ginseng)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/genseiju-ginseng-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** genseiju reishi ginseng goji 源生寿 霊芝 人参 クコ 灵芝 人參 枸杞 薬日本堂 nu サプリ

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「源生寿（人参タイプ）」です。1981年から続くメーカーのロングセラーで、霊芝をベースにした健康補助食品（食品）です。医薬品ではなく、承認された効能・効果はありません。源生寿には公式に2タイプあり、この人参タイプは霊芝＋おたね人参＋クコの組み合わせです。メーカーは「コンディションに自信がなくて、頑張れない時に」と位置づけています。液体タイプと粒タイプの2形態があります。

**Why:** 公式の原材料表示は、液体タイプが「還元麦芽糖水飴（国内製造）、椎茸エキス、霊芝エキス、クコエキス、おたね人参エキス、りんご果汁、担子菌エキス、梅エキス」（100mLあたり247kcal）、粒タイプが「霊芝エキス末（国内製造）、霊芝末、人参エキス末、でん粉、蜂蜜、クコ末、シトラスファイバー、梅肉エキス、米飴／加工デンプン、シェラック」（2包6粒あたり3.39kcal）です。サイズは液体が300mLと100mL、粒が3粒×60包と3粒×20包です。撮影した箱は、箱絵に人参の根が描かれていることから人参タイプと判別しました（クマ笹タイプに人参は入っていません）が、形態（液体か粒か）とサイズは表面からは確定できません。側面・裏面の写真があれば確定できます。霊芝・人参エキスの配合量は公式オンライン情報では公表されていません。

**Features:**

- 公式原材料（液体）：還元麦芽糖水飴、椎茸エキス、霊芝エキス、クコエキス、おたね人参エキス、りんご果汁、担子菌エキス、梅エキス — 247kcal/100mL
- 公式原材料（粒）：霊芝エキス末、霊芝末、人参エキス末、でん粉、蜂蜜、クコ末、シトラスファイバー、梅肉エキス、米飴／加工デンプン、シェラック — 3.39kcal/2包（6粒）
- サイズ：液体300mL・100mL／粒3粒×60包・3粒×20包
- 撮影した箱の形態とサイズは表面から未確定 — 人参タイプの判別は箱絵の人参の根による（裏面写真で確定可能）
- 霊芝・人参エキスの配合量はオンライン未公表

**Best for:** 毎日のコンディションに自信がなく、頑張りたいのに頑張れないと感じる方に（メーカーの位置づけによる）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。公式の注意：原材料にアレルギーのある方は確認してください。疾病のある方は医師に、薬を服用中の方は医師・薬剤師・登録販売者に相談してからお使いください。体調に異変を感じたら使用を中止して相談してください。乳幼児の手の届かないところに保管してください。液体タイプはよく振って使い（沈殿は正常です）、開封後は冷蔵してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Reishi — the base mushroom of this formula, traditionally used to support daily condition and resilience
- Otane ginseng — ginseng supporting stamina and energy for days when you feel you cannot push yourself
- Goji — a traditional berry supporting daily vitality and eye care in Kampo tradition

**Simplified Chinese (简体中文):**

- 灵芝——本配方的基础菌菇，传统上用于帮助日常状态和韧性
- 御种人参——帮助耐力和精力，在使不上劲的日子里给您支持
- 枸杞——传统浆果，在汉方传统中帮助日常活力和眼睛养护

**Traditional Chinese (繁體中文):**

- 靈芝——本配方的基礎菌菇，傳統上用於幫助日常狀態和韌性
- 御種人參——幫助耐力和精力，在使不上勁的日子裡給您支持
- 枸杞——傳統漿果，在漢方傳統中幫助日常活力和眼睛養護

**Japanese (日本語):**

- 霊芝 — この処方のベースとなるキノコで、毎日のコンディションと粘り強さを支えるために伝統的に使われてきました
- おたね人参 — 「頑張れない」と感じる日の、スタミナと活力を支える人参です
- クコ — 和漢の伝統で、毎日の活力と目のケアを支えてきた果実です

#### Customer text by language

##### English (`en`) — NIHONDO nu GEN-SEI-JU — Ginseng Type (Reishi & Ginseng)

**Name:** NIHONDO nu GEN-SEI-JU — Ginseng Type (Reishi & Ginseng)

**What it does:** A reishi-based traditional health food with ginseng: Nihondo's best-known formula, sold since 1981, for supporting your everyday condition and the strength to keep going on days when you feel you cannot push yourself.

**Why it is good:** The ginseng type of Yakunippondo's long-selling GEN-SEI-JU — reishi as the base, with otane ginseng and goji. It comes as a liquid or as granules.

**Key features:**

- Two forms: a daily liquid, or granule tablets
- Reishi-based, with ginseng and goji
- Nihondo's long-seller since 1981

**Best suited for:** For people whose everyday condition concerns them, who feel they cannot give their best.

**Limitations:** Please check the ingredients if you have allergies. If you have an illness, consult a doctor; if you take medicine, consult a doctor, pharmacist or registered seller before use. Stop and consult if you feel unwell. Keep away from infants and children. For the liquid: shake well — sediment is normal — and refrigerate after opening.

**Say to the customer:** “This is GEN-SEI-JU, a reishi health food from a Japanese Kampo shop, sold since 1981. This is the ginseng type. It comes as a liquid or as granules. It is a food, not a medicine.”

**Dose / how to use (`dose`):** Liquid: 10mL a day, diluted in at least twice as much water or hot water. Granules: 6–12 tablets a day.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 源生寿（人参型）

**Name:** 药日本堂 nu 源生寿（人参型）

**What it does:** 以灵芝为基础、配合人参的传统健康食品：药日本堂自1981年以来最知名的配方，帮助维持日常状态，在觉得使不上劲的日子里给您坚持下去的力量。

**Why it is good:** 药日本堂长销产品“源生寿”的人参型——以灵芝为基础，配合御种人参和枸杞。有液体型和颗粒型两种。

**Key features:**

- 两种形态：每日液体型，或颗粒片剂型
- 以灵芝为基础，配合人参和枸杞
- 药日本堂自1981年的长销产品

**Best suited for:** 适合对自己的日常状态没有信心、想努力却使不上劲的人。

**Limitations:** 对成分过敏的人请先确认原材料。患有疾病的人请咨询医生；正在服药的人请先咨询医生、药剂师或登录贩卖者。如感觉身体不适，请停止食用并咨询。请放在婴幼儿接触不到的地方。液体型：请摇匀后使用（有沉淀是正常的），开封后冷藏。

**Say to the customer:** “这是源生寿，日本汉方专卖店自1981年销售的灵芝健康食品。这一款是人参型，有液体型和颗粒型。它是食品，不是药品。”

**Dose / how to use (`dose`):** 液体型：每日10mL，用2倍以上的水或热水稀释后饮用。颗粒型：每日6〜12粒。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 源生壽（人參型）

**Name:** 藥日本堂 nu 源生壽（人參型）

**What it does:** 以靈芝為基礎、配合人參的傳統健康食品：藥日本堂自1981年以來最知名的配方，幫助維持日常狀態，在覺得使不上勁的日子裡給您堅持下去的力量。

**Why it is good:** 藥日本堂長銷產品「源生壽」的人參型——以靈芝為基礎，配合御種人參和枸杞。有液體型和顆粒型兩種。

**Key features:**

- 兩種形態：每日液體型，或顆粒錠劑型
- 以靈芝為基礎，配合人參和枸杞
- 藥日本堂自1981年的長銷產品

**Best suited for:** 適合對自己的日常狀態沒有信心、想努力卻使不上勁的人。

**Limitations:** 對成分過敏的人請先確認原材料。患有疾病的人請諮詢醫生；正在服藥的人請先諮詢醫生、藥劑師或登錄販賣者。如感覺身體不適，請停止食用並諮詢。請放在嬰幼兒接觸不到的地方。液體型：請搖勻後使用（有沉澱是正常的），開封後冷藏。

**Say to the customer:** “這是源生壽，日本漢方專賣店自1981年銷售的靈芝健康食品。這一款是人參型，有液體型和顆粒型。它是食品，不是藥品。”

**Dose / how to use (`dose`):** 液體型：每日10mL，用2倍以上的水或熱水稀釋後飲用。顆粒型：每日6〜12粒。

##### Japanese (日本語) (`ja`) — 源生寿（人参タイプ）（NIHONDO nu）

**Name:** 源生寿（人参タイプ）（NIHONDO nu）

**What it does:** 霊芝をベースに人参を合わせた伝統の健康食品です。1981年から続く薬日本堂の代表作で、毎日のコンディションを支え、「頑張れない」と感じる日に踏ん張る力をサポートします。

**Why it is good:** 薬日本堂のロングセラー「源生寿」の人参タイプです。霊芝をベースに、おたね人参とクコを合わせています。液体タイプと粒タイプがあります。

**Key features:**

- 液体タイプと粒タイプの2形態
- 霊芝ベース＋人参・クコ
- 1981年からのロングセラー

**Best suited for:** 毎日のコンディションに自信がなく、頑張りたいのに頑張れないと感じる方に。

**Limitations:** 原材料にアレルギーのある方はご確認ください。疾病のある方は医師に、薬を服用中の方は医師・薬剤師・登録販売者に相談してからお使いください。体調に異変を感じたら使用を中止して相談してください。乳幼児の手の届かないところに保管してください。液体タイプはよく振ってお使いください（沈殿は正常です）。開封後は冷蔵してください。

**Say to the customer:** 「こちらは源生寿です。1981年から続く、漢方専門店の霊芝の健康食品で、こちらは人参タイプです。液体と粒の2タイプがあります。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 液体タイプ：1日10mLを、2倍以上の水またはお湯で薄めて。粒タイプ：1日6〜12粒が目安です。

### 5.49 薬日本堂 nu 源生寿（クマ笹タイプ） — `genseiju-kumazasa`

- **Japanese name:** 薬日本堂 nu 源生寿（クマ笹タイプ）
- **English name:** NIHONDO nu GEN-SEI-JU — Kumazasa Type (Reishi & Bamboo Leaf)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/genseiju-kumazasa-photo.jpg`
- **Official source recorded in the Space:** https://nihondo-shop.com/
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** genseiju reishi kumazasa bamboo 源生寿 霊芝 クマ笹 熊笹 灵芝 竹叶 竹葉 薬日本堂 nu サプリ

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂の「源生寿（クマ笹タイプ）」です。1981年から続くメーカーのロングセラーで、霊芝をベースにした健康補助食品（食品）です。医薬品ではなく、承認された効能・効果はありません。源生寿のもう一つの公式タイプで、霊芝＋クマ笹の組み合わせで、人参もクコも入っていません。メーカーは「身体に自信はあるけれど、ストレス社会で頑張り続けたい時に」と位置づけています。液体タイプと粒タイプの2形態があります。

**Why:** 公式の原材料表示は、液体タイプが「還元麦芽糖水飴（国内製造）、クマ笹エキス、椎茸エキス、霊芝エキス、りんご果汁、担子菌エキス、梅エキス」（100mLあたり245kcal）、粒タイプが「霊芝エキス末（国内製造）、クマ笹末、霊芝末、蜂蜜、でん粉、梅肉エキス、米飴／プルラン、加工デンプン、シェラック」（2包6粒あたり3.32kcal）です。サイズは液体が300mLと100mL、粒が3粒×60包と3粒×20包です。撮影した箱は、箱絵が霊芝と笹の葉で人参の根がなく、この処方に人参が含まれないことから消去法でクマ笹タイプと判別しました。形態（液体か粒か）とサイズは未確定です。また、メーカーは源生寿のパッケージを順次変更しているため、側面・裏面の写真があればすべて確定できます。

**Features:**

- 公式原材料（液体）：還元麦芽糖水飴、クマ笹エキス、椎茸エキス、霊芝エキス、りんご果汁、担子菌エキス、梅エキス — 245kcal/100mL
- 公式原材料（粒）：霊芝エキス末、クマ笹末、霊芝末、蜂蜜、でん粉、梅肉エキス、米飴／プルラン、加工デンプン、シェラック — 3.32kcal/2包（6粒）
- サイズ：液体300mL・100mL／粒3粒×60包・3粒×20包
- 人参・クコは含まれていません（人参タイプとの違い）
- 撮影した箱の形態とサイズは未確定 — タイプは箱絵からの消去法による判別。メーカーはパッケージを順次変更中

**Best for:** 基本的には元気だが、ストレスの多い毎日でも頑張り続けたい方に（メーカーの位置づけによる）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。公式の注意：原材料にアレルギーのある方は確認してください。疾病のある方は医師に、薬を服用中の方は医師・薬剤師・登録販売者に相談してからお使いください。体調に異変を感じたら使用を中止して相談してください。乳幼児の手の届かないところに保管してください。液体タイプはよく振って使い（沈殿は正常です）、開封後は冷蔵してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Reishi — the base mushroom of this formula, traditionally used to support daily condition and resilience
- Kumazasa — a traditional bamboo leaf used in Kampo tradition to support daily freshness and condition

**Simplified Chinese (简体中文):**

- 灵芝——本配方的基础菌菇，传统上用于帮助日常状态和韧性
- 熊笹——和汉传统中使用的竹叶，帮助日常的清爽感和状态

**Traditional Chinese (繁體中文):**

- 靈芝——本配方的基礎菌菇，傳統上用於幫助日常狀態和韌性
- 熊笹——和漢傳統中使用的竹葉，幫助日常的清爽感和狀態

**Japanese (日本語):**

- 霊芝 — この処方のベースとなるキノコで、毎日のコンディションと粘り強さを支えるために伝統的に使われてきました
- クマ笹 — 毎日の爽やかさとコンディションを支えるために、和漢の伝統で使われてきた笹の葉です

#### Customer text by language

##### English (`en`) — NIHONDO nu GEN-SEI-JU — Kumazasa Type (Reishi & Bamboo Leaf)

**Name:** NIHONDO nu GEN-SEI-JU — Kumazasa Type (Reishi & Bamboo Leaf)

**What it does:** The reishi-based GEN-SEI-JU formula with kumazasa leaf instead of ginseng: traditional support for people who are basically well but want to keep going strong through stressful days.

**Why it is good:** The kumazasa type of Yakunippondo's long-selling GEN-SEI-JU — reishi as the base, with kumazasa (bamboo leaf), and no ginseng. It comes as a liquid or as granules.

**Key features:**

- Two forms: a daily liquid, or granule tablets
- Reishi-based, with kumazasa leaf — no ginseng
- Nihondo's long-seller since 1981

**Best suited for:** For people who feel basically healthy but want support to keep working hard in a stressful daily life.

**Limitations:** Please check the ingredients if you have allergies. If you have an illness, consult a doctor; if you take medicine, consult a doctor, pharmacist or registered seller before use. Stop and consult if you feel unwell. Keep away from infants and children. For the liquid: shake well — sediment is normal — and refrigerate after opening.

**Say to the customer:** “This is GEN-SEI-JU, a reishi health food from a Japanese Kampo shop, sold since 1981. This is the kumazasa type, with bamboo leaf and no ginseng. It comes as a liquid or as granules. It is a food, not a medicine.”

**Dose / how to use (`dose`):** Liquid: 10mL a day, diluted in at least twice as much water or hot water. Granules: 6–12 tablets a day.

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 nu 源生寿（熊笹型）

**Name:** 药日本堂 nu 源生寿（熊笹型）

**What it does:** 以灵芝为基础的源生寿配方，用熊笹叶代替人参：为基本健康、但想在充满压力的日子里继续努力的人提供传统支持。

**Why it is good:** 药日本堂长销产品“源生寿”的熊笹型——以灵芝为基础，配合熊笹（竹叶），不含人参。有液体型和颗粒型两种。

**Key features:**

- 两种形态：每日液体型，或颗粒片剂型
- 以灵芝为基础，配合熊笹叶——不含人参
- 药日本堂自1981年的长销产品

**Best suited for:** 适合自觉基本健康、但想在压力大的日常生活中继续努力的人。

**Limitations:** 对成分过敏的人请先确认原材料。患有疾病的人请咨询医生；正在服药的人请先咨询医生、药剂师或登录贩卖者。如感觉身体不适，请停止食用并咨询。请放在婴幼儿接触不到的地方。液体型：请摇匀后使用（有沉淀是正常的），开封后冷藏。

**Say to the customer:** “这是源生寿，日本汉方专卖店自1981年销售的灵芝健康食品。这一款是熊笹型，含竹叶、不含人参。有液体型和颗粒型。它是食品，不是药品。”

**Dose / how to use (`dose`):** 液体型：每日10mL，用2倍以上的水或热水稀释后饮用。颗粒型：每日6〜12粒。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 nu 源生壽（熊笹型）

**Name:** 藥日本堂 nu 源生壽（熊笹型）

**What it does:** 以靈芝為基礎的源生壽配方，用熊笹葉代替人參：為基本健康、但想在充滿壓力的日子裡繼續努力的人提供傳統支持。

**Why it is good:** 藥日本堂長銷產品「源生壽」的熊笹型——以靈芝為基礎，配合熊笹（竹葉），不含人參。有液體型和顆粒型兩種。

**Key features:**

- 兩種形態：每日液體型，或顆粒錠劑型
- 以靈芝為基礎，配合熊笹葉——不含人參
- 藥日本堂自1981年的長銷產品

**Best suited for:** 適合自覺基本健康、但想在壓力大的日常生活中繼續努力的人。

**Limitations:** 對成分過敏的人請先確認原材料。患有疾病的人請諮詢醫生；正在服藥的人請先諮詢醫生、藥劑師或登錄販賣者。如感覺身體不適，請停止食用並諮詢。請放在嬰幼兒接觸不到的地方。液體型：請搖勻後使用（有沉澱是正常的），開封後冷藏。

**Say to the customer:** “這是源生壽，日本漢方專賣店自1981年銷售的靈芝健康食品。這一款是熊笹型，含竹葉、不含人參。有液體型和顆粒型。它是食品，不是藥品。”

**Dose / how to use (`dose`):** 液體型：每日10mL，用2倍以上的水或熱水稀釋後飲用。顆粒型：每日6〜12粒。

##### Japanese (日本語) (`ja`) — 源生寿（クマ笹タイプ）（NIHONDO nu）

**Name:** 源生寿（クマ笹タイプ）（NIHONDO nu）

**What it does:** 霊芝をベースにした源生寿の処方に、人参の代わりにクマ笹を合わせました。基本的には元気でも、ストレスの多い毎日を頑張り続けたい方への伝統的なサポートです。

**Why it is good:** 薬日本堂のロングセラー「源生寿」のクマ笹タイプです。霊芝をベースにクマ笹を合わせ、人参は入っていません。液体タイプと粒タイプがあります。

**Key features:**

- 液体タイプと粒タイプの2形態
- 霊芝ベース＋クマ笹（人参は不使用）
- 1981年からのロングセラー

**Best suited for:** 基本的には元気だが、ストレスの多い毎日でも頑張り続けたい方に。

**Limitations:** 原材料にアレルギーのある方はご確認ください。疾病のある方は医師に、薬を服用中の方は医師・薬剤師・登録販売者に相談してからお使いください。体調に異変を感じたら使用を中止して相談してください。乳幼児の手の届かないところに保管してください。液体タイプはよく振ってお使いください（沈殿は正常です）。開封後は冷蔵してください。

**Say to the customer:** 「こちらは源生寿です。1981年から続く、漢方専門店の霊芝の健康食品で、こちらはクマ笹タイプです。人参は入っていません。液体と粒の2タイプがあります。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 液体タイプ：1日10mLを、2倍以上の水またはお湯で薄めて。粒タイプ：1日6〜12粒が目安です。

### 5.50 薬日本堂 NMN 88800 — `nmn88800`

- **Japanese name:** 薬日本堂 NMN 88800
- **English name:** Yakunippondo NMN 88800 (320 capsules)
- **Brand key:** `nihondo`
- **Category:** `supplement`
- **Maker:** 薬日本堂
- **Size:** 320粒
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/nmn88800-photo.jpg`
- **Tags:** `quality`
- **Concerns:** `fatigue`
- **Search keywords (`kw`):** nmn 88800 pqq 5-ala reishi ginseng supplement 薬日本堂 サプリ

#### Staff-only detail (Japanese)

**What it is:** 漢方専門店・薬日本堂のNMNサプリメント（食品）です。このページはパッケージ表面の情報だけで作られています。2026年11月15日時点で、「NMN 88800」についての公式オンライン情報は存在しません（メーカーの公式オンラインショップに掲載があるのは、処方の異なる別商品「NMN 50000」だけです。そのデータは本品には使っていません）。箱の表面では、320粒入り、1日2カプセルが目安とされています。日本製です。

**Why:** 箱の表面に表示されている素材は、PQQ、5-ALA、国産赤霊芝、6年根発酵高麗人参、燕窩、橘皮、肉蓯蓉、百香果種子です。全原材料、各成分の配合量、「88800」の意味、分類、パッケージの注意書きはすべて未確認です。箱の裏面・側面の写真が1枚あれば、このページを完成できます。「88800」の意味は案内しないでください。

**Features:**

- 箱表面の情報のみで作成（2026年11月15日時点で公式オンライン情報なし）
- 320粒入り／1日2カプセル目安（箱表面の表示）
- 箱表面の表示素材：PQQ、5-ALA、国産赤霊芝、6年根発酵高麗人参、燕窩、橘皮、肉蓯蓉、百香果種子
- 日本製（箱表面の表示）
- 全原材料・配合量・「88800」の意味・注意書きは未確認 — 裏面写真で確定可能。別商品NMN 50000のデータは流用していません

**Best for:** エイジングケアと活力、内側からの美しさのために、NMNの習慣をしっかり取り入れたい方に（箱表面の表示による位置づけ）。

**Limits / cautions:** 食品であり医薬品ではなく、承認された効能・効果はありません。パッケージの注意書きは未確認です。妊娠中・授乳中の方、服薬中の方は、購入前に薬剤師・登録販売者に相談するよう案内してください。詳細はパッケージで確認中です。

#### Also in this product (`SUPPORTS`)

**English:**

- NMN — the core age-care ingredient, supporting youthful daily vitality
- PQQ — supports the body's energy production
- 5-ALA — supports daily energy production
- Domestic red reishi — a traditional mushroom supporting daily condition
- Fermented Korean ginseng, 6-year root — fermented ginseng supporting stamina against fatigue
- Edible bird's nest — a traditional beauty ingredient supporting beauty care from inside
- Citrus unshiu peel — a traditional Kampo peel supporting stomach comfort and circulation
- Cistanche — the “desert ginseng”, a traditional stamina ingredient
- Passionfruit seeds — a seed ingredient known for piceatannol, supporting beauty and antioxidant care

**Simplified Chinese (简体中文):**

- NMN——核心的年龄保养成分，帮助保持年轻的日常活力
- PQQ——帮助身体产生能量
- 5-ALA——帮助日常能量生成
- 国产赤灵芝——帮助日常状态的传统菌菇
- 6年根发酵高丽参——经发酵的人参，帮助对抗疲劳、维持耐力
- 燕窝——传统的美容素材，从内部呵护美丽
- 橘皮——传统和汉果皮，帮助肠胃舒适和血液循环
- 肉苁蓉——被称为“沙漠人参”的传统耐力素材
- 百香果种子——以白皮杉醇为人知的种子素材，帮助美丽和抗氧化护理

**Traditional Chinese (繁體中文):**

- NMN——核心的年齡保養成分，幫助保持年輕的日常活力
- PQQ——幫助身體產生能量
- 5-ALA——幫助日常能量生成
- 國產赤靈芝——幫助日常狀態的傳統菌菇
- 6年根發酵高麗參——經發酵的人參，幫助對抗疲勞、維持耐力
- 燕窩——傳統的美容素材，從內部呵護美麗
- 橘皮——傳統和漢果皮，幫助腸胃舒適和血液循環
- 肉蓯蓉——被稱為「沙漠人參」的傳統耐力素材
- 百香果種子——以白皮杉醇為人知的種子素材，幫助美麗和抗氧化護理

**Japanese (日本語):**

- NMN — エイジングケアの中心成分で、若々しい毎日の活力を支えます
- PQQ — 体のエネルギーづくりを支えます
- 5-ALA — 毎日のエネルギーづくりを支えます
- 国産赤霊芝 — 毎日のコンディションを支える伝統的なキノコです
- 6年根発酵高麗人参 — 発酵させた高麗人参で、疲れに負けないスタミナを支えます
- 燕窩 — 内側からの美しさを支える、伝統的な美容素材です
- 橘皮 — おなかの心地よさとめぐりを支える、伝統的な和漢の果皮です
- 肉蓯蓉 — 「砂漠の人参」と呼ばれる、伝統的なスタミナ素材です
- 百香果種子 — ピセアタンノールで知られる種子素材で、美しさと抗酸化ケアを支えます

#### Customer text by language

##### English (`en`) — Yakunippondo NMN 88800 (320 capsules)

**Name:** Yakunippondo NMN 88800 (320 capsules)

**What it does:** A high-content NMN age-care supplement reinforced with PQQ, 5-ALA and traditional Kampo ingredients — for youthful, energetic daily vitality as you age.

**Why it is good:** Yakunippondo's NMN in its largest presentation, with PQQ, 5-ALA, domestic red reishi and fermented Korean ginseng alongside the NMN.

**Key features:**

- 2 capsules a day
- With PQQ, 5-ALA and Kampo ingredients
- Made in Japan

**Best suited for:** For people who want a full-strength NMN habit for age care, energy and beauty from inside.

**Limitations:** Details are being confirmed from the package; if you are pregnant, breastfeeding or taking medicine, check with a pharmacist or registered seller before use.

**Say to the customer:** “This is Yakunippondo's NMN supplement, with PQQ, 5-ALA and Kampo ingredients like red reishi and fermented ginseng. Two capsules a day. It is a food supplement, not a medicine.”

**Dose / how to use (`dose`):** 2 capsules a day (guide amount printed on the box).

##### Simplified Chinese (简体中文) (`sc`) — 药日本堂 NMN 88800（320粒）

**Name:** 药日本堂 NMN 88800（320粒）

**What it does:** 高含量NMN年龄保养保健品，配合PQQ、5-ALA和传统和汉素材——为随着年龄增长依然保持年轻、充满活力的每一天。

**Why it is good:** 药日本堂大规格的NMN产品，在NMN之外还配合了PQQ、5-ALA、国产赤灵芝和发酵高丽参。

**Key features:**

- 每日2粒胶囊
- 配合PQQ、5-ALA与和汉素材
- 日本制造

**Best suited for:** 适合想认真养成NMN习惯、为年龄保养、活力和由内而外的美丽努力的人。

**Limitations:** 详细内容正在向包装确认中；怀孕、哺乳期或正在服药的人，请先向药剂师或登录贩卖者咨询后再使用。

**Say to the customer:** “这是药日本堂的NMN保健品，配合PQQ、5-ALA，以及赤灵芝、发酵人参等和汉素材。每天2粒胶囊。它是保健食品，不是药品。”

**Dose / how to use (`dose`):** 每日2粒胶囊（包装上标注的参考量）。

##### Traditional Chinese (繁體中文) (`tc`) — 藥日本堂 NMN 88800（320粒）

**Name:** 藥日本堂 NMN 88800（320粒）

**What it does:** 高含量NMN年齡保養保健品，配合PQQ、5-ALA和傳統和漢素材——為隨著年齡增長依然保持年輕、充滿活力的每一天。

**Why it is good:** 藥日本堂大規格的NMN產品，在NMN之外還配合了PQQ、5-ALA、國產赤靈芝和發酵高麗參。

**Key features:**

- 每日2粒膠囊
- 配合PQQ、5-ALA與和漢素材
- 日本製造

**Best suited for:** 適合想認真養成NMN習慣、為年齡保養、活力和由內而外的美麗努力的人。

**Limitations:** 詳細內容正在向包裝確認中；懷孕、哺乳期或正在服藥的人，請先向藥劑師或登錄販賣者諮詢後再使用。

**Say to the customer:** “這是藥日本堂的NMN保健品，配合PQQ、5-ALA，以及赤靈芝、發酵人參等和漢素材。每天2粒膠囊。它是保健食品，不是藥品。”

**Dose / how to use (`dose`):** 每日2粒膠囊（包裝上標註的參考量）。

##### Japanese (日本語) (`ja`) — 薬日本堂 NMN 88800（320粒）

**Name:** 薬日本堂 NMN 88800（320粒）

**What it does:** 高含有のNMNエイジングケアサプリメントに、PQQ、5-ALAと伝統的な和漢素材を合わせました。年齢を重ねても、若々しく活力のある毎日のために。

**Why it is good:** 薬日本堂のNMNの大容量タイプです。NMNに加えて、PQQ、5-ALA、国産赤霊芝、発酵高麗人参を合わせています。

**Key features:**

- 1日2カプセル目安
- PQQ・5-ALA・和漢素材を配合
- 日本製

**Best suited for:** エイジングケアと活力、内側からの美しさのために、NMNの習慣をしっかり取り入れたい方に。

**Limitations:** 詳細はパッケージで確認中です。妊娠中・授乳中の方、服薬中の方は、薬剤師・登録販売者に確認してからお使いください。

**Say to the customer:** 「こちらは薬日本堂のNMNサプリメントです。PQQや5-ALA、赤霊芝や発酵高麗人参などの和漢素材も入っています。1日2カプセル目安です。医薬品ではなく食品です。」

**Dose / how to use (`dose`):** 1日2カプセルが目安です（箱表面の表示）。

### 5.51 エスセレクト ハリープレミアムNX — `hari-premium-nx`

- **Japanese name:** エスセレクト ハリープレミアムNX
- **English name:** S SELECT Hari Premium NX (54 tablets)
- **Brand key:** `sselect`
- **Category:** `medicine`
- **Maker:** S SELECT エスセレクト
- **Size:** 54錠
- **OTC classification:** 指定第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/hari-nx-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `pain`
- **Search keywords (`kw`):** hari premium nx cold medicine fever sore throat cough phlegm runny nose blocked nose acetaminophen mequitazine tranexamic ハリープレミアム かぜ 風邪 感冒薬 総合感冒薬 発熱 のど 咳 たん 鼻水 鼻づまり 感冒药 感冒藥 发烧 發燒 喉咙 喉嚨 咳嗽 小林薬品 エスセレクト

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「S SELECT」の総合感冒薬で、指定第2類医薬品です。製造販売元は小林薬品工業株式会社（お客様相談室 0120-584-419）。54錠入り（36錠入りもあります）。セルフメディケーション税制対象です。箱には丸囲みの「②」マーク（指定第2類）があります（一部のデータベースでは第2類と転記されることがありますが、箱の表示が正です）。公式の効能・効果は、かぜの諸症状（のどの痛み、発熱、悪寒、頭痛、鼻水、鼻づまり、くしゃみ、せき、たん、関節の痛み、筋肉の痛み）の緩和です。アセトアミノフェンが主成分で、イブプロフェンは入っていません。

**Why:** 9錠中（1日量）にアセトアミノフェン900mg（かぜ薬製造販売承認基準の最大量）、のどの炎症に働くトラネキサム酸420mgとカンゾウ乾燥エキス120mg、たんを出しやすくするブロムヘキシン塩酸塩12mg、抗ヒスタミン剤メキタジン4mgなどを配合しています。箱の「眠くなりにくい」はメキタジンに基づく表示ですが、添付文書では服用後の運転・機械の操作は禁止されています。服用期間については「長期連用しないこと」とされており、日数の上限は定められていません（ハリーエースプレミアムαの「5日間を超えて服用しないこと」とは異なります）。

**Features:**

- 成分・分量（9錠中）：アセトアミノフェン900mg、トラネキサム酸420mg、ブロムヘキシン塩酸塩12mg、ジヒドロコデインリン酸塩24mg、dl-メチルエフェドリン塩酸塩60mg、メキタジン4mg、無水カフェイン75mg、カンゾウ乾燥エキス120mg（カンゾウ937.5mgに相当）、チアミンジスルフィド（ビタミンB1）24mg、リボフラビン（ビタミンB2）12mg
- 添加物：ヒドロキシプロピルセルロース、CMC-Ca、メチルセルロース、ステアリン酸Mg、ケイ酸Al、還元麦芽糖水アメ、乳糖水和物、セルロース、ヒプロメロース、マクロゴール、酸化チタン、カルナウバロウ、黄色5号
- 用法・用量：15歳以上 1回3錠・1日3回、食後なるべく30分以内に水または白湯で服用。15歳未満は服用しないこと
- 指定第2類医薬品／セルフメディケーション税制対象／36錠・54錠の2サイズ
- 製造販売元：小林薬品工業株式会社（お客様相談室 0120-584-419）

**Best for:** 発熱・のどの痛み・鼻水・鼻づまり・せき・たんなど、かぜの症状が一通りそろった15歳以上の方で、アセトアミノフェン系のかぜ薬を希望する方に。

**Limits / cautions:** 公式の注意事項：他のかぜ薬、解熱鎮痛薬、鎮静薬、鎮咳去痰薬、抗ヒスタミン剤を含む他の内服薬（鼻炎用内服薬、乗物酔い薬、アレルギー用薬など）と併用しないこと。服用後は眠気が出ることがあるため、運転・機械の操作をしないこと（箱の「眠くなりにくい」表示でも同じです）。服用前後の飲酒はしないこと。服用できない方：15歳未満、本剤やその成分でアレルギーを起こしたことがある方、かぜ薬・解熱鎮痛薬でぜんそくを起こしたことがある方。授乳中は服用しないか、服用中は授乳を避けること。長期連用しないこと（日数の上限の定めはなし）。5〜6回服用しても改善しない場合は服用を中止して相談すること。服用前に相談が必要な方：医師の治療を受けている方、妊婦・妊娠の可能性がある方、高齢者、薬でアレルギーを起こしたことがある方、高熱・排尿困難のある方、甲状腺機能障害、糖尿病、心臓病、高血圧、肝臓病、腎臓病、胃・十二指腸潰瘍、緑内障、血栓のある方（脳血栓、心筋梗塞、血栓性静脈炎）、血栓症を起こすおそれのある方、呼吸機能障害、閉塞性睡眠時無呼吸症候群、肥満症の方。注意すべき重い症状：ショック（アナフィラキシー）、皮膚粘膜眼症候群、中毒性表皮壊死融解症、急性汎発性発疹性膿疱症、薬剤性過敏症症候群、肝機能障害、腎障害、間質性肺炎、ぜんそく、血小板減少、呼吸抑制。

#### Also in this product (`SUPPORTS`)

**English:**

- Acetaminophen 900mg (per 9 tablets — one day's amount) — brings down fever and eases pain: headache, throat pain, joint and muscle pain. This is the maximum daily amount under the cold-medicine approval standard
- Tranexamic acid 420mg — calms inflammation of the throat, easing pain and swelling
- Bromhexine hydrochloride 12mg — thins, loosens and moves out phlegm
- Dihydrocodeine phosphate 24mg — calms coughs
- dl-Methylephedrine hydrochloride 60mg — opens the airways, easing cough and congestion
- Mequitazine 4mg — an antihistamine that eases runny nose, blocked nose and sneezing; a later-generation type the box describes as less likely to cause drowsiness (but do not drive after taking it — see the cautions below)
- Anhydrous caffeine 75mg — helps the pain reliever work
- Licorice dry extract 120mg (from 937.5mg of licorice) — works with the tranexamic acid on throat inflammation
- Thiamine disulfide (vitamin B1) 24mg — replenishes vitamin B1, which a cold drains
- Riboflavin (vitamin B2) 12mg — replenishes vitamin B2; it can turn urine yellow, which the label says is nothing to worry about

**Simplified Chinese (简体中文):**

- 对乙酰氨基酚900mg（每9片＝每日量）——退烧并缓解疼痛：头痛、喉咙痛、关节和肌肉痛。这是感冒药批准标准中的每日最大量
- 氨甲环酸420mg——镇静喉咙炎症，缓解疼痛和肿胀
- 盐酸溴己新12mg——稀释痰液，帮助痰松动排出
- 磷酸二氢可待因24mg——镇咳
- dl-盐酸甲基麻黄碱60mg——扩张气道，缓解咳嗽和鼻塞
- 美喹他嗪4mg——抗组胺药，缓解流鼻涕、鼻塞和打喷嚏；属于较新型，包装上标注“不易嗜睡”（但服药后请勿驾驶，详见下方注意事项）
- 无水咖啡因75mg——帮助止痛成分发挥作用
- 甘草干燥提取物120mg（相当于甘草937.5mg）——与氨甲环酸一起针对喉咙炎症
- 二硫化硫胺（维生素B1）24mg——补充感冒时消耗的维生素B1
- 核黄素（维生素B2）12mg——补充维生素B2；可能使尿液变黄，说明书表示无需担心

**Traditional Chinese (繁體中文):**

- 對乙酰氨基酚900mg（每9片＝每日量）——退燒並緩解疼痛：頭痛、喉嚨痛、關節和肌肉痛。這是感冒藥批准標準中的每日最大量
- 氨甲環酸420mg——鎮靜喉嚨炎症，緩解疼痛和腫脹
- 鹽酸溴己新12mg——稀釋痰液，幫助痰鬆動排出
- 磷酸二氫可待因24mg——鎮咳
- dl-鹽酸甲基麻黃鹼60mg——擴張氣道，緩解咳嗽和鼻塞
- 美喹他嗪4mg——抗組織胺藥，緩解流鼻涕、鼻塞和打噴嚏；屬於較新型，包裝上標註「不易嗜睡」（但服藥後請勿駕駛，詳見下方注意事項）
- 無水咖啡因75mg——幫助止痛成分發揮作用
- 甘草乾燥萃取物120mg（相當於甘草937.5mg）——與氨甲環酸一起針對喉嚨炎症
- 二硫化硫胺（維生素B1）24mg——補充感冒時消耗的維生素B1
- 核黃素（維生素B2）12mg——補充維生素B2；可能使尿液變黃，說明書表示無需擔心

**Japanese (日本語):**

- アセトアミノフェン900mg（9錠中＝1日量） — 熱を下げ、頭痛・のどの痛み・関節や筋肉の痛みをやわらげます。かぜ薬の承認基準における最大量です
- トラネキサム酸420mg — のどの炎症を鎮め、痛みや腫れをやわらげます
- ブロムヘキシン塩酸塩12mg — たんを薄くして、出しやすくします
- ジヒドロコデインリン酸塩24mg — せきを鎮めます
- dl-メチルエフェドリン塩酸塩60mg — 気道を広げ、せきや鼻づまりをやわらげます
- メキタジン4mg — 鼻水・鼻づまり・くしゃみを抑える抗ヒスタミン剤。新しいタイプで、箱には「眠くなりにくい」とあります（ただし服用後の運転はできません。下の注意点をご覧ください）
- 無水カフェイン75mg — 鎮痛成分の働きを助けます
- カンゾウ乾燥エキス120mg（カンゾウ937.5mgに相当） — トラネキサム酸と一緒に、のどの炎症に働きます
- チアミンジスルフィド（ビタミンB1）24mg — かぜで消耗するビタミンB1を補います
- リボフラビン（ビタミンB2）12mg — ビタミンB2を補います。尿が黄色くなることがありますが、表示では心配ないとされています

#### Customer text by language

##### English (`en`) — S SELECT Hari Premium NX (54 tablets)

**Name:** S SELECT Hari Premium NX (54 tablets)

**What it does:** A comprehensive cold medicine for the full set of cold symptoms on its label: sore throat, fever, chills, headache, runny nose, blocked nose, sneezing, cough, phlegm, joint pain and muscle pain. It is acetaminophen-based (no ibuprofen): tranexamic acid and licorice extract target throat inflammation, and bromhexine works on phlegm.

**Why it is good:** Built around acetaminophen 900mg a day — the maximum under the cold-medicine approval standard — with tranexamic acid and licorice extract for the throat, bromhexine for phlegm, and mequitazine, a later-generation antihistamine positioned as less likely to cause drowsiness.

**Key features:**

- Acetaminophen-based cold medicine — no ibuprofen
- All ingredient amounts are per 9 tablets (one day: 3 tablets, 3 times a day)
- Dosage: age 15 and over — 3 tablets, 3 times a day, within 30 minutes after a meal where possible; under 15 — do NOT take

**Best suited for:** People 15 and over with a full set of cold symptoms — fever, sore throat, runny or blocked nose, cough with phlegm — who want an acetaminophen-based cold medicine.

**Limitations:** From the official label: never take together with other cold medicines, fever/pain medicines, sedatives, cough & phlegm medicines, or other products containing antihistamines (including nasal, travel-sickness and allergy medicines). Do not drive or operate machinery after taking it — drowsiness can still occur, even though the box says “less drowsy”. Do not drink alcohol before or after taking it. Do NOT use if you are under 15, have had an allergic reaction to this medicine or its ingredients, or cold or fever/pain medicine has ever triggered your asthma. If you are breastfeeding, do not take it, or stop breastfeeding while taking it. Do not keep taking it for a long period. If symptoms do not improve after 5–6 doses, stop and consult a doctor, pharmacist or registered seller. Consult a pharmacist or registered seller BEFORE use if you are pregnant, being treated for an illness, elderly, or have liver, kidney or heart disease, high blood pressure, diabetes, a thyroid disorder, glaucoma, or a blood clot / thrombosis risk.

**Say to the customer:** “This is a Japanese cold medicine with acetaminophen — no ibuprofen. Three tablets, three times a day after meals, for age 15 and over only. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Age 15 and over: 3 tablets at a time, 3 times a day, with water or lukewarm water, within 30 minutes after a meal where possible. Under 15: do NOT take this medicine.

##### Simplified Chinese (简体中文) (`sc`) — S SELECT Hari Premium NX（54片）

**Name:** S SELECT Hari Premium NX（54片）

**What it does:** 综合感冒药，针对说明书所列的感冒各种症状：喉咙痛、发烧、发冷、头痛、流鼻涕、鼻塞、打喷嚏、咳嗽、有痰、关节痛、肌肉痛。以对乙酰氨基酚为主成分（不含布洛芬）：氨甲环酸和甘草提取物针对喉咙炎症，溴己新帮助化痰排痰。

**Why it is good:** 以每日对乙酰氨基酚900mg（感冒药批准标准的每日最大量）为核心，配合针对喉咙炎症的氨甲环酸与甘草提取物、帮助排痰的溴己新，以及据称不易引起嗜睡的较新型抗组胺药美喹他嗪。

**Key features:**

- 对乙酰氨基酚型综合感冒药（不含布洛芬）
- 成分含量均为每9片（每日量：每次3片、每日3次）的标示
- 用法用量：15岁以上 每次3片、每日3次，尽量在饭后30分钟内服用；15岁以下请勿服用

**Best suited for:** 适合15岁以上、发烧、喉咙痛、流鼻涕或鼻塞、咳嗽有痰等感冒症状齐全，且想选择对乙酰氨基酚型感冒药的人。

**Limitations:** 据官方说明书：请勿与其他感冒药、退烧止痛药、镇静剂、止咳化痰药，或其他含抗组胺成分的内服药（包括鼻炎内服药、晕车药、过敏药等）同服。服药后即使包装上写着“不易嗜睡”，仍可能出现困倦，请勿驾驶或操作机械。服药前后请勿饮酒。以下人群请勿服用：15岁以下；曾对本品或其成分过敏者；曾因感冒药或退烧止痛药引发哮喘者。哺乳期请勿服用，或服药期间停止哺乳。请勿长期连续服用。服用5–6次后症状仍无改善时，请停药并咨询医生、药剂师或登录贩卖者。怀孕、正在接受治疗、老年人，以及患有肝病、肾病、心脏病、高血压、糖尿病、甲状腺疾病、青光眼，或有血栓风险的人，请在服用前先咨询药剂师或登录贩卖者。

**Say to the customer:** “这是对乙酰氨基酚型的日本感冒药，不含布洛芬。15岁以上，每次3片、每天3次，饭后服用。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 15岁以上：每次3片、每日3次，用水或温水送服，尽量在饭后30分钟内服用。15岁以下请勿服用。

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT Hari Premium NX（54片）

**Name:** S SELECT Hari Premium NX（54片）

**What it does:** 綜合感冒藥，針對說明書所列的感冒各種症狀：喉嚨痛、發燒、發冷、頭痛、流鼻涕、鼻塞、打噴嚏、咳嗽、有痰、關節痛、肌肉痛。以對乙酰氨基酚為主成分（不含布洛芬）：氨甲環酸和甘草萃取物針對喉嚨炎症，溴己新幫助化痰排痰。

**Why it is good:** 以每日對乙酰氨基酚900mg（感冒藥批准標準的每日最大量）為核心，配合針對喉嚨炎症的氨甲環酸與甘草萃取物、幫助排痰的溴己新，以及據稱不易引起嗜睡的較新型抗組織胺藥美喹他嗪。

**Key features:**

- 對乙酰氨基酚型綜合感冒藥（不含布洛芬）
- 成分含量均為每9片（每日量：每次3片、每日3次）的標示
- 用法用量：15歲以上 每次3片、每日3次，盡量在飯後30分鐘內服用；15歲以下請勿服用

**Best suited for:** 適合15歲以上、發燒、喉嚨痛、流鼻涕或鼻塞、咳嗽有痰等感冒症狀齊全，且想選擇對乙酰氨基酚型感冒藥的人。

**Limitations:** 據官方說明書：請勿與其他感冒藥、退燒止痛藥、鎮靜劑、止咳化痰藥，或其他含抗組織胺成分的內服藥（包括鼻炎內服藥、暈車藥、過敏藥等）同服。服藥後即使包裝上寫著「不易嗜睡」，仍可能出現困倦，請勿駕駛或操作機械。服藥前後請勿飲酒。以下人群請勿服用：15歲以下；曾對本品或其成分過敏者；曾因感冒藥或退燒止痛藥引發哮喘者。哺乳期請勿服用，或服藥期間停止哺乳。請勿長期連續服用。服用5–6次後症狀仍無改善時，請停藥並諮詢醫生、藥劑師或登錄販賣者。懷孕、正在接受治療、老年人，以及患有肝病、腎病、心臟病、高血壓、糖尿病、甲狀腺疾病、青光眼，或有血栓風險的人，請在服用前先諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是對乙酰氨基酚型的日本感冒藥，不含布洛芬。15歲以上，每次3片、每天3次，飯後服用。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 15歲以上：每次3片、每日3次，用水或溫水送服，盡量在飯後30分鐘內服用。15歲以下請勿服用。

##### Japanese (日本語) (`ja`) — エスセレクト ハリープレミアムNX（54錠）

**Name:** エスセレクト ハリープレミアムNX（54錠）

**What it does:** かぜの諸症状（のどの痛み、発熱、悪寒、頭痛、鼻水、鼻づまり、くしゃみ、せき、たん、関節の痛み、筋肉の痛み）を緩和する総合感冒薬です。アセトアミノフェンが主成分で、イブプロフェンは入っていません。トラネキサム酸とカンゾウエキスがのどの炎症に、ブロムヘキシンがたんに働きます。

**Why it is good:** アセトアミノフェン900mg（1日量・かぜ薬承認基準の最大量）を中心に、のどの炎症に働くトラネキサム酸とカンゾウエキス、たんを出しやすくするブロムヘキシン、眠くなりにくいとされる抗ヒスタミン剤メキタジンを配合しています。

**Key features:**

- アセトアミノフェン系の総合感冒薬（イブプロフェン不使用）
- 成分量はすべて9錠中（1日量：1回3錠・1日3回）の表示です
- 用法・用量：15歳以上 1回3錠・1日3回、食後なるべく30分以内／15歳未満は服用しないこと

**Best suited for:** 発熱、のどの痛み、鼻水・鼻づまり、たんのからむせきなど、かぜの症状が一通りそろった15歳以上の方で、アセトアミノフェン系のかぜ薬をお探しの方に。

**Limitations:** 公式の注意事項：他のかぜ薬、解熱鎮痛薬、鎮静薬、鎮咳去痰薬、抗ヒスタミン剤を含む他の内服薬（鼻炎用内服薬、乗物酔い薬、アレルギー用薬など）と一緒に服用しないでください。服用後は、箱の「眠くなりにくい」の表示にかかわらず眠気が出ることがあるため、車の運転や機械の操作をしないでください。服用前後の飲酒はしないでください。15歳未満の方、本剤やその成分でアレルギーを起こしたことがある方、かぜ薬・解熱鎮痛薬でぜんそくを起こしたことがある方は服用できません。授乳中の方は、服用しないか、服用中は授乳を避けてください。長期間続けて服用しないでください。5〜6回服用しても症状がよくならない場合は、服用を中止して医師・薬剤師・登録販売者に相談してください。妊娠中の方、治療中の方、高齢者、肝臓病・腎臓病・心臓病・高血圧・糖尿病・甲状腺の病気・緑内障・血栓（血栓症）の心配がある方は、服用前に薬剤師・登録販売者に相談してください。

**Say to the customer:** 「こちらはアセトアミノフェン系のかぜ薬で、イブプロフェンは入っていません。15歳以上、1回3錠を1日3回、食後に飲みます。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 15歳以上：1回3錠、1日3回、水または白湯で、食後なるべく30分以内に服用してください。15歳未満は服用しないでください。

### 5.52 エスセレクト ハリーエースプレミアムα — `hari-ace-premium-a`

- **Japanese name:** エスセレクト ハリーエースプレミアムα
- **English name:** S SELECT Hari Ace Premium α (54 tablets)
- **Brand key:** `sselect`
- **Category:** `medicine`
- **Maker:** S SELECT エスセレクト
- **Size:** 54錠
- **OTC classification:** 指定第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/hari-alpha-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `pain`
- **Search keywords (`kw`):** hari ace premium alpha cold medicine fever sore throat cough phlegm ibuprofen tranexamic carbocisteine ハリーエース プレミアム アルファ かぜ 風邪 感冒薬 総合感冒薬 発熱 のど 咳 たん 鼻水 鼻づまり 感冒药 感冒藥 发烧 發燒 喉咙 喉嚨 咳嗽 小林薬品 エスセレクト

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「S SELECT」の総合感冒薬で、指定第2類医薬品です。製造販売元は小林薬品工業株式会社（お客様相談室 0120-584-419）。54錠入り（36錠入りもあります）。セルフメディケーション税制対象です。箱には丸囲みの「②」マーク（指定第2類）があります。公式の効能・効果は、かぜの諸症状（のどの痛み、発熱、せき、たん、鼻水、鼻づまり、くしゃみ、悪寒、頭痛、関節の痛み、筋肉の痛み）の緩和です。イブプロフェンを主成分とする、9種類の有効成分を配合した処方です。

**Why:** 9錠中（1日量）にイブプロフェン600mg（OTCかぜ薬としての最大量）とトラネキサム酸750mg（最大量）を配合し、のどの痛み・腫れに働きます。L-カルボシステイン750mgが、粘りのあるたんの状態を正常化して出しやすくします。服用期間には「5日間を超えて服用しないこと」という明確な上限があります（ハリープレミアムNXの「長期連用しないこと」とは異なります。混同しないでください）。抗ヒスタミン剤はクロルフェニラミンマレイン酸塩で、眠気が出ます。

**Features:**

- 成分・分量（9錠中）：イブプロフェン600mg、トラネキサム酸750mg、L-カルボシステイン750mg、ジヒドロコデインリン酸塩24mg、dl-メチルエフェドリン塩酸塩60mg、クロルフェニラミンマレイン酸塩7.5mg、カンゾウ乾燥エキス90mg（カンゾウ703.1mgに相当）、無水カフェイン75mg、リボフラビン（ビタミンB2）12mg
- 添加物：CMC-Ca、ヒドロキシプロピルセルロース、ステアリン酸Mg、無水ケイ酸、ケイ酸Al、乳糖水和物、セルロース、ヒプロメロース、マクロゴール、酸化チタン、タルク、カルナウバロウ、黄色5号
- 用法・用量：15歳以上 1回3錠・1日3回、食後なるべく30分以内に水または白湯で服用。15歳未満は服用しないこと。5日間を超えて服用しないこと
- 指定第2類医薬品／セルフメディケーション税制対象／36錠・54錠の2サイズ
- 製造販売元：小林薬品工業株式会社（お客様相談室 0120-584-419）

**Best for:** のどの痛み・発熱・たんのからむせきが中心のかぜで、イブプロフェン系のかぜ薬を希望する15歳以上の方に。

**Limits / cautions:** 公式の注意事項：他のかぜ薬、解熱鎮痛薬、鎮静薬、鎮咳去痰薬、抗ヒスタミン剤を含む他の内服薬（鼻炎用内服薬、乗物酔い薬、アレルギー用薬など）と併用しないこと。服用後は眠気が出るため、運転・機械の操作をしないこと。服用前後の飲酒はしないこと。5日間を超えて服用しないこと。服用できない方：15歳未満、本剤やその成分でアレルギーを起こしたことがある方、かぜ薬・解熱鎮痛薬でぜんそくを起こしたことがある方、出産予定日12週以内の妊婦、胃・十二指腸潰瘍、血液の病気、肝臓病、腎臓病、心臓病、高血圧で治療中の方、ジドブジンを投与中の方。授乳中は服用しないか、服用中は授乳を避けること。5〜6回服用しても改善しない場合（特に発熱が3日以上続く・繰り返す場合）は服用を中止して相談すること。服用前に相談が必要な方：妊婦・妊娠の可能性がある方、高齢者、医師の治療を受けている方、胃・十二指腸潰瘍、血液の病気、肝臓病、腎臓病、心臓病、高血圧、気管支ぜんそく、全身性エリテマトーデス、混合性結合組織病、潰瘍性大腸炎、クローン病、甲状腺機能障害、糖尿病、緑内障、血栓のある方・血栓症を起こすおそれのある方、呼吸機能障害、閉塞性睡眠時無呼吸症候群、肥満症の方（既往歴のある方を含む）。注意すべき重い症状：ショック（アナフィラキシー）、血液障害、消化器障害、皮膚粘膜眼症候群、中毒性表皮壊死融解症、肝機能障害、腎障害、無菌性髄膜炎、間質性肺炎、ぜんそく、再生不良性貧血、無顆粒球症、呼吸抑制。

#### Also in this product (`SUPPORTS`)

**English:**

- Ibuprofen 600mg (per 9 tablets — one day's amount) — brings down fever and eases pain and inflammation: throat, head, joints, muscles. This is the maximum daily amount for an OTC cold medicine
- Tranexamic acid 750mg — calms throat inflammation and swelling; the maximum daily amount
- L-Carbocisteine 750mg — normalises phlegm so sticky phlegm can be cleared out
- Dihydrocodeine phosphate 24mg — calms coughs
- dl-Methylephedrine hydrochloride 60mg — opens the airways, easing cough and congestion
- Chlorpheniramine maleate 7.5mg — an antihistamine easing runny nose, blocked nose and sneezing; it causes drowsiness
- Licorice dry extract 90mg (from 703.1mg of licorice) — works with the tranexamic acid on throat inflammation
- Anhydrous caffeine 75mg — helps the pain reliever work
- Riboflavin (vitamin B2) 12mg — replenishes vitamin B2; it can turn urine yellow, which the label says is nothing to worry about

**Simplified Chinese (简体中文):**

- 布洛芬600mg（每9片＝每日量）——退烧并缓解疼痛和炎症：喉咙、头部、关节、肌肉。这是非处方感冒药的每日最大量
- 氨甲环酸750mg——镇静喉咙炎症和肿胀；为每日最大量
- L-羧甲司坦750mg——调节痰液状态，帮助黏痰排出
- 磷酸二氢可待因24mg——镇咳
- dl-盐酸甲基麻黄碱60mg——扩张气道，缓解咳嗽和鼻塞
- 马来酸氯苯那敏7.5mg——抗组胺药，缓解流鼻涕、鼻塞和打喷嚏；会引起嗜睡
- 甘草干燥提取物90mg（相当于甘草703.1mg）——与氨甲环酸一起针对喉咙炎症
- 无水咖啡因75mg——帮助止痛成分发挥作用
- 核黄素（维生素B2）12mg——补充维生素B2；可能使尿液变黄，说明书表示无需担心

**Traditional Chinese (繁體中文):**

- 布洛芬600mg（每9片＝每日量）——退燒並緩解疼痛和炎症：喉嚨、頭部、關節、肌肉。這是非處方感冒藥的每日最大量
- 氨甲環酸750mg——鎮靜喉嚨炎症和腫脹；為每日最大量
- L-羧甲司坦750mg——調節痰液狀態，幫助黏痰排出
- 磷酸二氫可待因24mg——鎮咳
- dl-鹽酸甲基麻黃鹼60mg——擴張氣道，緩解咳嗽和鼻塞
- 馬來酸氯苯那敏7.5mg——抗組織胺藥，緩解流鼻涕、鼻塞和打噴嚏；會引起嗜睡
- 甘草乾燥萃取物90mg（相當於甘草703.1mg）——與氨甲環酸一起針對喉嚨炎症
- 無水咖啡因75mg——幫助止痛成分發揮作用
- 核黃素（維生素B2）12mg——補充維生素B2；可能使尿液變黃，說明書表示無需擔心

**Japanese (日本語):**

- イブプロフェン600mg（9錠中＝1日量） — 熱を下げ、のど・頭・関節・筋肉の痛みと炎症をやわらげます。OTCかぜ薬としての最大量です
- トラネキサム酸750mg — のどの炎症と腫れを鎮めます。最大量です
- L-カルボシステイン750mg — たんの状態を正常化し、粘りのあるたんを出しやすくします
- ジヒドロコデインリン酸塩24mg — せきを鎮めます
- dl-メチルエフェドリン塩酸塩60mg — 気道を広げ、せきや鼻づまりをやわらげます
- クロルフェニラミンマレイン酸塩7.5mg — 鼻水・鼻づまり・くしゃみを抑える抗ヒスタミン剤。眠気が出ます
- カンゾウ乾燥エキス90mg（カンゾウ703.1mgに相当） — トラネキサム酸と一緒に、のどの炎症に働きます
- 無水カフェイン75mg — 鎮痛成分の働きを助けます
- リボフラビン（ビタミンB2）12mg — ビタミンB2を補います。尿が黄色くなることがありますが、表示では心配ないとされています

#### Customer text by language

##### English (`en`) — S SELECT Hari Ace Premium α (54 tablets)

**Name:** S SELECT Hari Ace Premium α (54 tablets)

**What it does:** A comprehensive cold medicine for the full set of cold symptoms on its label: sore throat, fever, cough, phlegm, runny nose, blocked nose, sneezing, chills, headache, joint pain and muscle pain. It is ibuprofen-based, with 9 active ingredients: ibuprofen, tranexamic acid and licorice extract target throat pain and swelling, and L-carbocisteine helps clear sticky phlegm.

**Why it is good:** Built around ibuprofen 600mg and tranexamic acid 750mg a day — both the maximum daily amounts for an OTC cold medicine — with L-carbocisteine for sticky phlegm. Note the hard limit: never take it for more than 5 days.

**Key features:**

- Ibuprofen-based cold medicine with 9 active ingredients
- All ingredient amounts are per 9 tablets (one day: 3 tablets, 3 times a day)
- Dosage: age 15 and over — 3 tablets, 3 times a day, within 30 minutes after a meal where possible; under 15 — do NOT take; never more than 5 days

**Best suited for:** People 15 and over whose cold centres on throat pain, fever, and cough with phlegm, who want an ibuprofen-based cold medicine.

**Limitations:** From the official label: never take together with other cold medicines, fever/pain medicines, sedatives, cough & phlegm medicines, or other antihistamine-containing products (including nasal, travel-sickness and allergy medicines). Do not drive or operate machinery after taking it (it causes drowsiness). Do not drink alcohol before or after. Do NOT use if you are under 15; have had an allergic reaction to this medicine or its ingredients; cold or fever/pain medicine has ever triggered your asthma; you are within 12 weeks of your due date; or you are receiving medical treatment for a stomach/duodenal ulcer, a blood disease, liver, kidney or heart disease, or high blood pressure, or are being given zidovudine. If you are breastfeeding, do not take it, or stop breastfeeding while taking it. Never take it for more than 5 days. If symptoms do not improve after 5–6 doses — especially if fever lasts over 3 days or keeps coming back — stop and consult a doctor, pharmacist or registered seller. Consult a pharmacist or registered seller BEFORE use if you are pregnant, elderly, being treated for an illness, or have (or have had) a stomach ulcer, blood, liver, kidney or heart disease, high blood pressure, asthma, lupus, ulcerative colitis, Crohn's disease, a thyroid disorder, diabetes, glaucoma, or a blood clot / thrombosis risk.

**Say to the customer:** “This is a Japanese cold medicine with ibuprofen, strong for throat pain and fever. Three tablets, three times a day after meals, age 15 and over only — and never for more than five days. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** Age 15 and over: 3 tablets at a time, 3 times a day, with water or lukewarm water, within 30 minutes after a meal where possible. Under 15: do NOT take this medicine. Do not take for more than 5 days.

##### Simplified Chinese (简体中文) (`sc`) — S SELECT Hari Ace Premium α（54片）

**Name:** S SELECT Hari Ace Premium α（54片）

**What it does:** 综合感冒药，针对说明书所列的感冒各种症状：喉咙痛、发烧、咳嗽、有痰、流鼻涕、鼻塞、打喷嚏、发冷、头痛、关节痛、肌肉痛。以布洛芬为主成分，共9种有效成分：布洛芬、氨甲环酸和甘草提取物针对喉咙疼痛和肿胀，L-羧甲司坦帮助清除黏痰。

**Why it is good:** 以布洛芬600mg和氨甲环酸750mg（均为非处方感冒药的每日最大量）为核心，配合帮助排出黏痰的L-羧甲司坦。服用有明确上限：不得超过5天。

**Key features:**

- 布洛芬型综合感冒药（9种有效成分）
- 成分含量均为每9片（每日量：每次3片、每日3次）的标示
- 用法用量：15岁以上 每次3片、每日3次，尽量在饭后30分钟内服用；15岁以下请勿服用；不得服用超过5天

**Best suited for:** 适合15岁以上、感冒以喉咙痛、发烧、咳嗽有痰为主，且想选择布洛芬型感冒药的人。

**Limitations:** 据官方说明书：请勿与其他感冒药、退烧止痛药、镇静剂、止咳化痰药，或其他含抗组胺成分的产品（包括鼻炎内服药、晕车药、过敏药等）同服。服药后会引起嗜睡，请勿驾驶或操作机械。服药前后请勿饮酒。以下人群请勿服用：15岁以下；曾对本品或其成分过敏者；曾因感冒药或退烧止痛药引发哮喘者；距预产期12周以内者；正在接受胃・十二指肠溃疡、血液病、肝病、肾病、心脏病或高血压治疗者；正在使用齐多夫定者。哺乳期请勿服用，或服药期间停止哺乳。绝对不得服用超过5天。服用5–6次后症状仍无改善时——尤其是发烧持续超过3天或反复发作时——请停药并咨询医生、药剂师或登录贩卖者。怀孕、老年人、正在接受治疗者，以及患有（或曾患有）胃溃疡、血液病、肝病、肾病、心脏病、高血压、哮喘、红斑狼疮、溃疡性结肠炎、克罗恩病、甲状腺疾病、糖尿病、青光眼，或有血栓风险的人，请在服用前先咨询药剂师或登录贩卖者。

**Say to the customer:** “这是布洛芬型的日本感冒药，对喉咙痛和发烧效果好。15岁以上，每次3片、每天3次，饭后服用，最多只能吃5天。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 15岁以上：每次3片、每日3次，用水或温水送服，尽量在饭后30分钟内服用。15岁以下请勿服用。不得服用超过5天。

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT Hari Ace Premium α（54片）

**Name:** S SELECT Hari Ace Premium α（54片）

**What it does:** 綜合感冒藥，針對說明書所列的感冒各種症狀：喉嚨痛、發燒、咳嗽、有痰、流鼻涕、鼻塞、打噴嚏、發冷、頭痛、關節痛、肌肉痛。以布洛芬為主成分，共9種有效成分：布洛芬、氨甲環酸和甘草萃取物針對喉嚨疼痛和腫脹，L-羧甲司坦幫助清除黏痰。

**Why it is good:** 以布洛芬600mg和氨甲環酸750mg（均為非處方感冒藥的每日最大量）為核心，配合幫助排出黏痰的L-羧甲司坦。服用有明確上限：不得超過5天。

**Key features:**

- 布洛芬型綜合感冒藥（9種有效成分）
- 成分含量均為每9片（每日量：每次3片、每日3次）的標示
- 用法用量：15歲以上 每次3片、每日3次，盡量在飯後30分鐘內服用；15歲以下請勿服用；不得服用超過5天

**Best suited for:** 適合15歲以上、感冒以喉嚨痛、發燒、咳嗽有痰為主，且想選擇布洛芬型感冒藥的人。

**Limitations:** 據官方說明書：請勿與其他感冒藥、退燒止痛藥、鎮靜劑、止咳化痰藥，或其他含抗組織胺成分的產品（包括鼻炎內服藥、暈車藥、過敏藥等）同服。服藥後會引起嗜睡，請勿駕駛或操作機械。服藥前後請勿飲酒。以下人群請勿服用：15歲以下；曾對本品或其成分過敏者；曾因感冒藥或退燒止痛藥引發哮喘者；距預產期12週以內者；正在接受胃・十二指腸潰瘍、血液病、肝病、腎病、心臟病或高血壓治療者；正在使用齊多夫定者。哺乳期請勿服用，或服藥期間停止哺乳。絕對不得服用超過5天。服用5–6次後症狀仍無改善時——尤其是發燒持續超過3天或反覆發作時——請停藥並諮詢醫生、藥劑師或登錄販賣者。懷孕、老年人、正在接受治療者，以及患有（或曾患有）胃潰瘍、血液病、肝病、腎病、心臟病、高血壓、哮喘、紅斑狼瘡、潰瘍性結腸炎、克羅恩病、甲狀腺疾病、糖尿病、青光眼，或有血栓風險的人，請在服用前先諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是布洛芬型的日本感冒藥，對喉嚨痛和發燒效果好。15歲以上，每次3片、每天3次，飯後服用，最多只能吃5天。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 15歲以上：每次3片、每日3次，用水或溫水送服，盡量在飯後30分鐘內服用。15歲以下請勿服用。不得服用超過5天。

##### Japanese (日本語) (`ja`) — エスセレクト ハリーエースプレミアムα（54錠）

**Name:** エスセレクト ハリーエースプレミアムα（54錠）

**What it does:** かぜの諸症状（のどの痛み、発熱、せき、たん、鼻水、鼻づまり、くしゃみ、悪寒、頭痛、関節の痛み、筋肉の痛み）を緩和する総合感冒薬です。イブプロフェンを主成分とする9成分配合で、イブプロフェン・トラネキサム酸・カンゾウエキスがのどの痛みと腫れに、L-カルボシステインが粘りのあるたんに働きます。

**Why it is good:** イブプロフェン600mgとトラネキサム酸750mg（どちらも1日量として最大量）を中心に、粘りのあるたんを出しやすくするL-カルボシステインを配合しています。服用は5日間までという明確な上限があります。

**Key features:**

- イブプロフェン系の総合感冒薬（有効成分9種類）
- 成分量はすべて9錠中（1日量：1回3錠・1日3回）の表示です
- 用法・用量：15歳以上 1回3錠・1日3回、食後なるべく30分以内／15歳未満は服用しないこと／5日間を超えて服用しないこと

**Best suited for:** のどの痛み・発熱・たんのからむせきが中心のかぜで、イブプロフェン系のかぜ薬をお探しの15歳以上の方に。

**Limitations:** 公式の注意事項：他のかぜ薬、解熱鎮痛薬、鎮静薬、鎮咳去痰薬、抗ヒスタミン剤を含む他の内服薬（鼻炎用内服薬、乗物酔い薬、アレルギー用薬など）と一緒に服用しないでください。服用後は眠気が出るため、車の運転や機械の操作をしないでください。服用前後の飲酒はしないでください。5日間を超えて服用しないでください。15歳未満の方、本剤やその成分でアレルギーを起こしたことがある方、かぜ薬・解熱鎮痛薬でぜんそくを起こしたことがある方、出産予定日12週以内の妊婦、胃・十二指腸潰瘍、血液の病気、肝臓病、腎臓病、心臓病、高血圧で治療中の方、ジドブジンを投与中の方は服用できません。授乳中の方は、服用しないか、服用中は授乳を避けてください。5〜6回服用しても改善しない場合（特に熱が3日以上続く・繰り返す場合）は、服用を中止して医師・薬剤師・登録販売者に相談してください。妊娠中の方、高齢者、治療中の方、胃潰瘍・血液・肝臓・腎臓・心臓の病気、高血圧、ぜんそく、全身性エリテマトーデス、潰瘍性大腸炎、クローン病、甲状腺の病気、糖尿病、緑内障、血栓（血栓症）の心配がある方は、服用前に薬剤師・登録販売者に相談してください。

**Say to the customer:** 「こちらはイブプロフェン系のかぜ薬で、のどの痛みと熱によく働きます。15歳以上、1回3錠を1日3回、食後に飲みます。5日間を超えては飲めません。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 15歳以上：1回3錠、1日3回、水または白湯で、食後なるべく30分以内に服用してください。15歳未満は服用しないでください。5日間を超えて服用しないでください。

### 5.53 エスセレクト ハリーV せき止め錠 — `hari-v-sekitome`

- **Japanese name:** エスセレクト ハリーV せき止め錠
- **English name:** S SELECT Hurry V Cough Tablets (36 tablets)
- **Brand key:** `sselect`
- **Category:** `medicine`
- **Maker:** S SELECT エスセレクト
- **Size:** 36錠
- **OTC classification:** 指定第2類医薬品
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/hari-v-photo.jpg`
- **Tags:** `effect`
- **Concerns:** `pain`
- **Search keywords (`kw`):** hari v hurry v cough phlegm antitussive expectorant bromhexine clemastine dihydrocodeine noscapine ハリーV せき止め せき たん 鎮咳 去痰 咳 咳嗽 痰 止咳 化痰 小林薬品 エスセレクト

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のプライベートブランド「S SELECT」の鎮咳去たん薬で、指定第2類医薬品です。製造販売元は小林薬品工業株式会社（お客様相談室 0120-584-419）。36錠入りのみ（大人は4日分）。セルフメディケーション税制対象です。箱と添付文書の見出しには丸囲みの「②」マーク（指定第2類）があります。公式の効能・効果は「せき、たん」のみです。箱の表面で目立つのはブロムヘキシン、クレマスチンと2つの生薬（キキョウ・セネガ）ですが、実際はジヒドロコデインを含む9種類の有効成分を配合しています。このページでは全処方を表示しています。

**Why:** 粘りのあるたんを溶かして気道分泌を増やし、たんを出しやすくしながら、せき中枢に働く成分でせきを鎮める処方です。重要な注意点：(1) ジヒドロコデインリン酸塩30mg/9錠はコデイン類の鎮咳成分で、箱の表面では強調されていません。「生薬だけの薬」と案内しないでください。表面で名前が出ている成分（ブロムヘキシン、クレマスチン、キキョウ、セネガ）は9成分中の4つだけです。(2) 12歳未満が服用できないのはジヒドロコデインのためです。2018年より前の旧表示では5〜10歳の用量がありましたが、その用量は廃止されています。絶対に使わないでください。(3) 重い症状：ショック（アナフィラキシー）、肝機能障害、呼吸抑制が出たら、直ちに受診してください。便秘・口のかわき・眠気が続く場合は服用を中止して相談してください。(4) ハリーエースプレミアムαと違い、日数の上限はありません。ルールは「過量服用・長期連用しないこと」です。

**Features:**

- 成分・分量（9錠中）：ブロムヘキシン塩酸塩12mg、クレマスチンフマル酸塩1.34mg（クレマスチンとして1mg）、ジヒドロコデインリン酸塩30mg、dl-メチルエフェドリン塩酸塩75mg、ノスカピン60mg、無水カフェイン90mg、カンゾウ乾燥エキス105mg（カンゾウ819mgに相当）、キキョウ乾燥エキス120mg（キキョウ600mgに相当）、セネガ乾燥エキス36mg（セネガ600mgに相当）
- 添加物：ヒドロキシプロピルセルロース、CMC-Ca、ケイ酸Al、乳糖水和物、セルロース、メタケイ酸アルミン酸Mg、ステアリン酸Mg、ヒプロメロース、マクロゴール、酸化チタン、カルナウバロウ、黄色5号
- 用法・用量：1日3回、食後に水または白湯で服用。15歳以上 1回3錠／12〜14歳 1回2錠／12歳未満は服用しないこと。小児に服用させる場合は保護者の指導監督のもと、用法・用量を厳守すること
- 指定第2類医薬品／セルフメディケーション税制対象／36錠のみ（成人4日分）
- 製造販売元：小林薬品工業株式会社（お客様相談室 0120-584-419）

**Best for:** せきとたんにお悩みの12歳以上の方に。長引くせき、切れにくい粘りのあるたんに。

**Limits / cautions:** 公式の注意事項：他の鎮咳去痰薬、かぜ薬、鎮静薬、抗ヒスタミン剤を含む他の内服薬（鼻炎用内服薬、乗物酔い薬、アレルギー用薬など）と併用しないこと。服用後は眠気が出ることがあるため、運転・機械の操作をしないこと。授乳中は服用しないか、服用中は授乳を避けること。過量服用・長期連用しないこと。服用できない方：12歳未満、本剤やその成分でアレルギーを起こしたことがある方。5〜6回服用しても改善しない場合は服用を中止して相談すること。服用前に相談が必要な方：医師の治療を受けている方、妊婦・妊娠の可能性がある方、高齢者、薬でアレルギーを起こしたことがある方、高熱・排尿困難のある方、心臓病、高血圧、糖尿病、緑内障、甲状腺機能障害、呼吸機能障害、閉塞性睡眠時無呼吸症候群、肥満症の方。注意すべき重い症状：ショック（アナフィラキシー）、肝機能障害、呼吸抑制。

#### Also in this product (`SUPPORTS`)

**English:**

- Bromhexine hydrochloride 12mg (per 9 tablets — one day's amount) — dissolves viscous phlegm and increases airway secretions, so phlegm is easier to clear
- Clemastine fumarate 1.34mg (as clemastine 1mg) — an antihistamine, effective for allergic cough (can cause drowsiness)
- Dihydrocodeine phosphate 30mg — acts on the cough centre to suppress coughs (a codeine-class ingredient — the reason children under 12 must not take this medicine)
- dl-Methylephedrine hydrochloride 75mg — dilates the bronchi, easing cough and helping phlegm clear
- Noscapine 60mg — blocks cough stimuli from reaching the cough centre
- Anhydrous caffeine 90mg — helps prevent drowsiness
- Licorice dry extract 105mg (from 819mg of licorice) — eases severe cough and throat pain
- Kikyo (platycodon) dry extract 120mg (from 600mg of kikyo) — a saponin expectorant herb: increases airway secretions and ciliary movement, so phlegm moves out
- Senega dry extract 36mg (from 600mg of senega) — a saponin expectorant herb that helps phlegm clear

**Simplified Chinese (简体中文):**

- 盐酸溴己新12mg（每9片＝每日量）——溶解黏痰并增加气道分泌，让痰更容易排出
- 富马酸氯马斯汀1.34mg（以氯马斯汀计1mg）——抗组胺药，对过敏性咳嗽有效（可能引起嗜睡）
- 磷酸二氢可待因30mg——作用于咳嗽中枢，抑制咳嗽（可待因类成分——12岁以下儿童禁用的原因）
- dl-盐酸甲基麻黄碱75mg——扩张支气管，缓解咳嗽并帮助排痰
- 那可丁60mg——阻断咳嗽刺激传达到咳嗽中枢
- 无水咖啡因90mg——帮助减轻困倦
- 甘草干燥提取物105mg（相当于甘草819mg）——缓解剧烈咳嗽和喉咙疼痛
- 桔梗干燥提取物120mg（相当于桔梗600mg）——皂苷类祛痰生药：增加气道分泌和纤毛运动，帮助痰排出
- 远志干燥提取物36mg（相当于远志600mg）——皂苷类祛痰生药，帮助痰排出

**Traditional Chinese (繁體中文):**

- 鹽酸溴己新12mg（每9片＝每日量）——溶解黏痰並增加氣道分泌，讓痰更容易排出
- 富馬酸氯馬斯汀1.34mg（以氯馬斯汀計1mg）——抗組織胺藥，對過敏性咳嗽有效（可能引起嗜睡）
- 磷酸二氫可待因30mg——作用於咳嗽中樞，抑制咳嗽（可待因類成分——12歲以下兒童禁用的原因）
- dl-鹽酸甲基麻黃鹼75mg——擴張支氣管，緩解咳嗽並幫助排痰
- 那可丁60mg——阻斷咳嗽刺激傳達到咳嗽中樞
- 無水咖啡因90mg——幫助減輕困倦
- 甘草乾燥萃取物105mg（相當於甘草819mg）——緩解劇烈咳嗽和喉嚨疼痛
- 桔梗乾燥萃取物120mg（相當於桔梗600mg）——皂苷類祛痰生藥：增加氣道分泌和纖毛運動，幫助痰排出
- 遠志乾燥萃取物36mg（相當於遠志600mg）——皂苷類祛痰生藥，幫助痰排出

**Japanese (日本語):**

- ブロムヘキシン塩酸塩12mg（9錠中＝1日量） — 粘りのあるたんを溶かし、気道の分泌を増やして、たんを出しやすくします
- クレマスチンフマル酸塩1.34mg（クレマスチンとして1mg） — 抗ヒスタミン剤で、アレルギー性のせきに働きます（眠気が出ることがあります）
- ジヒドロコデインリン酸塩30mg — せき中枢に働いてせきを鎮めます（コデイン類の成分で、12歳未満が服用できない理由です）
- dl-メチルエフェドリン塩酸塩75mg — 気管支を広げ、せきをやわらげ、たんを出しやすくします
- ノスカピン60mg — せきの刺激がせき中枢に伝わるのを抑えます
- 無水カフェイン90mg — 眠気を防ぐのを助けます
- カンゾウ乾燥エキス105mg（カンゾウ819mgに相当） — 激しいせきやのどの痛みをやわらげます
- キキョウ乾燥エキス120mg（キキョウ600mgに相当） — サポニンを含む去たん生薬で、気道の分泌と線毛の動きを高め、たんを外へ運びます
- セネガ乾燥エキス36mg（セネガ600mgに相当） — サポニンを含む去たん生薬で、たんを出しやすくします

#### Customer text by language

##### English (`en`) — S SELECT Hurry V Cough Tablets (36 tablets)

**Name:** S SELECT Hurry V Cough Tablets (36 tablets)

**What it does:** A cough and phlegm medicine — its labelled indications are cough and phlegm only. It calms coughs promptly while increasing airway secretions and dissolving viscous phlegm, so phlegm clears smoothly. The box front highlights only bromhexine, clemastine and the two herbs (kikyo and senega), but the full formula has 9 active ingredients, including dihydrocodeine — every one is listed below.

**Why it is good:** Nine actives in one tablet: bromhexine and two saponin herbs work on the phlegm, dihydrocodeine and noscapine calm the cough itself, and clemastine covers allergic cough. Because it contains dihydrocodeine, a codeine-class ingredient, children under 12 must not take it.

**Key features:**

- A cough & phlegm medicine (antitussive / expectorant) with 9 active ingredients
- All ingredient amounts are per 9 tablets (one day: 3 tablets, 3 times a day)
- Dosage: age 15 and over — 3 tablets per dose; age 12–14 — 2 tablets per dose; under 12 — do NOT take

**Best suited for:** People aged 12 and over troubled by cough and phlegm — a persistent cough, or sticky phlegm that will not clear.

**Limitations:** From the official label: never take together with other cough & phlegm medicines, cold medicines, sedatives, or other antihistamine-containing oral medicines (including nasal, travel-sickness and allergy medicines). Do not drive or operate machinery after taking it (drowsiness can occur). If you are breastfeeding, do not take it, or avoid breastfeeding while taking it. Do not overdose, and do not keep taking it for a long period. Do NOT use if you are under 12, or have had an allergic reaction to this medicine or its ingredients. If symptoms do not improve after 5–6 doses, stop and consult a doctor, pharmacist or registered seller. Consult a pharmacist or registered seller BEFORE use if you are under a doctor's treatment, pregnant or possibly pregnant, elderly, have had a drug allergy, or have high fever, difficulty urinating, heart disease, high blood pressure, diabetes, glaucoma, a thyroid disorder, breathing problems, sleep apnoea or obesity.

**Say to the customer:** “This is a Japanese cough medicine for cough and phlegm. Age 12 and over only — three tablets after each meal for adults. Please ask our pharmacist before you buy it.”

**Dose / how to use (`dose`):** 3 times a day after meals, with water or lukewarm water. Age 15 and over: 3 tablets per dose. Age 12–14: 2 tablets per dose. Under 12: do NOT take this medicine. Children take it only under a guardian's supervision, and the stated dose must be followed strictly.

##### Simplified Chinese (简体中文) (`sc`) — S SELECT Hurry V 止咳片（36片）

**Name:** S SELECT Hurry V 止咳片（36片）

**What it does:** 止咳化痰药——说明书适应症只有咳嗽和有痰。它能迅速镇咳，同时增加气道分泌、溶解黏痰，让痰顺利排出。包装正面只突出了溴己新、氯马斯汀和两种生药（桔梗、远志），但完整配方共有9种有效成分，包括二氢可待因——下方全部列出。

**Why it is good:** 一片含9种有效成分：溴己新和两种皂苷类生药针对痰液，二氢可待因和那可丁镇咳，氯马斯汀针对过敏性咳嗽。因含有可待因类的二氢可待因，12岁以下儿童绝对不能服用。

**Key features:**

- 止咳化痰药（镇咳・祛痰），共9种有效成分
- 成分含量均为每9片（每日量：每次3片、每日3次）的标示
- 用法用量：15岁以上 每次3片；12〜14岁 每次2片；12岁以下请勿服用

**Best suited for:** 适合12岁以上、被咳嗽和痰困扰的人——持续咳嗽，或痰黏难以咳出。

**Limitations:** 据官方说明书：请勿与其他止咳化痰药、感冒药、镇静剂，或其他含抗组胺成分的内服药（包括鼻炎内服药、晕车药、过敏药等）同服。服药后可能出现困倦，请勿驾驶或操作机械。哺乳期请勿服用，或服药期间避免哺乳。请勿过量服用，也不要长期连续服用。以下人群请勿服用：12岁以下；曾对本品或其成分过敏者。服用5–6次后症状仍无改善时，请停药并咨询医生、药剂师或登录贩卖者。正在接受医生治疗、怀孕或可能怀孕、老年人、曾对药物过敏者，以及有高烧、排尿困难、心脏病、高血压、糖尿病、青光眼、甲状腺疾病、呼吸问题、睡眠呼吸暂停或肥胖的人，请在服用前先咨询药剂师或登录贩卖者。

**Say to the customer:** “这是日本的止咳药，针对咳嗽和有痰。只限12岁以上，成人每次3片、饭后服用。购买前请先咨询我们的药剂师。”

**Dose / how to use (`dose`):** 每日3次，饭后用水或温水送服。15岁以上：每次3片。12〜14岁：每次2片。12岁以下请勿服用。儿童服用时必须在监护人指导监督下，并严格遵守规定的用量。

##### Traditional Chinese (繁體中文) (`tc`) — S SELECT Hurry V 止咳片（36片）

**Name:** S SELECT Hurry V 止咳片（36片）

**What it does:** 止咳化痰藥——說明書適應症只有咳嗽和有痰。它能迅速鎮咳，同時增加氣道分泌、溶解黏痰，讓痰順利排出。包裝正面只突出了溴己新、氯馬斯汀和兩種生藥（桔梗、遠志），但完整配方共有9種有效成分，包括二氫可待因——下方全部列出。

**Why it is good:** 一片含9種有效成分：溴己新和兩種皂苷類生藥針對痰液，二氫可待因和那可丁鎮咳，氯馬斯汀針對過敏性咳嗽。因含有可待因類的二氫可待因，12歲以下兒童絕對不能服用。

**Key features:**

- 止咳化痰藥（鎮咳・祛痰），共9種有效成分
- 成分含量均為每9片（每日量：每次3片、每日3次）的標示
- 用法用量：15歲以上 每次3片；12〜14歲 每次2片；12歲以下請勿服用

**Best suited for:** 適合12歲以上、被咳嗽和痰困擾的人——持續咳嗽，或痰黏難以咳出。

**Limitations:** 據官方說明書：請勿與其他止咳化痰藥、感冒藥、鎮靜劑，或其他含抗組織胺成分的內服藥（包括鼻炎內服藥、暈車藥、過敏藥等）同服。服藥後可能出現困倦，請勿駕駛或操作機械。哺乳期請勿服用，或服藥期間避免哺乳。請勿過量服用，也不要長期連續服用。以下人群請勿服用：12歲以下；曾對本品或其成分過敏者。服用5–6次後症狀仍無改善時，請停藥並諮詢醫生、藥劑師或登錄販賣者。正在接受醫生治療、懷孕或可能懷孕、老年人、曾對藥物過敏者，以及有高燒、排尿困難、心臟病、高血壓、糖尿病、青光眼、甲狀腺疾病、呼吸問題、睡眠呼吸中止症或肥胖的人，請在服用前先諮詢藥劑師或登錄販賣者。

**Say to the customer:** “這是日本的止咳藥，針對咳嗽和有痰。只限12歲以上，成人每次3片、飯後服用。購買前請先諮詢我們的藥劑師。”

**Dose / how to use (`dose`):** 每日3次，飯後用水或溫水送服。15歲以上：每次3片。12〜14歲：每次2片。12歲以下請勿服用。兒童服用時必須在監護人指導監督下，並嚴格遵守規定的用量。

##### Japanese (日本語) (`ja`) — エスセレクト ハリーV せき止め錠（36錠）

**Name:** エスセレクト ハリーV せき止め錠（36錠）

**What it does:** せき・たんのための鎮咳去たん薬です（効能・効果は「せき、たん」のみ）。気道の分泌を増やし、粘りのあるたんを溶かして出しやすくしながら、せきを速やかに鎮めます。箱の表面で目立つのはブロムヘキシン、クレマスチンと2つの生薬（キキョウ・セネガ）ですが、実際の処方はジヒドロコデインを含む9種類の有効成分です。下に全成分を表示しています。

**Why it is good:** 9つの有効成分を1剤に配合しています。ブロムヘキシンと2つのサポニン生薬がたんに働き、ジヒドロコデインとノスカピンがせきそのものを鎮め、クレマスチンがアレルギー性のせきに対応します。コデイン類のジヒドロコデインを含むため、12歳未満は服用できません。

**Key features:**

- 有効成分9種類の鎮咳去たん薬
- 成分量はすべて9錠中（1日量：1回3錠・1日3回）の表示です
- 用法・用量：15歳以上 1回3錠／12〜14歳 1回2錠／12歳未満は服用しないこと

**Best suited for:** せきとたんにお悩みの12歳以上の方に。長引くせき、切れにくい粘りのあるたんに。

**Limitations:** 公式の注意事項：他の鎮咳去痰薬、かぜ薬、鎮静薬、抗ヒスタミン剤を含む他の内服薬（鼻炎用内服薬、乗物酔い薬、アレルギー用薬など）と一緒に服用しないでください。服用後は眠気が出ることがあるため、車の運転や機械の操作をしないでください。授乳中の方は、服用しないか、服用中は授乳を避けてください。過量に服用したり、長期間続けて服用したりしないでください。12歳未満の方、本剤やその成分でアレルギーを起こしたことがある方は服用できません。5〜6回服用しても症状が改善しない場合は、服用を中止して医師・薬剤師・登録販売者に相談してください。医師の治療を受けている方、妊婦・妊娠の可能性がある方、高齢者、薬でアレルギーを起こしたことがある方、高熱・排尿困難のある方、心臓病、高血圧、糖尿病、緑内障、甲状腺の病気、呼吸機能障害、睡眠時無呼吸症候群、肥満症の方は、服用前に薬剤師・登録販売者に相談してください。

**Say to the customer:** 「こちらは、せきとたんのためのせき止め薬です。12歳以上専用で、大人は1回3錠を食後に飲みます。ご購入前に薬剤師にご相談ください。」

**Dose / how to use (`dose`):** 1日3回、食後に水または白湯で服用してください。15歳以上：1回3錠。12〜14歳：1回2錠。12歳未満は服用しないでください。小児に服用させる場合は、保護者の指導監督のもとで、用法・用量を厳守してください。

### 5.54 プリエクラ リンクルクリーム E — `prieclat-wrinkle`

- **Japanese name:** プリエクラ リンクルクリーム E
- **English name:** PriEclat Wrinkle Cream E (25g)
- **Brand key:** `prieclat`
- **Category:** `skincare`
- **Maker:** PriEclat プリエクラ
- **Size:** 25g
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/prieclat-wrinkle-photo.jpg`
- **Tags:** `moisture`, `nofragrance`, `quality`
- **Concerns:** `drySkin`
- **Search keywords (`kw`):** prieclat wrinkle cream e eye cream nahlsgen sndp sugi naris プリエクラ リンクルクリーム ナールスゲン 目元 アイクリーム 保湿 眼霜 眼周 ナリス

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のオリジナルスキンケアブランド「プリエクラ」の目元用部分用クリーム（化粧品）です。製造販売元は株式会社ナリス化粧品。25g入りです。

**Why:** プリエクラは2019年に始まったスギ薬局のオリジナルブランドで、大学の研究機関と共同開発したSNDP®技術（保湿成分を角質層まで届ける技術）が基盤です。Eバージョンでは、ブランドを象徴する保湿成分ナールスゲン®が加わりました。重要：これは化粧品であり、医薬部外品ではありません。承認された「シワ改善」の効能はないため、お客様にシワが改善すると案内しないでください（商品名に「リンクル」とありますが、効能表現ではありません）。棚の写真には同じ商品が2箱写っていましたが（1箱は一部隠れていました）、登録は1商品のみです。重複登録しないでください。

**Features:**

- ブランド：プリエクラ（スギ薬局オリジナル、2019年〜）
- 製造販売元：株式会社ナリス化粧品
- 分類：化粧品（医薬部外品ではありません）
- 内容量：25g（約2〜3ヶ月分）
- 無香料・無着色・無鉱物油・パラベンフリー
- 保湿成分はSNDP®技術で角質層へ届ける設計

**Best for:** 目の周りの乾燥・ハリ不足が気になる方、リッチな目元用クリームをお探しの方に。

**Limits / cautions:** 化粧品としての通常の注意事項のみで、特別な公式の注意事項はありません。シワ改善の効能は案内しないでください（化粧品のため）。

#### Also in this product (`SUPPORTS`)

**English:**

- Nahlsgen® — the signature moisturizing ingredient added for the E version; supports a firm, plump look around the eyes
- Hydrolyzed hyaluronic acid — draws in moisture for deep hydration
- Vitamin C derivative (magnesium ascorbyl phosphate) — moisturizes and supports a bright, clear look
- Vitamin E derivative (tocopheryl acetate) — moisturizes and conditions the skin
- Water-soluble proteoglycan — a highly moisturizing ingredient that holds water in the skin
- Placenta extract — moisturizes and supports skin elasticity
- Nanofiber Gel® (palmitoyl dipeptide-18) — the gel ingredient that carries the moisturizers smoothly onto the skin

**Simplified Chinese (简体中文):**

- Nahlsgen®——E版本新增的标志性保湿成分，帮助眼周呈现紧致饱满的印象
- 水解透明质酸——吸收水分，深层保湿
- 维生素C衍生物（抗坏血酸磷酸酯镁）——保湿，帮助肌肤明亮通透
- 维生素E衍生物（生育酚乙酸酯）——保湿，调理肌肤
- 水溶性蛋白聚糖——高保湿成分，把水分锁在肌肤里
- 胎盘提取物——保湿，帮助肌肤弹性
- Nanofiber Gel®（棕榈酰二肽-18）——凝胶成分，把保湿成分顺滑地带到肌肤上

**Traditional Chinese (繁體中文):**

- Nahlsgen®——E版本新增的標誌性保濕成分，幫助眼周呈現緊緻飽滿的印象
- 水解透明質酸——吸收水分，深層保濕
- 維生素C衍生物（抗壞血酸磷酸酯鎂）——保濕，幫助肌膚明亮通透
- 維生素E衍生物（生育酚乙酸酯）——保濕，調理肌膚
- 水溶性蛋白聚醣——高保濕成分，把水分鎖在肌膚裡
- 胎盤萃取物——保濕，幫助肌膚彈性
- Nanofiber Gel®（棕櫚醯二肽-18）——凝膠成分，把保濕成分順滑地帶到肌膚上

**Japanese (日本語):**

- ナールスゲン®（Nahlsgen®） — Eバージョンで加わったブランドの象徴的な保湿成分で、目の周りのふっくらしたハリ感を支えます
- 加水分解ヒアルロン酸 — 水分を引き寄せ、深いうるおいを与えます
- ビタミンC誘導体（リン酸アスコルビルMg） — うるおいを与え、明るく澄んだ印象を支えます
- ビタミンE誘導体（酢酸トコフェロール） — うるおいを与え、肌を整えます
- 水溶性プロテオグリカン — 水分を抱え込む、高い保湿力の成分です
- プラセンタエキス — うるおいを与え、肌の弾力を支えます
- ナノファイバージェル®（パルミトイルジペプチド-18） — 保湿成分をなめらかに肌へ運ぶジェル成分です

#### Customer text by language

##### English (`en`) — PriEclat Wrinkle Cream E (25g)

**Name:** PriEclat Wrinkle Cream E (25g)

**What it does:** A rich, dense cream made just for the eye area. Moisture wraps the skin for a plump, firm, glossy look around the eyes — in the maker's words, “for bouncy, dewy-glossy skin around the eyes, too.” Fragrance-free, colourant-free, mineral-oil-free and paraben-free.

**Why it is good:** PriEclat is Sugi Yakkyoku's own skincare brand, made by Naris Cosmetics. Its SNDP® technology carries the moisturizing ingredients into the stratum corneum, the skin's surface layer. The E version adds Nahlsgen®, the brand's signature moisturizer. It is a cosmetic — it carries no approved wrinkle-improvement claim.

**Key features:**

- Rich, dense partial-use cream made for the eye area
- Nahlsgen® added in the E version — the brand's signature moisturizer
- SNDP® technology delivers the moisturizers into the stratum corneum
- Fragrance-free, colourant-free, mineral-oil-free, paraben-free
- 25g — about 2–3 months

**Best suited for:** People concerned about dryness and loss of firmness around the eyes, who want a rich eye-area cream.

**Limitations:** A cosmetic for standard use — there are no special official cautions. Stop use if it does not agree with your skin.

**Say to the customer:** “This is PriEclat, Sugi's own skincare brand. It is a rich cream for the eye area — use a rice-grain amount around each eye, morning and night. It is a cosmetic, not a medicine.”

**Dose / how to use (`dose`):** Morning and night, as the last step of your skincare: take about a rice-grain amount for each eye, and apply it separately to the upper and lower lids.

##### Simplified Chinese (简体中文) (`sc`) — PriEclat 眼周护理霜 E（25g）

**Name:** PriEclat 眼周护理霜 E（25g）

**What it does:** 专为眼周设计的浓密滋润乳霜（局部用）。水分包裹肌肤，让眼周呈现饱满、紧致、有光泽的印象——厂家原话：“让眼周也拥有弹润的水光肌。”无香料、无着色、无矿物油、无对羟基苯甲酸酯。

**Why it is good:** PriEclat是杉药局的自有护肤品牌，由娜丽丝化妆品（Naris）制造。品牌独有的SNDP®技术将保湿成分送达角质层。E版本新增了品牌标志性保湿成分Nahlsgen®。本品为化妆品，没有经批准的改善皱纹功效。

**Key features:**

- 专为眼周设计的浓密局部护理霜
- E版本新增Nahlsgen®——品牌标志性保湿成分
- SNDP®技术将保湿成分送达角质层
- 无香料、无着色、无矿物油、无对羟基苯甲酸酯
- 25g——约可使用2–3个月

**Best suited for:** 在意眼周干燥、紧致感下降，想要一款滋润型眼周护理霜的人。

**Limitations:** 本品为普通化妆品，没有特别的官方注意事项。如使用后肌肤不适，请停止使用。

**Say to the customer:** “这是杉药局自有品牌PriEclat的眼周护理霜，质地滋润。早晚各一次，每只眼睛用约一粒米大小。它是化妆品，不是药品。”

**Dose / how to use (`dose`):** 早晚在护肤的最后一步使用：每只眼睛取约一粒米大小，分别涂抹于上眼睑和下眼睑。

##### Traditional Chinese (繁體中文) (`tc`) — PriEclat 眼周護理霜 E（25g）

**Name:** PriEclat 眼周護理霜 E（25g）

**What it does:** 專為眼周設計的濃密滋潤乳霜（局部用）。水分包裹肌膚，讓眼周呈現飽滿、緊緻、有光澤的印象——廠家原話：「讓眼周也擁有彈潤的水光肌。」無香料、無著色、無礦物油、無對羥基苯甲酸酯。

**Why it is good:** PriEclat是杉藥局的自有護膚品牌，由娜麗絲化妝品（Naris）製造。品牌獨有的SNDP®技術將保濕成分送達角質層。E版本新增了品牌標誌性保濕成分Nahlsgen®。本品為化妝品，沒有經核准的改善皺紋功效。

**Key features:**

- 專為眼周設計的濃密局部護理霜
- E版本新增Nahlsgen®——品牌標誌性保濕成分
- SNDP®技術將保濕成分送達角質層
- 無香料、無著色、無礦物油、無對羥基苯甲酸酯
- 25g——約可使用2–3個月

**Best suited for:** 在意眼周乾燥、緊緻感下降，想要一款滋潤型眼周護理霜的人。

**Limitations:** 本品為普通化妝品，沒有特別的官方注意事項。如使用後肌膚不適，請停止使用。

**Say to the customer:** “這是杉藥局自有品牌PriEclat的眼周護理霜，質地滋潤。早晚各一次，每隻眼睛用約一粒米大小。它是化妝品，不是藥品。”

**Dose / how to use (`dose`):** 早晚在護膚的最後一步使用：每隻眼睛取約一粒米大小，分別塗抹於上眼瞼和下眼瞼。

##### Japanese (日本語) (`ja`) — プリエクラ リンクルクリーム E（25g）

**Name:** プリエクラ リンクルクリーム E（25g）

**What it does:** 目元専用の、濃密でリッチな部分用クリームです。うるおいが肌を包み込み、目の周りをふっくらとハリのある、つややかな印象に導きます（メーカー表現：「目の周りも、弾むような、うる艶肌へ」）。無香料・無着色・無鉱物油・パラベンフリーです。

**Why it is good:** プリエクラはスギ薬局のオリジナルスキンケアブランドで、製造販売元は株式会社ナリス化粧品です。ブランド独自のSNDP®技術で、保湿成分を角質層まで届けます。Eバージョンには、ブランドを象徴する保湿成分ナールスゲン®が加わりました。化粧品であり、承認されたシワ改善の効能はありません。

**Key features:**

- 目元専用の濃密な部分用クリーム
- Eバージョンにナールスゲン®を追加（ブランドの象徴的な保湿成分）
- SNDP®技術で保湿成分を角質層へ
- 無香料・無着色・無鉱物油・パラベンフリー
- 25g／約2〜3ヶ月分

**Best suited for:** 目の周りの乾燥やハリ不足が気になり、リッチな目元用クリームをお探しの方に。

**Limitations:** 通常の化粧品としての使用上の注意のみで、特別な公式の注意事項はありません。肌に合わない場合は使用を中止してください。

**Say to the customer:** 「こちらはスギ薬局のオリジナルブランド、プリエクラの目元用クリームです。朝晩、片目につき米粒大ほどを使います。化粧品で、医薬品ではありません。」

**Dose / how to use (`dose`):** 朝晩、スキンケアの最後に。片目につき米粒大ほどを、上まぶたと下まぶたに分けてなじませます。

### 5.55 プリエクラ セラム E — `prieclat-serum`

- **Japanese name:** プリエクラ セラム E
- **English name:** PriEclat Serum E (30mL)
- **Brand key:** `prieclat`
- **Category:** `skincare`
- **Maker:** PriEclat プリエクラ
- **Size:** 30mL
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/prieclat-serum-photo.jpg`
- **Tags:** `moisture`, `quality`
- **Concerns:** `drySkin`, `spots`
- **Search keywords (`kw`):** prieclat serum e beauty serum sndp ceramide retinyl palmitate sugi naris プリエクラ セラム 美容液 ハリ 保湿 精华 精華 视黄醇 視黃醇 神经酰胺 神經醯胺 ナリス

#### Staff-only detail (Japanese)

**What it is:** スギ薬局のオリジナルスキンケアブランド「プリエクラ」の美容液（化粧品）です。製造販売元は株式会社ナリス化粧品。30mL入りです。

**Why:** ブランド独自のSNDP®技術で、保湿成分4種を角質層まで届ける設計です。注意：配合のパルミチン酸レチノールは化粧品のビタミンA誘導体であり、エリクシール レチノパワー リンクルクリームの医薬部外品・純粋レチノールとは別物です。レチノールの医薬品的な注意事項や「シワ改善」の効能は当てはまらないため、そのように案内しないでください。

**Features:**

- ブランド：プリエクラ（スギ薬局オリジナル）
- 製造販売元：株式会社ナリス化粧品
- 分類：化粧品
- 内容量：30mL
- SNDP®技術で保湿成分4種を角質層へ
- 無着色・無鉱物油

**Best for:** ハリと輝きを求める方、密着感のあるうるおい美容液をお探しの方に。

**Limits / cautions:** 化粧品としての通常の注意事項のみ。パルミチン酸レチノールは化粧品成分であり、純粋レチノール（医薬部外品）とは分けて案内してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Hydrolyzed hyaluronic acid — draws in moisture for deep hydration (delivered by SNDP® technology)
- Vitamin C derivative (magnesium ascorbyl phosphate) — moisturizes and supports a bright, clear look
- Vitamin E derivative (tocopheryl acetate) — moisturizes and conditions the skin
- Water-soluble proteoglycan — holds water in the skin for lasting moisture
- Retinyl palmitate — a vitamin A derivative that conditions the skin and supports smoothness (a cosmetic ingredient — no drug claim)
- Ceramides 2, 3 and 6 II — barrier moisturizers that help the skin hold its moisture
- Lipidure® (polyquaternium-51) — a highly moisturizing ingredient that forms a protective veil on the skin

**Simplified Chinese (简体中文):**

- 水解透明质酸——吸收水分，深层保湿（由SNDP®技术送达）
- 维生素C衍生物（抗坏血酸磷酸酯镁）——保湿，帮助肌肤明亮通透
- 维生素E衍生物（生育酚乙酸酯）——保湿，调理肌肤
- 水溶性蛋白聚糖——把水分锁在肌肤里，长效保湿
- 视黄醇棕榈酸酯——维生素A衍生物，调理肌肤，帮助平滑（化妆品成分，无药品功效）
- 神经酰胺2、3和6 II——屏障保湿成分，帮助肌肤锁住水分
- Lipidure®（聚季铵盐-51）——高保湿成分，在肌肤表面形成保护膜

**Traditional Chinese (繁體中文):**

- 水解透明質酸——吸收水分，深層保濕（由SNDP®技術送達）
- 維生素C衍生物（抗壞血酸磷酸酯鎂）——保濕，幫助肌膚明亮通透
- 維生素E衍生物（生育酚乙酸酯）——保濕，調理肌膚
- 水溶性蛋白聚醣——把水分鎖在肌膚裡，長效保濕
- 視黃醇棕櫚酸酯——維生素A衍生物，調理肌膚，幫助平滑（化妝品成分，無藥品功效）
- 神經醯胺2、3和6 II——屏障保濕成分，幫助肌膚鎖住水分
- Lipidure®（聚季銨鹽-51）——高保濕成分，在肌膚表面形成保護膜

**Japanese (日本語):**

- 加水分解ヒアルロン酸 — 水分を引き寄せ、深いうるおいを与えます（SNDP®技術で届けます）
- ビタミンC誘導体（リン酸アスコルビルMg） — うるおいを与え、明るく澄んだ印象を支えます
- ビタミンE誘導体（酢酸トコフェロール） — うるおいを与え、肌を整えます
- 水溶性プロテオグリカン — 水分を肌にとどめ、うるおいを持続させます
- パルミチン酸レチノール — 肌を整え、なめらかさを支えるビタミンA誘導体です（化粧品成分で、医薬品の効能はありません）
- セラミド2・3・6 II — 肌のうるおいを保つバリア保湿成分です
- リピジュア®（ポリクオタニウム-51） — 肌の表面に保護膜を作る、高い保湿力の成分です

#### Customer text by language

##### English (`en`) — PriEclat Serum E (30mL)

**Name:** PriEclat Serum E (30mL)

**What it does:** A highly adhesive beauty serum packed with moisturizing ingredients, for radiant, firm-looking skin — in the maker's words, “a serum that leads to glowing, firm-looking skin.” Colourant-free and mineral-oil-free.

**Why it is good:** PriEclat is Sugi Yakkyoku's own skincare brand, made by Naris Cosmetics. Four of its moisturizers are delivered into the stratum corneum by the brand's SNDP® technology. It also contains retinyl palmitate, a cosmetic vitamin A derivative — this is a cosmetic, with no drug claim.

**Key features:**

- Highly adhesive serum rich in moisturizing ingredients
- SNDP® technology delivers 4 of the moisturizers
- Ceramides 2, 3 and 6 II plus Lipidure® for the moisture barrier
- Retinyl palmitate — a cosmetic vitamin A derivative (no drug claim)
- Colourant-free, mineral-oil-free; 30mL

**Best suited for:** People who want firmness and radiance, and a moisture-rich serum that clings to the skin.

**Limitations:** A cosmetic for standard use — there are no special official cautions. Stop use if it does not agree with your skin.

**Say to the customer:** “This is PriEclat, Sugi's own brand. It is a rich serum for firmness and glow — use two or three pushes over the whole face after lotion. It is a cosmetic, not a medicine.”

**Dose / how to use (`dose`):** After lotion, spread 2–3 pushes over the whole face.

##### Simplified Chinese (简体中文) (`sc`) — PriEclat 精华液 E（30mL）

**Name:** PriEclat 精华液 E（30mL）

**What it does:** 一款高贴合度的美容精华，满载保湿成分，让肌肤呈现光泽、紧致的印象——厂家原话：“引导肌肤焕发光泽紧致的美容液。”无着色、无矿物油。

**Why it is good:** PriEclat是杉药局的自有护肤品牌，由娜丽丝化妆品制造。其中4种保湿成分通过品牌独有的SNDP®技术送达角质层。另含视黄醇棕榈酸酯——一种化妆品用的维生素A衍生物。本品为化妆品，没有药品功效标示。

**Key features:**

- 高贴合度、富含保湿成分的精华
- SNDP®技术送达其中4种保湿成分
- 神经酰胺2、3、6 II与Lipidure®呵护保湿屏障
- 视黄醇棕榈酸酯——化妆品用维生素A衍生物（无药品功效）
- 无着色、无矿物油；30mL

**Best suited for:** 想要紧致和光泽、喜欢贴合肌肤的滋润型精华的人。

**Limitations:** 本品为普通化妆品，没有特别的官方注意事项。如使用后肌肤不适，请停止使用。

**Say to the customer:** “这是杉药局自有品牌PriEclat的精华，质地滋润，主打紧致和光泽。化妆水之后按压2–3次涂满全脸。它是化妆品，不是药品。”

**Dose / how to use (`dose`):** 化妆水之后，取2–3泵涂抹于全脸。

##### Traditional Chinese (繁體中文) (`tc`) — PriEclat 精華液 E（30mL）

**Name:** PriEclat 精華液 E（30mL）

**What it does:** 一款高貼合度的美容精華，滿載保濕成分，讓肌膚呈現光澤、緊緻的印象——廠家原話：「引導肌膚煥發光澤緊緻的美容液。」無著色、無礦物油。

**Why it is good:** PriEclat是杉藥局的自有護膚品牌，由娜麗絲化妝品製造。其中4種保濕成分透過品牌獨有的SNDP®技術送達角質層。另含視黃醇棕櫚酸酯——一種化妝品用的維生素A衍生物。本品為化妝品，沒有藥品功效標示。

**Key features:**

- 高貼合度、富含保濕成分的精華
- SNDP®技術送達其中4種保濕成分
- 神經醯胺2、3、6 II與Lipidure®呵護保濕屏障
- 視黃醇棕櫚酸酯——化妝品用維生素A衍生物（無藥品功效）
- 無著色、無礦物油；30mL

**Best suited for:** 想要緊緻和光澤、喜歡貼合肌膚的滋潤型精華的人。

**Limitations:** 本品為普通化妝品，沒有特別的官方注意事項。如使用後肌膚不適，請停止使用。

**Say to the customer:** “這是杉藥局自有品牌PriEclat的精華，質地滋潤，主打緊緻和光澤。化妝水之後按壓2–3次塗滿全臉。它是化妝品，不是藥品。”

**Dose / how to use (`dose`):** 化妝水之後，取2–3泵塗抹於全臉。

##### Japanese (日本語) (`ja`) — プリエクラ セラム E（30mL）

**Name:** プリエクラ セラム E（30mL）

**What it does:** 保湿成分をたっぷり配合した、密着感の高い美容液です。輝くようなハリ肌へ導きます（メーカー表現：「輝くようなハリ肌に導く美容液」）。無着色・無鉱物油です。

**Why it is good:** プリエクラはスギ薬局のオリジナルスキンケアブランドで、製造販売元は株式会社ナリス化粧品です。保湿成分のうち4種は、ブランド独自のSNDP®技術で角質層まで届けます。ビタミンA誘導体のパルミチン酸レチノールも配合していますが、化粧品の成分であり、医薬品の効能はありません。

**Key features:**

- 保湿成分を豊富に配合した高密着美容液
- SNDP®技術で4種の保湿成分を角質層へ
- セラミド2・3・6 IIとリピジュア®でうるおいのバリアをケア
- パルミチン酸レチノール — 化粧品のビタミンA誘導体（医薬品の効能なし）
- 無着色・無鉱物油／30mL

**Best suited for:** ハリと輝きが欲しい方、肌に密着するうるおい感の高い美容液をお探しの方に。

**Limitations:** 通常の化粧品としての使用上の注意のみで、特別な公式の注意事項はありません。肌に合わない場合は使用を中止してください。

**Say to the customer:** 「こちらはスギ薬局のオリジナルブランド、プリエクラの美容液です。ハリとツヤのための、しっとり密着するタイプです。化粧水のあとに2〜3プッシュを顔全体にどうぞ。化粧品で、医薬品ではありません。」

**Dose / how to use (`dose`):** 化粧水のあと、2〜3プッシュを顔全体にのばします。

### 5.56 エリクシール ザ セラム aa — `elixir-serum-aa`

- **Japanese name:** エリクシール ザ セラム aa
- **English name:** ELIXIR The Serum aa (50mL)
- **Brand key:** `elixir`
- **Category:** `skincare`
- **Maker:** Shiseido 資生堂
- **Size:** 50mL
- **Quasi-drug:** yes (医薬部外品)
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/elixir-serum-photo.jpg`
- **Tags:** `effect`, `quality`
- **Concerns:** `spots`, `drySkin`
- **Search keywords (`kw`):** elixir the serum aa shiseido tranexamic acid coreximide whitening serum エリクシール ザ セラム 資生堂 美白 美容液 つや玉 トラネキサム酸 氨甲环酸 氨甲環酸 美白精华 美白精華

#### Staff-only detail (Japanese)

**What it is:** 株式会社資生堂、エリクシール シュペリエルの薬用高機能美容液（医薬部外品）です。50mL入りです。

**Why:** 有効成分はm-トラネキサム酸です。独自成分コアキシマイド（ヒドロキシエチルエチレン尿素）を配合し、美容成分は全21種です。倍速エッセンステクノロジーでキー成分を約2倍速く放出します。つけかえ用レフィル（50mL）もあります。重要：この製品にレチノールは含まれていません。エリクシールの店舗ページなどにある一般的なレチノールの注意書きは、この製品には当てはまりません。

**Features:**

- メーカー：株式会社資生堂（エリクシール シュペリエル）
- 分類：医薬部外品（薬用高機能美容液）
- 有効成分：m-トラネキサム酸
- 独自成分：コアキシマイド（ヒドロキシエチルエチレン尿素）
- 美容成分は全21種
- 内容量：50mL（約1.5ヶ月分）／つけかえ用レフィルあり
- レチノールは含みません

**Best for:** 美白ケアとハリ・ツヤのケアを1本で求める方に。

**Limits / cautions:** 公式の取り扱い注意：ガラス容器のため、キャップではなく本体を持って扱うこと。使用中はディスペンサーを外さないこと。直射日光や高温の場所を避けて保管すること。

#### Also in this product (`SUPPORTS`)

**English:**

- m-Tranexamic acid (active ingredient) — suppresses melanin production and prevents spots and freckles
- Coreximide — Shiseido's proprietary ingredient for firmness and moisture, delivered about twice as fast by the Speed Essence Technology

**Simplified Chinese (简体中文):**

- m-氨甲环酸（有效成分）——抑制黑色素生成，预防色斑和雀斑
- Coreximide——资生堂独家成分，呵护紧致和保湿，由倍速精华技术以约2倍速度送达

**Traditional Chinese (繁體中文):**

- m-氨甲環酸（有效成分）——抑制黑色素生成，預防色斑和雀斑
- Coreximide——資生堂獨家成分，呵護緊緻和保濕，由倍速精華技術以約2倍速度送達

**Japanese (日本語):**

- m-トラネキサム酸（有効成分） — メラニンの生成を抑え、シミ・そばかすを防ぎます
- コアキシマイド — ハリとうるおいのための資生堂独自成分で、倍速エッセンステクノロジーにより約2倍速く届けられます

#### Customer text by language

##### English (`en`) — ELIXIR The Serum aa (50mL)

**Name:** ELIXIR The Serum aa (50mL)

**What it does:** A medicated high-function serum for glowing “tsuyadama” skin. Its whitening care suppresses melanin production to prevent spots and freckles (the official claim wording), and it makes fine lines from dryness less noticeable (efficacy-tested). Its Speed Essence Technology releases the key ingredient about twice as fast.

**Why it is good:** The active ingredient is m-tranexamic acid, a whitening active that suppresses melanin production to prevent spots and freckles. Coreximide is Shiseido's proprietary ingredient for firmness and moisture, delivered about twice as fast by the Speed Essence Technology. The formula brings together 21 beauty ingredients in total.

**Key features:**

- Medicated high-function serum (quasi-drug)
- Active ingredient: m-tranexamic acid — suppresses melanin, prevents spots and freckles
- Coreximide — Shiseido's proprietary firmness-and-moisture ingredient
- Speed Essence Technology releases the key ingredient about twice as fast
- Makes dryness fine lines less noticeable (efficacy-tested)
- 50mL — about 1.5 months; refill available

**Best suited for:** People who want whitening care and firmness/glow in one high-function serum.

**Limitations:** Official handling notes: the bottle is glass — lift it by the bottle body, not by the cap. Do not remove the dispenser during use. Keep away from direct sunlight and high temperatures.

**Say to the customer:** “This is ELIXIR's top serum from Shiseido. It is a medicated serum — its active ingredient helps prevent dark spots, and it also cares for firmness and glow. Two pushes, morning and night, after lotion.”

**Dose / how to use (`dose`):** Morning and night, after lotion: press the dispenser twice into your palm and blend over the whole face. (One bottle lasts about 1.5 months.)

##### Simplified Chinese (简体中文) (`sc`) — ELIXIR 怡丽丝尔 高功能美白精华 aa（50mL）

**Name:** ELIXIR 怡丽丝尔 高功能美白精华 aa（50mL）

**What it does:** 一款药用高功能精华，打造有光泽的“水玉光”肌肤。其美白护理能抑制黑色素生成，预防色斑和雀斑（官方功效表述），并让干燥引起的细纹不明显（经功效测试）。采用倍速精华技术，核心成分的释放速度约为原来的2倍。

**Why it is good:** 有效成分为m-氨甲环酸——美白有效成分，抑制黑色素生成，预防色斑和雀斑。Coreximide是资生堂独家成分，呵护紧致和保湿，并通过倍速精华技术以约2倍速度送达。全配方共含21种美容成分。

**Key features:**

- 药用高功能精华（医药部外品）
- 有效成分：m-氨甲环酸——抑制黑色素，预防色斑和雀斑
- Coreximide——资生堂独家的紧致保湿成分
- 倍速精华技术，核心成分释放速度约2倍
- 让干燥细纹不明显（经功效测试）
- 50mL——约1.5个月用量；有替换装

**Best suited for:** 想在一瓶高功能精华里同时实现美白护理和紧致光泽的人。

**Limitations:** 官方使用注意事项：瓶身为玻璃——请托住瓶身拿取，不要只拿瓶盖。使用期间请勿取下压泵。请避免阳光直射和高温场所存放。

**Say to the customer:** “这是资生堂ELIXIR的顶级精华，属于药用精华。有效成分帮助预防色斑，同时护理紧致和光泽。早晚在化妆水之后按压2次使用。”

**Dose / how to use (`dose`):** 早晚在化妆水之后：按压2次于掌心，涂抹于全脸。（一瓶约可使用1.5个月。）

##### Traditional Chinese (繁體中文) (`tc`) — ELIXIR 怡麗絲爾 高功能美白精華 aa（50mL）

**Name:** ELIXIR 怡麗絲爾 高功能美白精華 aa（50mL）

**What it does:** 一款藥用高功能精華，打造有光澤的「水玉光」肌膚。其美白護理能抑制黑色素生成，預防色斑和雀斑（官方功效表述），並讓乾燥引起的細紋不明顯（經功效測試）。採用倍速精華技術，核心成分的釋放速度約為原來的2倍。

**Why it is good:** 有效成分為m-氨甲環酸——美白有效成分，抑制黑色素生成，預防色斑和雀斑。Coreximide是資生堂獨家成分，呵護緊緻和保濕，並透過倍速精華技術以約2倍速度送達。全配方共含21種美容成分。

**Key features:**

- 藥用高功能精華（醫藥部外品）
- 有效成分：m-氨甲環酸——抑制黑色素，預防色斑和雀斑
- Coreximide——資生堂獨家的緊緻保濕成分
- 倍速精華技術，核心成分釋放速度約2倍
- 讓乾燥細紋不明顯（經功效測試）
- 50mL——約1.5個月用量；有替換裝

**Best suited for:** 想在一瓶高功能精華裡同時實現美白護理和緊緻光澤的人。

**Limitations:** 官方使用注意事項：瓶身為玻璃——請托住瓶身拿取，不要只拿瓶蓋。使用期間請勿取下壓泵。請避免陽光直射和高溫場所存放。

**Say to the customer:** “這是資生堂ELIXIR的頂級精華，屬於藥用精華。有效成分幫助預防色斑，同時護理緊緻和光澤。早晚在化妝水之後按壓2次使用。”

**Dose / how to use (`dose`):** 早晚在化妝水之後：按壓2次於掌心，塗抹於全臉。（一瓶約可使用1.5個月。）

##### Japanese (日本語) (`ja`) — エリクシール ザ セラム aa（50mL）

**Name:** エリクシール ザ セラム aa（50mL）

**What it does:** 輝くような「つや玉」肌のための薬用高機能美容液です。美白ケアとして、メラニンの生成を抑えてシミ・そばかすを防ぎます（公式の効能表現）。乾燥による小じわを目立たなくする効果も確認されています（効能評価試験済み）。倍速エッセンステクノロジーにより、キー成分を約2倍の速さで放出します。

**Why it is good:** 有効成分はm-トラネキサム酸で、メラニンの生成を抑え、シミ・そばかすを防ぎます。コアキシマイドは資生堂の独自成分で、ハリとうるおいを支え、倍速エッセンステクノロジーで約2倍速く届けられます。美容成分は全21種です。

**Key features:**

- 薬用高機能美容液（医薬部外品）
- 有効成分：m-トラネキサム酸 — メラニンの生成を抑え、シミ・そばかすを防ぐ
- コアキシマイド — ハリとうるおいのための資生堂独自成分
- 倍速エッセンステクノロジーでキー成分を約2倍速く放出
- 乾燥による小じわを目立たなくする（効能評価試験済み）
- 50mL／約1.5ヶ月分・つけかえ用あり

**Best suited for:** 美白ケアと、ハリ・ツヤのケアを1本の高機能美容液で済ませたい方に。

**Limitations:** 公式の取り扱い注意：容器はガラス製です。キャップではなく容器本体を持って持ち上げてください。使用中はディスペンサーを外さないでください。直射日光や高温の場所を避けて保管してください。

**Say to the customer:** 「こちらは資生堂エリクシールの最上位美容液で、医薬部外品です。有効成分がシミを防ぎ、ハリとツヤもケアします。朝晩、化粧水のあとに2プッシュどうぞ。」

**Dose / how to use (`dose`):** 朝晩、化粧水のあとに、ディスペンサーを2回押して手のひらに取り、顔全体になじませます。（1本で約1.5ヶ月分です。）

### 5.57 エリクシール トータルV ファーミングクリーム ca — `elixir-totalv`

- **Japanese name:** エリクシール トータルV ファーミングクリーム ca
- **English name:** ELIXIR Total V Firming Cream ca (50g)
- **Brand key:** `elixir`
- **Category:** `skincare`
- **Maker:** Shiseido 資生堂
- **Size:** 50g
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/elixir-totalv-photo.jpg`
- **Tags:** `moisture`, `effect`, `quality`
- **Concerns:** `drySkin`
- **Search keywords (`kw`):** elixir total v firming cream ca shiseido night cream tension wrapping エリクシール トータルV ファーミングクリーム 資生堂 ハリ 弾力 たるみ ナイトクリーム 紧致 面霜 緊緻 晚霜

#### Staff-only detail (Japanese)

**What it is:** 株式会社資生堂、エリクシール シュペリエルのナイトクリーム（化粧品）です。50g入り、スパチュラ付きです。

**Why:** 現行の「ca」バージョンで、2026年9月21日にリニューアルされました。2023年の旧バージョン（トータルVテクノロジー）は置き換え済みです。旧品と混同しないでください。張力ラッピングテクノロジーで肌を引き締め、ハリ・弾力で満たす設計です。超薄型のつけかえ用レフィル（50g）もあります。化粧品であり、医薬部外品ではありません。

**Features:**

- メーカー：株式会社資生堂（エリクシール シュペリエル）
- 分類：化粧品（医薬部外品ではありません）
- 現行「ca」バージョン（2026年9月21日リニューアル）
- 内容量：50g（約5ヶ月分）／スパチュラ付き
- 超薄型つけかえ用レフィル（50g）あり

**Best for:** たるみや弾力の低下が気になる方、集中ケアのナイトクリームをお探しの方に。

**Limits / cautions:** 使用後はキャップを閉め、スパチュラと容器のふちを清潔に保つこと。直射日光・高温多湿を避けて保管すること。旧バージョン（2023年発売）とは別商品として案内してください。

#### Also in this product (`SUPPORTS`)

**English:**

- Tension Wrapping Technology — forms a firming film that wraps the skin from all directions
- V Build CP EX (rosehip, rosemary, licorice, iris, raspberry and burnet extracts with glycerin) — the maker's complex for firmness and elasticity
- V Firming CP EX (cornflower, watercress and seaweed extracts with glycerin) — the maker's complex supporting a tightened look
- Collagenesis® (peony, rose, hydroxyproline and bupleurum root extracts with glycerin) — Shiseido's proprietary complex supporting skin firmness

**Simplified Chinese (简体中文):**

- 张力包裹技术——形成从各个方向包裹肌肤的紧致膜
- V Build CP EX（玫瑰果、迷迭香、甘草、鸢尾、覆盆子和地榆提取物与甘油）——厂家的紧致弹性复合成分
- V Firming CP EX（矢车菊、西洋菜和海藻提取物与甘油）——厂家的收紧感复合成分
- Collagenesis®（牡丹、玫瑰、羟脯氨酸和柴胡根提取物与甘油）——资生堂独家的紧致复合成分

**Traditional Chinese (繁體中文):**

- 張力包裹技術——形成從各個方向包裹肌膚的緊緻膜
- V Build CP EX（玫瑰果、迷迭香、甘草、鳶尾、覆盆子和地榆萃取物與甘油）——廠家的緊緻彈性複合成分
- V Firming CP EX（矢車菊、西洋菜和海藻萃取物與甘油）——廠家的收緊感複合成分
- Collagenesis®（牡丹、玫瑰、羥脯氨酸和柴胡根萃取物與甘油）——資生堂獨家的緊緻複合成分

**Japanese (日本語):**

- 張力ラッピングテクノロジー — あらゆる方向から肌を包み込む、引き締めの膜を作ります
- VビルドCP EX（ローズヒップ、ローズマリー、カンゾウ、アイリス、ラズベリー、ワレモコウのエキスとグリセリン） — ハリ・弾力のためのメーカーの複合成分です
- VファーミングCP EX（ヤグルマギク、オランダガラシ、海藻のエキスとグリセリン） — 引き締まった印象を支えるメーカーの複合成分です
- コラジェネシス®（シャクヤク、バラ、ヒドロキシプロリン、ミシマサイコ根のエキスとグリセリン） — 肌のハリを支える資生堂独自の複合成分です

#### Customer text by language

##### English (`en`) — ELIXIR Total V Firming Cream ca (50g)

**Name:** ELIXIR Total V Firming Cream ca (50g)

**What it does:** A night cream that wraps the skin in a tension film — its Tension Wrapping Technology tightens the skin and fills it with firmness and elasticity (in the maker's words, “a cream that tightens the skin and fills it with firmness and elasticity”). It also makes fine lines from dryness less noticeable (efficacy-tested). One jar lasts about 5 months. A spatula is included.

**Why it is good:** This is Shiseido's current version, renewed in September 2026. The maker's own complexes — V Build CP EX, V Firming CP EX and Collagenesis® — are complexes of plant extracts with glycerin, presented the way the maker presents them: for firmness, elasticity and a tightened look.

**Key features:**

- Night cream with Tension Wrapping Technology
- V Build CP EX and V Firming CP EX — the maker's firmness complexes
- Collagenesis® — Shiseido's proprietary firmness complex
- Makes dryness fine lines less noticeable (efficacy-tested)
- 50g — about 5 months per jar; spatula included; refill available

**Best suited for:** People concerned about sagging and loss of elasticity who want an intensive night cream.

**Limitations:** Close the cap after use. Wipe the spatula and the jar rim clean after use. Store away from direct sunlight and high humidity.

**Say to the customer:** “This is ELIXIR's intensive night cream from Shiseido. It wraps the skin in a firming film while you sleep. Use one pearl-sized amount at night, as the last step — one jar lasts about five months.”

**Dose / how to use (`dose`):** At night, as the last step of skincare: spread one pearl-grain amount over the whole face. The maker recommends a roughly 1-minute lifting massage: puff your cheeks for 5 seconds, lift along three points on each side of the face twice, then sweep out to the temples and hold for 10 seconds.

##### Simplified Chinese (简体中文) (`sc`) — ELIXIR 怡丽丝尔 Total V 紧致面霜 ca（50g）

**Name:** ELIXIR 怡丽丝尔 Total V 紧致面霜 ca（50g）

**What it does:** 一款夜间面霜，用张力膜包裹肌肤——其张力包裹技术能收紧肌肤，让肌肤充满紧致和弹性（厂家原话：“收紧肌肤、赋予紧致与弹性的面霜”）。也能让干燥引起的细纹不明显（经功效测试）。一罐约可使用5个月，附挖勺。

**Why it is good:** 这是资生堂的现行版本，2026年9月更新。厂家自家的复合成分——V Build CP EX、V Firming CP EX和Collagenesis®——是由植物提取物与甘油组成的复合物，按厂家的表述呈现：呵护紧致、弹性和收紧感。

**Key features:**

- 采用张力包裹技术的夜间面霜
- V Build CP EX与V Firming CP EX——厂家的紧致复合成分
- Collagenesis®——资生堂独家的紧致复合成分
- 让干燥细纹不明显（经功效测试）
- 50g——一罐约5个月；附挖勺；有替换装

**Best suited for:** 在意松弛和弹性下降、想要一款强效夜间护理面霜的人。

**Limitations:** 使用后请盖好盖子。挖勺和罐口使用后请擦拭干净。请避免阳光直射和高温潮湿存放。

**Say to the customer:** “这是资生堂ELIXIR的强效晚霜。睡眠时用紧致膜包裹肌肤。晚上在护肤最后一步用一颗珍珠大小，一罐大约能用五个月。”

**Dose / how to use (`dose`):** 晚上在护肤的最后一步：取一颗珍珠大小涂满全脸。厂家推荐约1分钟的提拉按摩：鼓起脸颊5秒，沿脸部每侧3个点向上提拉2次，再向太阳穴方向推开并停留10秒。

##### Traditional Chinese (繁體中文) (`tc`) — ELIXIR 怡麗絲爾 Total V 緊緻面霜 ca（50g）

**Name:** ELIXIR 怡麗絲爾 Total V 緊緻面霜 ca（50g）

**What it does:** 一款夜間面霜，用張力膜包裹肌膚——其張力包裹技術能收緊肌膚，讓肌膚充滿緊緻和彈性（廠家原話：「收緊肌膚、賦予緊緻與彈性的面霜」）。也能讓乾燥引起的細紋不明顯（經功效測試）。一罐約可使用5個月，附挖勺。

**Why it is good:** 這是資生堂的現行版本，2026年9月更新。廠家自家的複合成分——V Build CP EX、V Firming CP EX和Collagenesis®——是由植物萃取物與甘油組成的複合物，按廠家的表述呈現：呵護緊緻、彈性和收緊感。

**Key features:**

- 採用張力包裹技術的夜間面霜
- V Build CP EX與V Firming CP EX——廠家的緊緻複合成分
- Collagenesis®——資生堂獨家的緊緻複合成分
- 讓乾燥細紋不明顯（經功效測試）
- 50g——一罐約5個月；附挖勺；有替換裝

**Best suited for:** 在意鬆弛和彈性下降、想要一款強效夜間護理面霜的人。

**Limitations:** 使用後請蓋好蓋子。挖勺和罐口使用後請擦拭乾淨。請避免陽光直射和高溫潮濕存放。

**Say to the customer:** “這是資生堂ELIXIR的強效晚霜。睡眠時用緊緻膜包裹肌膚。晚上在護膚最後一步用一顆珍珠大小，一罐大約能用五個月。”

**Dose / how to use (`dose`):** 晚上在護膚的最後一步：取一顆珍珠大小塗滿全臉。廠家推薦約1分鐘的提拉按摩：鼓起臉頰5秒，沿臉部每側3個點向上提拉2次，再向太陽穴方向推開並停留10秒。

##### Japanese (日本語) (`ja`) — エリクシール トータルV ファーミングクリーム ca（50g）

**Name:** エリクシール トータルV ファーミングクリーム ca（50g）

**What it does:** 張力のある膜で肌を包み込むナイトクリームです。張力ラッピングテクノロジーで肌を引き締め、ハリ・弾力で満たします（メーカー表現：「肌を引き締め、ハリ・弾力で満たすクリーム」）。乾燥による小じわを目立たなくする効果も確認されています（効能評価試験済み）。1個で約5ヶ月使えます。スパチュラ付きです。

**Why it is good:** 資生堂の現行バージョンで、2026年9月にリニューアルされました。メーカー独自の複合成分、VビルドCP EX、VファーミングCP EX、コラジェネシス®を、メーカーの表現どおりに紹介しています。いずれも植物エキスとグリセリンの複合成分で、ハリ・弾力と引き締まった印象を支えます。

**Key features:**

- 張力ラッピングテクノロジーのナイトクリーム
- VビルドCP EX・VファーミングCP EX — メーカーのハリ複合成分
- コラジェネシス® — 資生堂独自のハリ複合成分
- 乾燥による小じわを目立たなくする（効能評価試験済み）
- 50g／1個で約5ヶ月分・スパチュラ付き・つけかえ用あり

**Best suited for:** たるみや弾力の低下が気になり、集中ケアのナイトクリームをお探しの方に。

**Limitations:** 使用後はキャップを閉めてください。スパチュラと容器のふちは清潔に拭いてください。直射日光や高温多湿を避けて保管してください。

**Say to the customer:** 「こちらは資生堂エリクシールの集中ナイトクリームです。寝ている間に、引き締めの膜で肌を包みます。夜の最後にパール粒大ほどをどうぞ。1個で約5ヶ月使えます。」

**Dose / how to use (`dose`):** 夜、スキンケアの最後に、パール粒大ほどを顔全体にのばします。メーカー推奨の約1分間のリフトマッサージ：頬を5秒ふくらませ、顔の左右3点をそれぞれ2回引き上げ、最後にこめかみへ流して10秒キープします。

### 5.58 エリクシール レチノパワー リンクルクリーム ba L — `elixir-retinol-l`

- **Japanese name:** エリクシール レチノパワー リンクルクリーム ba L
- **English name:** ELIXIR Retinol Power Wrinkle Cream ba — Large (22g)
- **Brand key:** `elixir`
- **Category:** `skincare`
- **Maker:** Shiseido 資生堂
- **Size:** 22g
- **Quasi-drug:** yes (医薬部外品)
- **Benefit-first (simple) view:** yes
- **Photo:** `assets/elixir-retinol-photo.jpg`
- **Tags:** `effect`, `quality`
- **Concerns:** `drySkin`, `spots`
- **Search keywords (`kw`):** elixir retinol power wrinkle cream ba large shiseido pure retinol エリクシール レチノパワー リンクルクリーム 資生堂 純粋レチノール シワ改善 视黄醇 視黃醇 皱纹 皺紋 抗皱 抗皺 ラージサイズ

#### Staff-only detail (Japanese)

**What it is:** 株式会社資生堂、エリクシール シュペリエルの薬用シワ改善クリーム（医薬部外品）です。このページはラージサイズ22gです（棚の箱に「ラージサイズ」と表示されていました）。

**Why:** 有効成分はレチノールとトラネキサム酸です。現行の「ba」バージョンは2025年9月21日にリニューアルされました。旧バージョンは生産終了しており、旧モデルのつけかえ用レフィルは新しい容器には合わないため、初めての購入では必ず新しい本体を案内してください。サイズはS 15gとL 22gの2種で、Lにはつけかえ用もあります。

**Features:**

- メーカー：株式会社資生堂（エリクシール シュペリエル）
- 分類：医薬部外品（薬用シワ改善クリーム）
- 有効成分：レチノール、トラネキサム酸
- 現行「ba」バージョン（2025年9月21日リニューアル）
- サイズ：S 15g／L 22g（このページはL）
- Lのつけかえ用レフィルあり（旧モデルのレフィルは新型容器に合わない）

**Best for:** 目元・口元・額・首のシワを改善したい方に。

**Limits / cautions:** メーカー公式のレチノールのルール（お客様向けページにも掲載）：朝使う場合は、レチノールの効果を守るため紫外線防止効果のある化粧品を重ねること。レチノール配合製品で肌トラブルが起きたことがある方、肌トラブルを起こしやすい方は使用しないこと。初めての方や敏感な方は、最初の2週間は夜のみ2〜3日に1回、次の2週間は毎晩と、段階的に増やすこと。レチノール製品を複数重ねないこと（1品ずつ取り入れる）。決められた量と回数を守ること。まぶたには塗らないこと。旧モデルのレフィルは新型容器に合わないため、初回購入は新型の本体が必要です。

#### Also in this product (`SUPPORTS`)

**English:**

- Pure retinol (active ingredient) — improves wrinkles; protected by Retinol Triple Lock Technology™ so it stays potent
- Tranexamic acid (active ingredient) — suppresses melanin production and prevents spots and freckles
- Collagenesis® — Shiseido's proprietary complex supporting collagen density and firmness

**Simplified Chinese (简体中文):**

- 纯粹视黄醇（有效成分）——改善皱纹；由视黄醇三重锁技术™保护，保持效力
- 氨甲环酸（有效成分）——抑制黑色素生成，预防色斑和雀斑
- Collagenesis®——资生堂独家复合成分，帮助胶原密度和紧致

**Traditional Chinese (繁體中文):**

- 純粹視黃醇（有效成分）——改善皺紋；由視黃醇三重鎖技術™保護，保持效力
- 氨甲環酸（有效成分）——抑制黑色素生成，預防色斑和雀斑
- Collagenesis®——資生堂獨家複合成分，幫助膠原密度和緊緻

**Japanese (日本語):**

- 純粋レチノール（有効成分） — シワを改善します。レチノールトリプルロックテクノロジー™で守られ、効力を保ちます
- トラネキサム酸（有効成分） — メラニンの生成を抑え、シミ・そばかすを防ぎます
- コラジェネシス® — コラーゲン密度とハリを支える、資生堂独自の複合成分です

#### Customer text by language

##### English (`en`) — ELIXIR Retinol Power Wrinkle Cream ba — Large (22g)

**Name:** ELIXIR Retinol Power Wrinkle Cream ba — Large (22g)

**What it does:** A medicated wrinkle-improvement cream. Its active ingredient, pure retinol, works deep in the skin to improve wrinkles — the only retinol approved in Japan as a wrinkle-improving quasi-drug active (in the maker's words, “the only pure retinol in Japan that improves wrinkles”). With it, the skin produces more of its own hyaluronic acid, holds more water, and collagen density in the dermis rises (the official claim framing). The finish is soft, glowing “tsuyadama” skin.

**Why it is good:** It has two active ingredients: pure retinol, which improves wrinkles, and tranexamic acid, which suppresses melanin production to prevent spots and freckles. Retinol Triple Lock Technology™ protects the retinol so it stays potent, and Collagenesis® supports collagen density and firmness. This is the current “ba” version, renewed in September 2025, in the large 22g size.

**Key features:**

- Medicated wrinkle-improvement cream (quasi-drug)
- Active ingredient: pure retinol — improves wrinkles
- Active ingredient: tranexamic acid — prevents spots and freckles
- Retinol Triple Lock Technology™ keeps the retinol potent
- Large size 22g — about 3 months used on one area
- Current “ba” version (renewed September 2025)

**Best suited for:** People who want to improve visible wrinkles around the eyes and mouth, on the forehead or neck.

**Limitations:** The maker's official retinol rules: If you use it in the morning, follow with a UV-protection cosmetic to protect the retinol's effect. Do not use if retinol products have ever troubled your skin, or if your skin is prone to trouble. First-time or sensitive users: build up gradually — for the first 2 weeks use it only at night, once every 2–3 days; for the next 2 weeks use it every night; then increase slowly. Do not layer several retinol products at once — introduce one product at a time. Keep to the stated amount and frequency. Do not apply to the eyelids.

**Say to the customer:** “This is Shiseido ELIXIR's medicated wrinkle cream, with pure retinol — in Japan it is the only retinol approved to improve wrinkles. Start slowly: at night only, every two or three days, for the first two weeks. And if you use it in the morning, please wear a UV-protection cosmetic over it.”

**Dose / how to use (`dose`):** Morning and night, as the last step of skincare: take one small pearl-grain amount on your fingertips and blend gently into wrinkle-prone areas (around the eyes and mouth, the forehead, the neck). The large 22g lasts about 3 months used on one area.

##### Simplified Chinese (简体中文) (`sc`) — ELIXIR 怡丽丝尔 视黄醇抗皱霜 ba（大容量22g）

**Name:** ELIXIR 怡丽丝尔 视黄醇抗皱霜 ba（大容量22g）

**What it does:** 一款药用抗皱霜。有效成分纯粹视黄醇深入肌肤，改善皱纹——它是日本唯一获准作为医药部外品抗皱有效成分的视黄醇（厂家原话：“日本唯一能改善皱纹的纯粹视黄醇”）。同时，肌肤自身生成的透明质酸增加，水分含量提高，真皮中的胶原密度也随之提升（官方功效表述）。使用后呈现柔软、有光泽的“水玉光”肌肤。

**Why it is good:** 含两种有效成分：改善皱纹的纯粹视黄醇，以及抑制黑色素生成、预防色斑和雀斑的氨甲环酸。视黄醇三重锁技术™保护视黄醇保持效力，Collagenesis®帮助胶原密度和紧致。这是现行“ba”版本，2025年9月更新，本页为大容量22g装。

**Key features:**

- 药用抗皱霜（医药部外品）
- 有效成分：纯粹视黄醇——改善皱纹
- 有效成分：氨甲环酸——预防色斑和雀斑
- 视黄醇三重锁技术™，保持视黄醇效力
- 大容量22g——单处使用约3个月
- 现行“ba”版本（2025年9月更新）

**Best suited for:** 想改善眼周、嘴角、额头或颈部明显皱纹的人。

**Limitations:** 厂家的官方视黄醇使用规则：早晨使用时，请随后使用带防晒功能的化妆品，以保护视黄醇的效果。曾因视黄醇产品出现肌肤问题的人、或肌肤容易出问题的人，请勿使用。初次使用或敏感肌请逐步增加：最初2周仅在夜间使用，每2–3天一次；接下来的2周每晚使用；之后再慢慢增加。请勿同时叠加多款视黄醇产品，一次只引入一款。请遵守规定的用量和频率。请勿涂抹于眼睑。

**Say to the customer:** “这是资生堂ELIXIR的药用抗皱霜，含纯粹视黄醇——在日本，它是唯一获准改善皱纹的视黄醇。请慢慢开始：最初两周只在晚上用，每两三天一次。早晨使用时请配合带防晒功能的化妆品。”

**Dose / how to use (`dose`):** 早晚在护肤的最后一步：取一颗小珍珠大小于指尖，轻轻涂抹于容易出现皱纹的部位（眼周、嘴角、额头、颈部）。大容量22g单处使用约可使用3个月。

##### Traditional Chinese (繁體中文) (`tc`) — ELIXIR 怡麗絲爾 視黃醇抗皺霜 ba（大容量22g）

**Name:** ELIXIR 怡麗絲爾 視黃醇抗皺霜 ba（大容量22g）

**What it does:** 一款藥用抗皺霜。有效成分純粹視黃醇深入肌膚，改善皺紋——它是日本唯一獲准作為醫藥部外品抗皺有效成分的視黃醇（廠家原話：「日本唯一能改善皺紋的純粹視黃醇」）。同時，肌膚自身生成的透明質酸增加，水分含量提高，真皮中的膠原密度也隨之提升（官方功效表述）。使用後呈現柔軟、有光澤的「水玉光」肌膚。

**Why it is good:** 含兩種有效成分：改善皺紋的純粹視黃醇，以及抑制黑色素生成、預防色斑和雀斑的氨甲環酸。視黃醇三重鎖技術™保護視黃醇保持效力，Collagenesis®幫助膠原密度和緊緻。這是現行「ba」版本，2025年9月更新，本頁為大容量22g裝。

**Key features:**

- 藥用抗皺霜（醫藥部外品）
- 有效成分：純粹視黃醇——改善皺紋
- 有效成分：氨甲環酸——預防色斑和雀斑
- 視黃醇三重鎖技術™，保持視黃醇效力
- 大容量22g——單處使用約3個月
- 現行「ba」版本（2025年9月更新）

**Best suited for:** 想改善眼周、嘴角、額頭或頸部明顯皺紋的人。

**Limitations:** 廠家的官方視黃醇使用規則：早晨使用時，請隨後使用帶防曬功能的化妝品，以保護視黃醇的效果。曾因視黃醇產品出現肌膚問題的人、或肌膚容易出問題的人，請勿使用。初次使用或敏感肌請逐步增加：最初2週僅在夜間使用，每2–3天一次；接下來的2週每晚使用；之後再慢慢增加。請勿同時疊加多款視黃醇產品，一次只引入一款。請遵守規定的用量和頻率。請勿塗抹於眼瞼。

**Say to the customer:** “這是資生堂ELIXIR的藥用抗皺霜，含純粹視黃醇——在日本，它是唯一獲准改善皺紋的視黃醇。請慢慢開始：最初兩週只在晚上用，每兩三天一次。早晨使用時請配合帶防曬功能的化妝品。”

**Dose / how to use (`dose`):** 早晚在護膚的最後一步：取一顆小珍珠大小於指尖，輕輕塗抹於容易出現皺紋的部位（眼周、嘴角、額頭、頸部）。大容量22g單處使用約可使用3個月。

##### Japanese (日本語) (`ja`) — エリクシール レチノパワー リンクルクリーム ba L（22g）

**Name:** エリクシール レチノパワー リンクルクリーム ba L（22g）

**What it does:** 薬用のシワ改善クリームです。有効成分の純粋レチノールが肌の奥に働き、シワを改善します。日本で唯一、シワ改善の医薬部外品有効成分として承認されたレチノールです（メーカー表現：「日本で唯一、シワを改善する純粋レチノール」）。肌自らが生み出すヒアルロン酸が増え、水分量が高まり、真皮のコラーゲン密度も高まります（公式の効能表現）。仕上がりは、やわらかく輝く「つや玉」肌です。

**Why it is good:** 有効成分は2つです。シワを改善する純粋レチノールと、メラニンの生成を抑えてシミ・そばかすを防ぐトラネキサム酸です。レチノールトリプルロックテクノロジー™がレチノールを守り、効力を保ちます。コラジェネシス®がコラーゲン密度とハリを支えます。2025年9月にリニューアルされた現行の「ba」バージョンで、このページはラージサイズ22gです。

**Key features:**

- 薬用シワ改善クリーム（医薬部外品）
- 有効成分：純粋レチノール — シワを改善する
- 有効成分：トラネキサム酸 — シミ・そばかすを防ぐ
- レチノールトリプルロックテクノロジー™でレチノールの効力を保持
- ラージサイズ22g — 1部位使用で約3ヶ月分
- 現行「ba」バージョン（2025年9月リニューアル）

**Best suited for:** 目元・口元、額、首などの目立つシワを改善したい方に。

**Limitations:** メーカー公式のレチノールのルールです。朝使う場合は、レチノールの効果を守るため、紫外線防止効果のある化粧品を重ねてください。レチノール配合製品で肌トラブルが起きたことがある方、肌トラブルを起こしやすい方は使わないでください。初めての方・敏感な方は少しずつ増やしてください。最初の2週間は夜のみ、2〜3日に1回。次の2週間は毎晩。その後、少しずつ増やします。レチノール製品を複数重ねないでください。1品ずつ取り入れてください。決められた量と回数を守ってください。まぶたには塗らないでください。

**Say to the customer:** 「こちらは資生堂エリクシールの薬用シワ改善クリームで、有効成分は純粋レチノールです。日本で唯一、シワ改善が認められたレチノールです。最初は夜だけ、2〜3日に1回から始めてください。朝使う日は、紫外線防止効果のある化粧品を重ねてください。」

**Dose / how to use (`dose`):** 朝晩、スキンケアの最後に。小さなパール粒大ほどを指先に取り、シワの気になる部分（目元・口元・額・首など）にやさしくなじませます。ラージサイズ22gは、1部位の使用で約3ヶ月分です。

## 6. Comparison cards

Note shown with every comparison, by language (`CMP_LABEL_NOTE`):

- **English:** The official package label of each product is the final source for its effects, dosage and cautions.
- **Simplified Chinese (简体中文):** 各产品的效能、用法用量与注意事项，请以产品包装和说明书的官方记载为准。
- **Traditional Chinese (繁體中文):** 各產品的效能、用法用量與注意事項，請以產品包裝和說明書的官方記載為準。
- **Japanese (日本語):** 効能・用法・注意事項は、各製品のパッケージ・添付文書の記載が正式な情報です。

Comparison search wiring (`CMP_SEARCH`):

| Target | Search terms | Label shown |
|---|---|---|
| `cmp-piles` | alinamin, アリナミン | 比較を見る：パイルズEXα HIGH vs アリナミンEXプラス → |
| `cmp-bufferin` | eve, イブ | 比較を見る：バファリンプレミアムDX クイック＋ vs イブA錠EX → |
| `cmp-feitas-loxonin` | フェイタス, フェイタスzα, ジクサス, feitas, ロキソニン, ロキソニンex, loxonin, プレミアム, フェイタスzプレミアム | 比較を見る：フェイタスZプレミアム vs ロキソニンEXテープ → |
| `cmp-hari` | ハリープレミアム, hari premium, プレミアムnx | 比較を見る：ハリープレミアムNX vs ハリーエースプレミアムα → |
| `cmp-hari` | ハリーエース, hari ace, エースプレミアム | 比較を見る：ハリープレミアムNX vs ハリーエースプレミアムα → |

### 6.1 Piles EXα HIGH vs Alinamin EX Plus — `cmp-piles`

- **Linked catalog product:** `piles-exa`
- **Table first:** no
- **Button text:** en: Compare with Alinamin EX Plus / sc: 与 Alinamin EX Plus 对比 / tc: 與 Alinamin EX Plus 對比 / ja: アリナミンEXプラスと比較する

#### English (`en`)

**kicker:** Comparison · Vitamin B medicine

**title:** Piles EXα HIGH vs Alinamin EX Plus

**sub:** Both are Class 3 OTC vitamin B medicines, used for eyestrain, stiff shoulders, back pain and similar symptoms.

**ref:** Sold at our store: Piles EXα HIGH. Alinamin EX Plus is shown here for comparison.

**aName:** Piles EXα HIGH

**bName:** Alinamin EX Plus

**dosageH:** How to take (the same for both)

**dosage:** Age 15 and over: take 2–3 tablets once a day, right after a meal. Please swallow them without chewing. Children under 15 must not take this medicine. Both products are taken in exactly the same way.

**tableH:** Ingredients compared (per 3 tablets)

**Comparison table:**

| Item | Piles EXα HIGH | Alinamin EX Plus |
|---|---|---|
| Vitamin B1 derivative | Bisbentiamine 114.28mg | Fursultiamine 100mg (109.16mg as fursultiamine hydrochloride) |
| Vitamin B2 (riboflavin) | 10mg | Not included |
| Vitamin B6 | Pyridoxine hydrochloride 100mg | Pyridoxine hydrochloride 100mg |
| Vitamin B12 | Cyanocobalamin 1,500μg | Cyanocobalamin 1,500μg |
| Nicotinamide | 60mg | Not included |
| Vitamin E | Natural type: d-α-tocopherol succinate 100mg | Synthetic type: dl-α-tocopherol calcium succinate (100mg as the ester) |
| Calcium pantothenate | 30mg | 30mg |
| γ-Oryzanol | 10mg | 10mg |

**note:** Good to know: the vitamin B6 in Alinamin EX Plus is also regular pyridoxine hydrochloride, not the activated form. Both products contain the same type and the same amount of vitamin B6.

**indH:** What they are for

**ind:**

- Almost the same for both: eyestrain; muscle and joint pain such as stiff shoulders and back pain; neuralgia; numbness in the hands and feet; and vitamin supplementation during physical fatigue and similar times.
- One small difference in supplementation: Piles EXα HIGH supplies vitamins B1, B2, B6 and B12, while Alinamin EX Plus supplies vitamins B1, B6 and B12.

**cautH:** Please note

**caut:**

- If you are receiving medical treatment, or have ever had an allergic reaction to a medicine, please ask before taking this medicine.
- If a rash or itching, nausea or vomiting, or stomach discomfort appears, stop taking it and ask for advice.
- Loose stools, diarrhoea or constipation may occur.
- If there is no improvement after about one month, stop taking it and ask for advice.
- Piles EXα HIGH only: vitamin B2 may turn your urine yellow. This is nothing to worry about.

**verdictH:** In short

**verdict:** Piles EXα HIGH also contains vitamin B2 and nicotinamide, so its range of B vitamins is broader, and its vitamin E is the natural type. Alinamin EX Plus contains the vitamin B1 derivative fursultiamine, and is a long-established brand. Please note that the vitamin B1 amounts (114.28mg and 100mg) are different types of derivatives, so the numbers alone cannot be used to judge which is stronger.

#### Simplified Chinese (简体中文) (`sc`)

**kicker:** 对比 · 维生素B制剂

**title:** Piles EXα HIGH 与 Alinamin EX Plus

**sub:** 两者均为第3类医药品的维生素B制剂，用于眼疲劳、肩酸、腰痛等症状。

**ref:** 本店在售：Piles EXα HIGH。Alinamin EX Plus 仅供对比参考。

**aName:** Piles EXα HIGH

**bName:** Alinamin EX Plus

**dosageH:** 用法用量（两者相同）

**dosage:** 15岁以上：每次2–3片，每日1次，饭后立即服用。请勿嚼碎。15岁以下请勿服用。两款产品的用法用量完全相同。

**tableH:** 成分对比（每3片）

**Comparison table:**

| Item | Piles EXα HIGH | Alinamin EX Plus |
|---|---|---|
| 维生素B1衍生物 | 双苯酰硫胺 114.28mg | 呋喃硫胺 100mg（以呋喃硫胺盐酸盐计109.16mg） |
| 维生素B2（核黄素） | 10mg | 不含 |
| 维生素B6 | 盐酸吡哆醇 100mg | 盐酸吡哆醇 100mg |
| 维生素B12 | 氰钴胺 1,500μg | 氰钴胺 1,500μg |
| 烟酰胺 | 60mg | 不含 |
| 维生素E | 天然型：琥珀酸d-α-生育酚 100mg | 合成型：琥珀酸dl-α-生育酚钙盐（以酯计100mg） |
| 泛酸钙 | 30mg | 30mg |
| γ-谷维素 | 10mg | 10mg |

**note:** 小知识：Alinamin EX Plus 的维生素B6同样是普通的盐酸吡哆醇，并非活性型。两款产品的维生素B6种类与含量相同。

**indH:** 适应症

**ind:**

- 两者基本相同：眼疲劳；肩酸、腰痛等肌肉痛・关节痛；神经痛；手脚麻木；身体疲劳等情况下的维生素补充。
- 补充范围略有不同：Piles EXα HIGH 补充维生素B1、B2、B6、B12；Alinamin EX Plus 补充维生素B1、B6、B12。

**cautH:** 注意事项

**caut:**

- 正在接受治疗的人，或曾对药物过敏的人，服用前请先咨询。
- 如出现皮疹、瘙痒、恶心呕吐或胃部不适，请停止服用并咨询。
- 可能会出现软便、腹泻或便秘。
- 服用约1个月仍无改善时，请停止服用并咨询。
- 仅 Piles EXα HIGH：维生素B2可能使尿液变黄，无需担心。

**verdictH:** 总结

**verdict:** Piles EXα HIGH 还含有维生素B2和烟酰胺，B族维生素的配合更全面，维生素E也是天然型。Alinamin EX Plus 含有维生素B1衍生物呋喃硫胺，是历史悠久的知名品牌。请注意：两者的维生素B1含量（114.28mg 与 100mg）属于不同种类的衍生物，不能只凭数字判断优劣。

#### Traditional Chinese (繁體中文) (`tc`)

**kicker:** 對比 · 維生素B製劑

**title:** Piles EXα HIGH 與 Alinamin EX Plus

**sub:** 兩者均為第3類醫藥品的維生素B製劑，用於眼疲勞、肩酸、腰痛等症狀。

**ref:** 本店在售：Piles EXα HIGH。Alinamin EX Plus 僅供對比參考。

**aName:** Piles EXα HIGH

**bName:** Alinamin EX Plus

**dosageH:** 用法用量（兩者相同）

**dosage:** 15歲以上：每次2–3片，每日1次，飯後立即服用。請勿嚼碎。15歲以下請勿服用。兩款產品的用法用量完全相同。

**tableH:** 成分對比（每3片）

**Comparison table:**

| Item | Piles EXα HIGH | Alinamin EX Plus |
|---|---|---|
| 維生素B1衍生物 | 雙苯醯硫胺 114.28mg | 呋喃硫胺 100mg（以呋喃硫胺鹽酸鹽計109.16mg） |
| 維生素B2（核黃素） | 10mg | 不含 |
| 維生素B6 | 鹽酸吡哆醇 100mg | 鹽酸吡哆醇 100mg |
| 維生素B12 | 氰鈷胺 1,500μg | 氰鈷胺 1,500μg |
| 菸鹼醯胺 | 60mg | 不含 |
| 維生素E | 天然型：琥珀酸d-α-生育酚 100mg | 合成型：琥珀酸dl-α-生育酚鈣鹽（以酯計100mg） |
| 泛酸鈣 | 30mg | 30mg |
| γ-穀維素 | 10mg | 10mg |

**note:** 小知識：Alinamin EX Plus 的維生素B6同樣是普通的鹽酸吡哆醇，並非活性型。兩款產品的維生素B6種類與含量相同。

**indH:** 適應症

**ind:**

- 兩者基本相同：眼疲勞；肩酸、腰痛等肌肉痛・關節痛；神經痛；手腳麻木；身體疲勞等情況下補充維生素。
- 補充範圍略有不同：Piles EXα HIGH 補充維生素B1、B2、B6、B12；Alinamin EX Plus 補充維生素B1、B6、B12。

**cautH:** 注意事項

**caut:**

- 正在接受治療的人，或曾對藥物過敏的人，服用前請先諮詢。
- 如出現皮疹、搔癢、噁心嘔吐或胃部不適，請停止服用並諮詢。
- 可能會出現軟便、腹瀉或便秘。
- 服用約1個月仍無改善時，請停止服用並諮詢。
- 僅 Piles EXα HIGH：維生素B2可能使尿液變黃，無需擔心。

**verdictH:** 總結

**verdict:** Piles EXα HIGH 還含有維生素B2和菸鹼醯胺，B群維生素的配合更全面，維生素E也是天然型。Alinamin EX Plus 含有維生素B1衍生物呋喃硫胺，是歷史悠久的知名品牌。請注意：兩者的維生素B1含量（114.28mg 與 100mg）屬於不同種類的衍生物，不能只憑數字判斷優劣。

#### Japanese (日本語) (`ja`)

**kicker:** 比較 ・ ビタミンB製剤

**title:** パイルズEXα HIGH vs アリナミンEXプラス

**sub:** どちらも第3類医薬品で、眼精疲労、肩こり・腰痛などに用いるビタミンB製剤です。

**ref:** 当店で販売しているのはパイルズEXα HIGHです。アリナミンEXプラスは比較のために掲載しています。

**aName:** パイルズEXα HIGH

**bName:** アリナミンEXプラス

**dosageH:** 用法・用量（共通）

**dosage:** 15歳以上：1回2〜3錠を1日1回、食直後に服用します。かまずに飲んでください。15歳未満は服用できません。両製品とも同じ用法・用量です。

**tableH:** 成分の比較（3錠中）

**Comparison table:**

| Item | パイルズEXα HIGH | アリナミンEXプラス |
|---|---|---|
| ビタミンB1誘導体 | ビスベンチアミン 114.28mg | フルスルチアミン 100mg（フルスルチアミン塩酸塩として109.16mg） |
| ビタミンB2（リボフラビン） | 10mg | 配合なし |
| ビタミンB6 | 塩酸ピリドキシン 100mg | 塩酸ピリドキシン 100mg |
| ビタミンB12 | シアノコバラミン 1,500μg | シアノコバラミン 1,500μg |
| ニコチン酸アミド | 60mg | 配合なし |
| ビタミンE | 天然型：コハク酸 d-α-トコフェロール 100mg | 合成型：コハク酸 dl-α-トコフェロールカルシウム塩（エステルとして100mg） |
| パントテン酸カルシウム | 30mg | 30mg |
| ガンマ-オリザノール | 10mg | 10mg |

**note:** 知っておきたいこと：アリナミンEXプラスのビタミンB6も、活性型ではなく塩酸ピリドキシンです。パイルズEXα HIGHと種類・量ともに同じです。

**indH:** 効能・効果

**ind:**

- ほぼ共通です：眼精疲労、肩こり・腰痛などの筋肉痛・関節痛、神経痛、手足のしびれ、肉体疲労時などにおけるビタミン補給。
- 違いはビタミン補給の対象です。パイルズEXα HIGHはビタミンB1・B2・B6・B12の補給、アリナミンEXプラスはビタミンB1・B6・B12の補給とされています。

**cautH:** 注意点

**caut:**

- 治療を受けている方、薬でアレルギーを起こしたことがある方は、服用前に相談してください。
- 発疹・かゆみ、吐き気・嘔吐、胃の不快感が出たら、服用を中止して相談してください。
- 軟便・下痢・便秘が現れることがあります。
- 約1か月服用しても改善しない場合は、服用を中止して相談してください。
- パイルズEXα HIGHのみ：ビタミンB2の影響で尿が黄色くなることがありますが、心配はいりません。

**verdictH:** まとめ

**verdict:** パイルズEXα HIGHは、ビタミンB2とニコチン酸アミドを含むためビタミンB群の配合がより幅広く、ビタミンEも天然型です。アリナミンEXプラスは、ビタミンB1誘導体のフルスルチアミンを配合し、ブランドとしての実績が強みです。なお、ビタミンB1の量（114.28mgと100mg）は誘導体の種類が異なるため、数字だけをそのまま比べて優劣は判断できません。


### 6.2 Bufferin Premium DX Quick+ vs EVE A Tablets EX — `cmp-bufferin`

- **Linked catalog product:** `bufferin-dx`
- **Table first:** yes
- **Button text:** en: Compare with EVE A EX / sc: 与 EVE A片 EX 对比 / tc: 與 EVE A錠 EX 對比 / ja: イブA錠EXと比較する

#### English (`en`)

**kicker:** Comparison · Pain reliever

**title:** Bufferin Premium DX Quick+ vs EVE A Tablets EX

**sub:** Both are Designated Class 2 OTC pain relievers.

**ref:** Sold at our store: Bufferin Premium DX Quick+. EVE A Tablets EX is shown here for comparison.

**aName:** Bufferin Premium DX Quick+

**bName:** EVE A Tablets EX

**tableH:** Ingredients compared (per dose — 2 tablets)

**Comparison table:**

| Item | Bufferin Premium DX Quick+ | EVE A Tablets EX |
|---|---|---|
| Ibuprofen | 160mg | 200mg |
| Acetaminophen | 160mg (a second pain-relieving ingredient) | Not included |
| Anhydrous caffeine | 50mg | 80mg |
| Other key ingredient | Dried aluminium hydroxide gel 70mg (an antacid — helps protect the stomach) | Allylisopropylacetylurea (apronal) 60mg (a sedative ingredient) |

**dosageH:** How to take

**dosageList:**

- Bufferin Premium DX Quick+: up to 2 doses a day. A 3rd dose is allowed only if the pain returns. Leave at least 4 hours between doses.
- EVE A Tablets EX: up to 2 doses a day (a 3rd dose is not allowed). Leave at least 6 hours between doses.
- Both are for age 15 and over only. Please avoid taking them on an empty stomach.

**indH:** What they are for

**ind:**

- Almost the same for both: headache, menstrual (period) pain, toothache, sore throat, joint and muscle pain, neuralgia, back pain, and reducing fever.
- The order on the package differs: EVE A Tablets EX lists menstrual pain first and is positioned for period pain, while Bufferin Premium DX Quick+ lists headache first.

**diffH:** Key differences

**diff:**

- Driving: EVE A Tablets EX contains a sedative ingredient, so it may make you sleepy. Do not drive or operate machinery after taking it. Bufferin Premium DX Quick+ contains no sedative ingredient, and there is no driving restriction.
- Stomach care: only Bufferin Premium DX Quick+ contains an antacid ingredient that helps protect the stomach.

**cautH:** Rules that apply to both

**caut:**

- Do not take together with other pain relievers, cold medicines or sedatives.
- Do not drink alcohol before or after taking it.
- Do not take if your due date is within 12 weeks.
- Do not take if a pain reliever or cold medicine has ever triggered asthma in you.
- Do not take if you are under 15.

**verdictH:** In short

**verdict:** Bufferin Premium DX Quick+ combines two pain-relieving ingredients and also contains an ingredient that protects the stomach. It has no sedative, so you can still drive after taking it, and its dosing is more flexible. EVE A Tablets EX contains more ibuprofen and a sedative ingredient, which suits menstrual pain when you can rest — but it may make you sleepy, so you must not drive after taking it, and it is limited to 2 doses a day, at least 6 hours apart.

#### Simplified Chinese (简体中文) (`sc`)

**kicker:** 对比 · 解热镇痛药

**title:** Bufferin Premium DX Quick+ 与 EVE A片 EX

**sub:** 两者均为指定第2类医药品的解热镇痛药。

**ref:** 本店在售：Bufferin Premium DX Quick+。EVE A片 EX 仅供对比参考。

**aName:** Bufferin Premium DX Quick+

**bName:** EVE A片 EX

**tableH:** 成分对比（每次用量・2片）

**Comparison table:**

| Item | Bufferin Premium DX Quick+ | EVE A片 EX |
|---|---|---|
| 布洛芬 | 160mg | 200mg |
| 对乙酰氨基酚 | 160mg（第二种镇痛成分） | 不含 |
| 无水咖啡因 | 50mg | 80mg |
| 其他特征成分 | 干燥氢氧化铝凝胶 70mg（制酸成分，帮助保护胃） | 烯丙基异丙基乙酰脲（阿普罗那）60mg（镇静成分） |

**dosageH:** 用法用量

**dosageList:**

- Bufferin Premium DX Quick+：每日最多2次。仅当症状再次出现时可服用第3次。服用间隔至少4小时。
- EVE A片 EX：每日最多2次（不可服用第3次）。服用间隔至少6小时。
- 两者均仅限15岁以上服用，并请避免空腹服用。

**indH:** 适应症

**ind:**

- 两者基本相同：头痛、痛经、牙痛、喉咙痛、关节痛・肌肉痛、神经痛、腰痛，以及发热时退热。
- 包装标示的顺序不同：EVE A片 EX 将痛经列在最前，主打痛经；Bufferin Premium DX Quick+ 将头痛列在最前。

**diffH:** 主要区别

**diff:**

- 驾驶：EVE A片 EX 含有镇静成分，服用后可能犯困，不可驾驶汽车或操作机械。Bufferin Premium DX Quick+ 不含镇静成分，没有驾驶方面的限制。
- 胃部呵护：只有 Bufferin Premium DX Quick+ 含有帮助保护胃的制酸成分。

**cautH:** 两者共同的禁止事项

**caut:**

- 请勿与其他解热镇痛药、感冒药、镇静药同时服用。
- 服用前后请勿饮酒。
- 距离预产期12周以内的人不可服用。
- 曾因解热镇痛药或感冒药引发哮喘的人不可服用。
- 15岁以下不可服用。

**verdictH:** 总结

**verdict:** Bufferin Premium DX Quick+ 配合了两种镇痛成分，还含有保护胃的成分；不含镇静成分，服用后可以驾驶，用法也较灵活（间隔4小时以上、条件允许时可服第3次）。EVE A片 EX 的布洛芬含量较高，并含镇静成分，适合可以休息时应对痛经——但服用后可能犯困，不可驾驶，且每日最多2次、间隔至少6小时。

#### Traditional Chinese (繁體中文) (`tc`)

**kicker:** 對比 · 解熱鎮痛藥

**title:** Bufferin Premium DX Quick+ 與 EVE A錠 EX

**sub:** 兩者均為指定第2類醫藥品的解熱鎮痛藥。

**ref:** 本店在售：Bufferin Premium DX Quick+。EVE A錠 EX 僅供對比參考。

**aName:** Bufferin Premium DX Quick+

**bName:** EVE A錠 EX

**tableH:** 成分對比（每次用量・2片）

**Comparison table:**

| Item | Bufferin Premium DX Quick+ | EVE A錠 EX |
|---|---|---|
| 布洛芬 | 160mg | 200mg |
| 對乙酰氨基酚 | 160mg（第二種鎮痛成分） | 不含 |
| 無水咖啡因 | 50mg | 80mg |
| 其他特徵成分 | 乾燥氫氧化鋁凝膠 70mg（制酸成分，幫助保護胃） | 烯丙基異丙基乙醯脲（阿普羅那）60mg（鎮靜成分） |

**dosageH:** 用法用量

**dosageList:**

- Bufferin Premium DX Quick+：每日最多2次。僅當症狀再次出現時可服用第3次。服用間隔至少4小時。
- EVE A錠 EX：每日最多2次（不可服用第3次）。服用間隔至少6小時。
- 兩者均僅限15歲以上服用，並請避免空腹服用。

**indH:** 適應症

**ind:**

- 兩者基本相同：頭痛、經痛、牙痛、喉嚨痛、關節痛・肌肉痛、神經痛、腰痛，以及發熱時退熱。
- 包裝標示的順序不同：EVE A錠 EX 將經痛列在最前，主打經痛；Bufferin Premium DX Quick+ 將頭痛列在最前。

**diffH:** 主要區別

**diff:**

- 駕駛：EVE A錠 EX 含有鎮靜成分，服用後可能犯睏，不可駕駛汽車或操作機械。Bufferin Premium DX Quick+ 不含鎮靜成分，沒有駕駛方面的限制。
- 胃部呵護：只有 Bufferin Premium DX Quick+ 含有幫助保護胃的制酸成分。

**cautH:** 兩者共同的禁止事項

**caut:**

- 請勿與其他解熱鎮痛藥、感冒藥、鎮靜藥同時服用。
- 服用前後請勿飲酒。
- 距離預產期12週以內的人不可服用。
- 曾因解熱鎮痛藥或感冒藥引發氣喘的人不可服用。
- 15歲以下不可服用。

**verdictH:** 總結

**verdict:** Bufferin Premium DX Quick+ 配合了兩種鎮痛成分，還含有保護胃的成分；不含鎮靜成分，服用後可以駕駛，用法也較靈活（間隔4小時以上、條件允許時可服第3次）。EVE A錠 EX 的布洛芬含量較高，並含鎮靜成分，適合可以休息時應對經痛——但服用後可能犯睏，不可駕駛，且每日最多2次、間隔至少6小時。

#### Japanese (日本語) (`ja`)

**kicker:** 比較 ・ 解熱鎮痛薬

**title:** バファリンプレミアムDX クイック＋ vs イブA錠EX

**sub:** どちらも指定第2類医薬品の解熱鎮痛薬です。

**ref:** 当店で販売しているのはバファリンプレミアムDX クイック＋です。イブA錠EXは比較のために掲載しています。

**aName:** バファリンプレミアムDX クイック＋

**bName:** イブA錠EX

**tableH:** 成分の比較（1回量・2錠中）

**Comparison table:**

| Item | バファリンプレミアムDX クイック＋ | イブA錠EX |
|---|---|---|
| イブプロフェン | 160mg | 200mg |
| アセトアミノフェン | 160mg（2つ目の鎮痛成分） | 配合なし |
| 無水カフェイン | 50mg | 80mg |
| その他の特徴的な成分 | 乾燥水酸化アルミニウムゲル 70mg（制酸成分。胃を守る働き） | アリルイソプロピルアセチル尿素（アプロナール）60mg（鎮静成分） |

**dosageH:** 用法・用量

**dosageList:**

- バファリンプレミアムDX クイック＋：1日2回まで。ただし、症状が再発した場合に限り3回目の服用ができます。服用間隔は4時間以上あけてください。
- イブA錠EX：1日2回まで（3回目は服用できません）。服用間隔は6時間以上あけてください。
- どちらも15歳以上のみ服用でき、空腹時の服用は避けてください。

**indH:** 効能・効果

**ind:**

- ほぼ共通です：頭痛、月経痛（生理痛）、歯痛、咽喉痛、関節痛・筋肉痛、神経痛、腰痛、発熱時の解熱など。
- 表示の並びに違いがあります。イブA錠EXは月経痛（生理痛）を最初に掲げ、生理痛向けに位置づけられています。バファリンプレミアムDX クイック＋は頭痛を最初に掲げています。

**diffH:** 違いのポイント

**diff:**

- 運転について：イブA錠EXには鎮静成分が入っているため、服用後は眠気が出ることがあり、自動車の運転や機械の操作はできません。バファリンプレミアムDX クイック＋には鎮静成分が入っておらず、運転に関する制限はありません。
- 胃への配慮：胃を守る制酸成分が入っているのはバファリンプレミアムDX クイック＋のみです。

**cautH:** 共通の禁止事項

**caut:**

- 他の解熱鎮痛薬、かぜ薬、鎮静薬と一緒に服用しないでください。
- 服用前後に飲酒しないでください。
- 出産予定日まで12週以内の方は服用できません。
- 解熱鎮痛薬やかぜ薬でぜんそくを起こしたことがある方は服用できません。
- 15歳未満は服用できません。

**verdictH:** まとめ

**verdict:** バファリンプレミアムDX クイック＋は、鎮痛成分を2種類配合し胃を守る成分も入っているため、眠くなりにくく服用後も運転ができ、服用間隔も比較的柔軟です。イブA錠EXは、イブプロフェンの量が多く鎮静成分も入っているため生理痛に向いていますが、眠気が出ることがあるため服用後は運転ができず、服用間隔は6時間以上あけて1日2回までです。


### 6.3 Feitas Z Premium vs Loxonin EX Tape — `cmp-feitas-loxonin`

- **Linked catalog product:** none recorded
- **Table first:** no

#### English (`en`)

**kicker:** Comparison · Pain-relief patch

**title:** Feitas Z Premium vs Loxonin EX Tape

**sub:** Both are Class 2 OTC medicated patches that relieve pain and inflammation. For age 15 and over only.

**ref:** Both products are shown here for comparison.

**aName:** Feitas Z Premium

**bName:** Loxonin EX Tape

**dosageH:** How to use

**dosage:** Both patches are applied once a day: stick one patch on the painful area and replace it the next day. With Feitas Z Premium, never wear one patch for more than 24 hours. Both are for age 15 and over only.

**tableH:** Ingredients and sizes compared

**Comparison table:**

| Item | Feitas Z Premium | Loxonin EX Tape |
|---|---|---|
| Main pain-relieving ingredient | Diclofenac sodium 2.0% | Loxoprofen sodium hydrate 8.1% — the highest concentration in the Loxonin series |
| Other ingredients | l-Menthol 3.5%, vitamin E (tocopherol acetate) 2.3%, glycyrrhetic acid 0.19% | l-Menthol 3.5%, plus vitamin E (tocopherol acetate) 2.3% |
| Patch sizes | 7 × 10 cm, and a large size 10 × 14 cm | 7 × 10 cm, and Tape L 10 × 14 cm |
| How many patches | Up to 2 standard patches at a time (1 patch if you use the large size) | Up to 4 standard patches a day over the whole body (2 patches for the L size) |

**note:** Feitas Z Premium has a faint scent, and the patch stretches in all directions so it follows the movement of your skin. Please note: the previous product, Feitas Zα Zixus (the black box), has been discontinued and replaced by Feitas Z Premium. How to use it, and who must not use it, are unchanged.

**indH:** What they are for

**ind:**

- Exactly the same for both: back pain; shoulder pain from stiff shoulders; joint pain; muscle pain; tenosynovitis (pain in the hand or wrist); elbow pain (tennis elbow); bruises; and sprains.
- There is no difference between the two products in what they are for. The differences are in the ingredients, how many patches you can use, and the cautions below.

**diffH:** Key differences

**diff:**

- Pregnancy: if you are pregnant, or may be pregnant, you must NOT use Feitas Z Premium. With Loxonin EX Tape, pregnancy is not an outright ban, but you must ask before using it.
- Asthma: if you have ever had asthma, you must not use Feitas Z Premium. Loxonin EX Tape must not be used if a pain reliever, cold medicine or topical pain reliever has triggered your asthma; with other types of asthma, please ask before using it.
- Sunlight: Feitas Z Premium may, rarely, cause photosensitivity — a serious skin reaction to sunlight — so please be careful with sunlight on the patched skin. This reaction is not named on the Loxonin EX Tape label.
- Number of patches: Feitas Z Premium is limited to 2 patches at a time. Loxonin EX Tape allows up to 4 patches a day, so it can cover a wider area or several painful areas.

**cautH:** Rules that apply to both

**caut:**

- Never apply a patch to the eyes or mucous membranes, to skin with eczema or a rash, to wounds, or to athlete's foot or other infected skin.
- Do not use another medicated patch, gel or cream on the same area at the same time.
- If your skin is sensitive, first apply a small test piece and check your skin before using a full patch.
- Do not heat the area where the patch is applied.
- If there is no improvement after 5–6 days, stop using it and ask for advice.
- Do not keep using either patch continuously for more than 2 weeks without asking first.
- Feitas Z Premium only: more conditions require asking first — for example a stomach ulcer; blood, liver or kidney disease; high blood pressure; heart disease; or if you take oral pain relievers or certain other medicines. Please ask before buying.

**verdictH:** In short

**verdict:** Both patches do the same jobs and are used in the same once-a-day way. Feitas Z Premium uses diclofenac; its rules on pregnancy and asthma are stricter, and you should watch sunlight on the patched skin. Loxonin EX Tape uses loxoprofen at the highest strength in the Loxonin series and allows more patches per day; pregnancy is ask-first rather than forbidden.

#### Simplified Chinese (简体中文) (`sc`)

**kicker:** 对比 · 镇痛消炎贴剂

**title:** Feitas Z Premium 与 Loxonin EX Tape

**sub:** 两者均为第2类医药品的镇痛消炎贴剂，用于缓解疼痛和炎症。仅限15岁以上使用。

**ref:** 两款产品均仅供对比参考。

**aName:** Feitas Z Premium

**bName:** Loxonin EX Tape

**dosageH:** 使用方法

**dosage:** 两款贴剂均为每日贴1次：将贴剂贴在疼痛部位，次日更换。使用 Feitas Z Premium 时，一片贴剂不可连续贴超过24小时。两者均仅限15岁以上使用。

**tableH:** 成分与尺寸对比

**Comparison table:**

| Item | Feitas Z Premium | Loxonin EX Tape |
|---|---|---|
| 主要镇痛成分 | 双氯芬酸钠 2.0% | 洛索洛芬钠水合物 8.1%——洛索洛芬系列中的最高浓度 |
| 其他成分 | l-薄荷醇 3.5%、维生素E（醋酸生育酚）2.3%、甘草次酸 0.19% | l-薄荷醇 3.5%，另含维生素E（醋酸生育酚）2.3% |
| 贴剂尺寸 | 7 × 10cm，以及大尺寸 10 × 14cm | 7 × 10cm，以及 Tape L 10 × 14cm |
| 可贴数量 | 一次最多2片普通尺寸（使用大尺寸时为1片） | 全身每日最多4片普通尺寸（L尺寸为2片） |

**note:** Feitas Z Premium 为微香型，贴剂可向各个方向拉伸，能随皮肤活动贴合。请注意：旧产品 Feitas Zα Zixus（黑色包装）已停止生产，现已由 Feitas Z Premium 取代。使用方法以及不可使用的人群均未改变。

**indH:** 适应症

**ind:**

- 两者完全相同：腰痛、肩周酸痛引起的肩部疼痛、关节痛、肌肉痛、腱鞘炎（手・手腕疼痛）、肘部疼痛（网球肘）、跌打损伤、扭伤。
- 两款产品的适应症没有区别——区别在于成分、可贴数量以及下述注意事项。

**diffH:** 主要区别

**diff:**

- 怀孕：怀孕或可能怀孕的人绝对不可使用 Feitas Z Premium。Loxonin EX Tape 并非完全禁用，但使用前必须先咨询。
- 哮喘：只要曾经患有哮喘，就不可使用 Feitas Z Premium。Loxonin EX Tape 仅禁止曾被止痛药、感冒药或外用镇痛药诱发哮喘的人使用；其他类型的哮喘，请先咨询后再使用。
- 日光：Feitas Z Premium 的说明书将光敏感（对日光的严重皮肤反应）列为罕见但可能出现的副作用，请注意贴敷部位避免日晒。Loxonin EX Tape 的说明书未列出这一反应。
- 可贴数量：Feitas Z Premium 一次最多2片。Loxonin EX Tape 每日最多4片，可以覆盖较宽或多处疼痛部位。

**cautH:** 两者共同的使用规则

**caut:**

- 请勿贴于眼睛或黏膜、湿疹或皮疹处、伤口处，以及脚气等感染部位。
- 请勿在同一部位同时使用其他药用贴剂、凝胶或乳膏。
- 皮肤敏感的人，请先小面积试贴，确认皮肤没有问题后再正式使用。
- 请勿加热贴敷的部位。
- 使用5–6天仍无改善时，请停止使用并咨询。
- 未经咨询，请勿连续使用超过2周。
- 仅 Feitas Z Premium：需要先咨询的情况更多——例如胃溃疡、血液・肝脏・肾脏疾病、高血压、心脏病，或正在服用口服止痛药及某些其他药物的人。购买前请先咨询。

**verdictH:** 总结

**verdict:** 两款贴剂的用途相同，使用方式也同为每日1次。Feitas Z Premium 的有效成分是双氯芬酸，对怀孕和哮喘的规定更严格，并需注意贴敷部位的日晒。Loxonin EX Tape 的洛索洛芬是该系列的最高浓度，每日可贴的数量更多；怀孕属于先咨询，而非完全禁用。

#### Traditional Chinese (繁體中文) (`tc`)

**kicker:** 對比 · 鎮痛消炎貼劑

**title:** Feitas Z Premium 與 Loxonin EX Tape

**sub:** 兩者均為第2類醫藥品的鎮痛消炎貼劑，用於緩解疼痛和發炎。僅限15歲以上使用。

**ref:** 兩款產品均僅供對比參考。

**aName:** Feitas Z Premium

**bName:** Loxonin EX Tape

**dosageH:** 使用方法

**dosage:** 兩款貼劑均為每日貼1次：將貼劑貼在疼痛部位，次日更換。使用 Feitas Z Premium 時，一片貼劑不可連續貼超過24小時。兩者均僅限15歲以上使用。

**tableH:** 成分與尺寸對比

**Comparison table:**

| Item | Feitas Z Premium | Loxonin EX Tape |
|---|---|---|
| 主要鎮痛成分 | 雙氯芬酸鈉 2.0% | 洛索洛芬鈉水合物 8.1%——洛索洛芬系列中的最高濃度 |
| 其他成分 | l-薄荷醇 3.5%、維生素E（醋酸生育酚）2.3%、甘草次酸 0.19% | l-薄荷醇 3.5%，另含維生素E（醋酸生育酚）2.3% |
| 貼劑尺寸 | 7 × 10cm，以及大尺寸 10 × 14cm | 7 × 10cm，以及 Tape L 10 × 14cm |
| 可貼數量 | 一次最多2片普通尺寸（使用大尺寸時為1片） | 全身每日最多4片普通尺寸（L尺寸為2片） |

**note:** Feitas Z Premium 為微香型，貼劑可向各個方向拉伸，能隨皮膚活動貼合。請注意：舊產品 Feitas Zα Zixus（黑色包裝）已停止生產，現已由 Feitas Z Premium 取代。使用方法以及不可使用的人群均未改變。

**indH:** 適應症

**ind:**

- 兩者完全相同：腰痛、肩頸僵硬引起的肩部疼痛、關節痛、肌肉痛、腱鞘炎（手・手腕疼痛）、肘部疼痛（網球肘）、挫傷、扭傷。
- 兩款產品的適應症沒有區別——區別在於成分、可貼數量以及下述注意事項。

**diffH:** 主要區別

**diff:**

- 懷孕：懷孕或可能懷孕的人絕對不可使用 Feitas Z Premium。Loxonin EX Tape 並非完全禁用，但使用前必須先諮詢。
- 氣喘：只要曾經患有氣喘，就不可使用 Feitas Z Premium。Loxonin EX Tape 僅禁止曾被止痛藥、感冒藥或外用鎮痛藥誘發氣喘的人使用；其他類型的氣喘，請先諮詢後再使用。
- 日光：Feitas Z Premium 的說明書將光敏感（對日光的嚴重皮膚反應）列為罕見但可能出現的副作用，請注意貼敷部位避免日曬。Loxonin EX Tape 的說明書未列出這一反應。
- 可貼數量：Feitas Z Premium 一次最多2片。Loxonin EX Tape 每日最多4片，可以覆蓋較寬或多處疼痛部位。

**cautH:** 兩者共同的使用規則

**caut:**

- 請勿貼於眼睛或黏膜、濕疹或皮疹處、傷口處，以及香港腳等感染部位。
- 請勿在同一部位同時使用其他藥用貼劑、凝膠或乳膏。
- 皮膚敏感的人，請先小面積試貼，確認皮膚沒有問題後再正式使用。
- 請勿加熱貼敷的部位。
- 使用5–6天仍無改善時，請停止使用並諮詢。
- 未經諮詢，請勿連續使用超過2週。
- 僅 Feitas Z Premium：需要先諮詢的情況更多——例如胃潰瘍、血液・肝臟・腎臟疾病、高血壓、心臟病，或正在服用口服止痛藥及某些其他藥物的人。購買前請先諮詢。

**verdictH:** 總結

**verdict:** 兩款貼劑的用途相同，使用方式也同為每日1次。Feitas Z Premium 的有效成分是雙氯芬酸，對懷孕和氣喘的規定更嚴格，並需注意貼敷部位的日曬。Loxonin EX Tape 的洛索洛芬是該系列的最高濃度，每日可貼的數量更多；懷孕屬於先諮詢，而非完全禁用。

#### Japanese (日本語) (`ja`)

**kicker:** 比較 ・ 鎮痛消炎テープ剤

**title:** フェイタスZプレミアム vs ロキソニンEXテープ

**sub:** どちらも第2類医薬品の鎮痛消炎テープ剤です。15歳以上のみ使用できます。

**ref:** 両製品とも比較のために掲載しています。

**aName:** フェイタスZプレミアム

**bName:** ロキソニンEXテープ

**dosageH:** 使い方

**dosage:** どちらも1日1回、痛む部分に貼り、翌日貼り替えます。フェイタスZプレミアムは、1枚を24時間以上貼り続けないでください。どちらも15歳以上のみ使用できます。

**tableH:** 成分とサイズの比較

**Comparison table:**

| Item | フェイタスZプレミアム | ロキソニンEXテープ |
|---|---|---|
| 主な鎮痛成分 | ジクロフェナクナトリウム 2.0% | ロキソプロフェンナトリウム水和物 8.1%（ロキソニンシリーズで最も高い濃度） |
| その他の成分 | l-メントール 3.5%、ビタミンE（酢酸トコフェロール）2.3%、グリチルレチン酸 0.19% | l-メントール 3.5%と、ビタミンE（酢酸トコフェロール）2.3% |
| サイズ | 7 × 10cm と、大判 10 × 14cm | 7 × 10cm と、テープL 10 × 14cm |
| 貼れる枚数 | 1回に通常サイズ2枚まで（大判は1枚） | 全身で1日通常サイズ4枚まで（Lサイズは2枚） |

**note:** フェイタスZプレミアムは微香性で、全方向に伸びるため皮膚の動きに沿って貼れます。なお、従来品のフェイタスZαジクサス（黒い箱）は製造を終了し、フェイタスZプレミアムに切り替わりました。使い方と、使用できない方の条件は変わりません。

**indH:** 効能・効果

**ind:**

- 両製品ともまったく同じです：腰痛、肩こりに伴う肩の痛み、関節痛、筋肉痛、腱鞘炎（手・手首の痛み）、肘の痛み（テニス肘）、打撲、捻挫。
- 効能・効果に違いはありません。違いは成分、貼れる枚数、そして下記の注意点です。

**diffH:** 違いのポイント

**diff:**

- 妊娠：妊娠中、または妊娠している可能性のある方は、フェイタスZプレミアムは使用できません。ロキソニンEXテープは禁止ではありませんが、使用前に必ず相談してください。
- ぜんそく：ぜんそくを起こしたことがある方は、フェイタスZプレミアムは使用できません。ロキソニンEXテープで使用できないのは、鎮痛薬・かぜ薬・外用鎮痛剤でぜんそくを起こしたことがある場合のみで、それ以外のぜんそくは使用前に相談してください。
- 日光：フェイタスZプレミアムの表示には、まれに起こる重い皮膚反応として光線過敏症が挙げられています。貼った部分の日光には注意してください。ロキソニンEXテープの表示にはこの記載はありません。
- 枚数：フェイタスZプレミアムは1回2枚までです。ロキソニンEXテープは1日4枚まで貼れるため、広い範囲や複数の部分にも使えます。

**cautH:** 共通の使用上のルール

**caut:**

- 目や粘膜、湿疹・かぶれ・傷のある部分、水虫など感染のある部分には貼らないでください。
- 同じ部分に、他の薬用テープ・ゲル・クリームを同時に使わないでください。
- 皮膚が敏感な方は、まず小さく試し貼りをして、皮膚の様子を確認してから使ってください。
- 貼った部分を温めないでください。
- 5〜6日使っても改善しない場合は、使用を中止して相談してください。
- 相談せずに2週間を超えて続けて使わないでください。
- フェイタスZプレミアムのみ：相談が必要なケースがより多くあります（胃潰瘍、血液・肝臓・腎臓の病気、高血圧、心臓病、飲み薬の鎮痛薬や特定の薬を服用中の場合など）。ご購入前に相談してください。

**verdictH:** まとめ

**verdict:** 効能も1日1回という使い方も同じです。フェイタスZプレミアムはジクロフェナク配合で、妊娠とぜんそくに関する制限がより厳しく、貼った部分の日光にも注意が必要です。ロキソニンEXテープは、ロキソニンシリーズで最も高い濃度のロキソプロフェンを配合し、1日に貼れる枚数が多く、妊娠については禁止ではなく「相談してから」となっています。


### 6.4 Hari Premium NX vs Hari Ace Premium α — `cmp-hari`

- **Linked catalog product:** `hari-premium-nx`
- **Also linked product:** `hari-ace-premium-a`
- **Table first:** yes
- **Button text:** en: Compare with Hari Ace Premium α / sc: 与 Hari Ace Premium α 对比 / tc: 與 Hari Ace Premium α 對比 / ja: ハリーエースプレミアムαと比較する
- **Alternate button text:** en: Compare with Hari Premium NX / sc: 与 Hari Premium NX 对比 / tc: 與 Hari Premium NX 對比 / ja: ハリープレミアムNXと比較する

#### English (`en`)

**kicker:** Comparison · Cold medicine

**title:** Hari Premium NX vs Hari Ace Premium α

**sub:** Both are Designated Class 2 OTC comprehensive cold medicines, 54 tablets, for age 15 and over.

**ref:** Both products are sold at our store.

**aName:** Hari Premium NX

**bName:** Hari Ace Premium α

**tableH:** Ingredients compared (per 9 tablets = one day)

**Comparison table:**

| Item | Hari Premium NX | Hari Ace Premium α |
|---|---|---|
| Fever & pain reliever | Acetaminophen 900mg | Ibuprofen 600mg |
| Tranexamic acid (for throat inflammation) | 420mg | 750mg |
| For phlegm | Bromhexine hydrochloride 12mg — thins and loosens phlegm | L-Carbocisteine 750mg — normalises sticky phlegm |
| For cough | Dihydrocodeine phosphate 24mg | Dihydrocodeine phosphate 24mg |
| Airway opener | dl-Methylephedrine hydrochloride 60mg | dl-Methylephedrine hydrochloride 60mg |
| Antihistamine (for nose symptoms) | Mequitazine 4mg — a later-generation type, positioned as less drowsy | Chlorpheniramine maleate 7.5mg — causes drowsiness |
| Licorice dry extract (for the throat) | 120mg | 90mg |
| Anhydrous caffeine | 75mg | 75mg |
| Vitamin B1 | Thiamine disulfide 24mg | Not included |
| Vitamin B2 | Riboflavin 12mg | Riboflavin 12mg |

**note:** All amounts are per 9 tablets — one day's amount (3 tablets, 3 times a day). Both also contain dihydrocodeine, methylephedrine, caffeine, licorice extract and vitamin B2.

**dosageH:** How to take (the same for both)

**dosage:** Age 15 and over: 3 tablets at a time, 3 times a day, with water or lukewarm water, within 30 minutes after a meal where possible. Under 15 must not take either medicine.

**indH:** What they are for

**ind:**

- Almost the same for both: relief of the cold symptoms on the label — sore throat, fever, cough, phlegm, runny nose, blocked nose, sneezing, chills, headache, joint pain and muscle pain.
- The formulas differ: NX is acetaminophen-based (900mg a day), α is ibuprofen-based (600mg a day).

**diffH:** Rules that differ

**diff:**

- Length of use: Hari Ace Premium α must never be taken for more than 5 days. Hari Premium NX has no fixed day cap, but its label says not to use it for a long period.
- Pregnancy: Hari Ace Premium α must not be used within 12 weeks of the due date — this explicit rule is stated for α.
- Drowsiness: α's antihistamine causes drowsiness. NX's box says “less drowsy”, but its label still prohibits driving after taking it, so the rule is the same for both.

**cautH:** Rules that apply to both

**caut:**

- Never take together with other cold medicines, fever/pain medicines, sedatives, cough & phlegm medicines, or other antihistamine-containing products.
- Do not drive or operate machinery after taking either one.
- Do not drink alcohol before or after taking it.
- If breastfeeding, do not take it, or stop breastfeeding while taking it.
- If symptoms do not improve after 5–6 doses, stop and consult a doctor, pharmacist or registered seller.

**verdictH:** In short

**verdict:** If the cold centres on throat pain and fever and an ibuprofen formula is suitable, choose Hari Ace Premium α. If an acetaminophen formula is preferred — for example, to avoid ibuprofen — and nose symptoms are strong, choose Hari Premium NX. When unsure, the pharmacist or registered seller decides.

#### Simplified Chinese (简体中文) (`sc`)

**kicker:** 对比 · 综合感冒药

**title:** Hari Premium NX 与 Hari Ace Premium α

**sub:** 两者均为指定第2类医药品的综合感冒药，54片装，15岁以上用。

**ref:** 两款产品本店均有售。

**aName:** Hari Premium NX

**bName:** Hari Ace Premium α

**tableH:** 成分对比（每9片＝每日量）

**Comparison table:**

| Item | Hari Premium NX | Hari Ace Premium α |
|---|---|---|
| 退烧止痛成分 | 对乙酰氨基酚 900mg | 布洛芬 600mg |
| 氨甲环酸（针对喉咙炎症） | 420mg | 750mg |
| 化痰成分 | 盐酸溴己新 12mg——稀释痰液、帮助排出 | L-羧甲司坦 750mg——调节黏痰状态 |
| 止咳成分 | 磷酸二氢可待因 24mg | 磷酸二氢可待因 24mg |
| 扩张气道成分 | dl-盐酸甲基麻黄碱 60mg | dl-盐酸甲基麻黄碱 60mg |
| 抗组胺药（鼻部症状） | 美喹他嗪 4mg——较新型，标榜“不易嗜睡” | 马来酸氯苯那敏 7.5mg——会引起嗜睡 |
| 甘草干燥提取物（针对喉咙） | 120mg | 90mg |
| 无水咖啡因 | 75mg | 75mg |
| 维生素B1 | 二硫化硫胺 24mg | 不含 |
| 维生素B2 | 核黄素 12mg | 核黄素 12mg |

**note:** 所有含量均为每9片（每日量：每次3片、每日3次）。两款都含有二氢可待因、甲基麻黄碱、咖啡因、甘草提取物和维生素B2。

**dosageH:** 用法用量（两者相同）

**dosage:** 15岁以上：每次3片、每日3次，用水或温水送服，尽量在饭后30分钟内服用。15岁以下两者都不可服用。

**indH:** 适应症

**ind:**

- 两者基本相同：缓解说明书所列的感冒各种症状——喉咙痛、发烧、咳嗽、有痰、流鼻涕、鼻塞、打喷嚏、发冷、头痛、关节痛、肌肉痛。
- 配方不同：NX为对乙酰氨基酚型（每日900mg），α为布洛芬型（每日600mg）。

**diffH:** 不同的规则

**diff:**

- 服用期限：Hari Ace Premium α不得服用超过5天。Hari Premium NX没有固定的天数上限，但说明书要求不要长期连续服用。
- 怀孕：Hari Ace Premium α明确规定距预产期12周以内者不可服用。
- 嗜睡：α的抗组胺药会引起嗜睡。NX包装上写着“不易嗜睡”，但说明书同样禁止服药后驾驶——两款的规则相同。

**cautH:** 共同的规则

**caut:**

- 请勿与其他感冒药、退烧止痛药、镇静剂、止咳化痰药或其他含抗组胺成分的产品同服。
- 服药后，两款都请勿驾驶或操作机械。
- 服药前后请勿饮酒。
- 哺乳期请勿服用，或服药期间停止哺乳。
- 服用5–6次后仍无改善时，请停药并咨询医生、药剂师或登录贩卖者。

**verdictH:** 总结

**verdict:** 感冒以喉咙痛和发烧为主、且适合布洛芬配方时，选 Hari Ace Premium α；想避开布洛芬、偏好对乙酰氨基酚配方，且鼻部症状较强时，选 Hari Premium NX。不确定时，请由药剂师或登录贩卖者判断。

#### Traditional Chinese (繁體中文) (`tc`)

**kicker:** 對比 · 綜合感冒藥

**title:** Hari Premium NX 與 Hari Ace Premium α

**sub:** 兩者均為指定第2類醫藥品的綜合感冒藥，54片裝，15歲以上用。

**ref:** 兩款產品本店均有售。

**aName:** Hari Premium NX

**bName:** Hari Ace Premium α

**tableH:** 成分對比（每9片＝每日量）

**Comparison table:**

| Item | Hari Premium NX | Hari Ace Premium α |
|---|---|---|
| 退燒止痛成分 | 對乙酰氨基酚 900mg | 布洛芬 600mg |
| 氨甲環酸（針對喉嚨炎症） | 420mg | 750mg |
| 化痰成分 | 鹽酸溴己新 12mg——稀釋痰液、幫助排出 | L-羧甲司坦 750mg——調節黏痰狀態 |
| 止咳成分 | 磷酸二氫可待因 24mg | 磷酸二氫可待因 24mg |
| 擴張氣道成分 | dl-鹽酸甲基麻黃鹼 60mg | dl-鹽酸甲基麻黃鹼 60mg |
| 抗組織胺藥（鼻部症狀） | 美喹他嗪 4mg——較新型，標榜「不易嗜睡」 | 馬來酸氯苯那敏 7.5mg——會引起嗜睡 |
| 甘草乾燥萃取物（針對喉嚨） | 120mg | 90mg |
| 無水咖啡因 | 75mg | 75mg |
| 維生素B1 | 二硫化硫胺 24mg | 不含 |
| 維生素B2 | 核黃素 12mg | 核黃素 12mg |

**note:** 所有含量均為每9片（每日量：每次3片、每日3次）。兩款都含有二氫可待因、甲基麻黃鹼、咖啡因、甘草萃取物和維生素B2。

**dosageH:** 用法用量（兩者相同）

**dosage:** 15歲以上：每次3片、每日3次，用水或溫水送服，盡量在飯後30分鐘內服用。15歲以下兩者都不可服用。

**indH:** 適應症

**ind:**

- 兩者基本相同：緩解說明書所列的感冒各種症狀——喉嚨痛、發燒、咳嗽、有痰、流鼻涕、鼻塞、打噴嚏、發冷、頭痛、關節痛、肌肉痛。
- 配方不同：NX為對乙酰氨基酚型（每日900mg），α為布洛芬型（每日600mg）。

**diffH:** 不同的規則

**diff:**

- 服用期限：Hari Ace Premium α不得服用超過5天。Hari Premium NX沒有固定的天數上限，但說明書要求不要長期連續服用。
- 懷孕：Hari Ace Premium α明確規定距預產期12週以內者不可服用。
- 嗜睡：α的抗組織胺藥會引起嗜睡。NX包裝上寫著「不易嗜睡」，但說明書同樣禁止服藥後駕駛——兩款的規則相同。

**cautH:** 共同的規則

**caut:**

- 請勿與其他感冒藥、退燒止痛藥、鎮靜劑、止咳化痰藥或其他含抗組織胺成分的產品同服。
- 服藥後，兩款都請勿駕駛或操作機械。
- 服藥前後請勿飲酒。
- 哺乳期請勿服用，或服藥期間停止哺乳。
- 服用5–6次後仍無改善時，請停藥並諮詢醫生、藥劑師或登錄販賣者。

**verdictH:** 總結

**verdict:** 感冒以喉嚨痛和發燒為主、且適合布洛芬配方時，選 Hari Ace Premium α；想避開布洛芬、偏好對乙酰氨基酚配方，且鼻部症狀較強時，選 Hari Premium NX。不確定時，請由藥劑師或登錄販賣者判斷。

#### Japanese (日本語) (`ja`)

**kicker:** 比較 ・ 総合感冒薬

**title:** ハリープレミアムNX vs ハリーエースプレミアムα

**sub:** どちらも指定第2類医薬品の総合感冒薬で、54錠入り、15歳以上用です。

**ref:** どちらも当店で販売しています。

**aName:** ハリープレミアムNX

**bName:** ハリーエースプレミアムα

**tableH:** 成分の比較（9錠中＝1日量）

**Comparison table:**

| Item | ハリープレミアムNX | ハリーエースプレミアムα |
|---|---|---|
| 解熱鎮痛成分 | アセトアミノフェン 900mg | イブプロフェン 600mg |
| トラネキサム酸（のどの炎症に） | 420mg | 750mg |
| たんへの成分 | ブロムヘキシン塩酸塩 12mg（たんを薄くして出しやすくする） | L-カルボシステイン 750mg（粘りのあるたんを正常化する） |
| せきへの成分 | ジヒドロコデインリン酸塩 24mg | ジヒドロコデインリン酸塩 24mg |
| 気道を広げる成分 | dl-メチルエフェドリン塩酸塩 60mg | dl-メチルエフェドリン塩酸塩 60mg |
| 抗ヒスタミン剤（鼻の症状に） | メキタジン 4mg — 新しいタイプで「眠くなりにくい」とされる | クロルフェニラミンマレイン酸塩 7.5mg — 眠気が出る |
| カンゾウ乾燥エキス（のどに） | 120mg | 90mg |
| 無水カフェイン | 75mg | 75mg |
| ビタミンB1 | チアミンジスルフィド 24mg | 配合なし |
| ビタミンB2 | リボフラビン 12mg | リボフラビン 12mg |

**note:** どちらの量も9錠中（1日量：1回3錠・1日3回）です。どちらもジヒドロコデイン、メチルエフェドリン、カフェイン、カンゾウエキス、ビタミンB2を含みます。

**dosageH:** 用法・用量（共通）

**dosage:** 15歳以上：1回3錠、1日3回、水または白湯で、食後なるべく30分以内に服用します。15歳未満はどちらも服用できません。

**indH:** 効能・効果

**ind:**

- ほぼ共通です：のどの痛み、発熱、せき、たん、鼻水、鼻づまり、くしゃみ、悪寒、頭痛、関節の痛み、筋肉の痛みなど、かぜの諸症状の緩和。
- 処方が異なります：NXはアセトアミノフェン系（1日900mg）、αはイブプロフェン系（1日600mg）です。

**diffH:** 異なるルール

**diff:**

- 服用期間：ハリーエースプレミアムαは5日間を超えて服用できません。ハリープレミアムNXには日数の上限はなく、「長期連用しないこと」とされています。
- 妊娠：ハリーエースプレミアムαは、出産予定日12週以内の妊婦は服用できません（αに明記されたルールです）。
- 眠気：αの抗ヒスタミン剤は眠気が出ます。NXは箱に「眠くなりにくい」とありますが、添付文書では服用後の運転は禁止されており、ルールは両方とも同じです。

**cautH:** 共通のルール

**caut:**

- 他のかぜ薬、解熱鎮痛薬、鎮静薬、鎮咳去痰薬、抗ヒスタミン剤を含む他の内服薬と一緒に服用しないでください。
- 服用後は、どちらも車の運転や機械の操作をしないでください。
- 服用前後の飲酒はしないでください。
- 授乳中の方は、服用しないか、服用中は授乳を避けてください。
- 5〜6回服用しても改善しない場合は、服用を中止して医師・薬剤師・登録販売者に相談してください。

**verdictH:** まとめ

**verdict:** のどの痛みと熱が中心で、イブプロフェン系が合う場合はハリーエースプレミアムα。イブプロフェンを避けたいなどアセトアミノフェン系がよく、鼻の症状が強い場合はハリープレミアムNX。迷う場合は、薬剤師・登録販売者が判断します。


## 7. Pre-purchase safety screening

Question keys (`SCREEN_QKEYS`): `age`, `preg`, `breast`, `allergy`, `meds`, `asthma`, `organ`

### Screening — English (`en`)

**Title:** Before you buy a medicine

**Intro:** For your safety, please tap Yes or No for each question. Please answer honestly — there are no wrong answers.

**Yes / No:** Yes / No

**Questions:**

- `age` — Are you under 15 years old?
- `preg` — Are you pregnant, or is there a chance you might be pregnant?
- `breast` — Are you breastfeeding?
- `allergy` — Have you ever had an allergic reaction — such as a rash, swelling, or trouble breathing — to aspirin or a painkiller?
- `meds` — Are you taking any other medicines at the moment?
- `asthma` — Do you have asthma?
- `organ` — Do you have a stomach ulcer, or liver or kidney disease?

**needAll:** Please answer every question.

**referTitle:** Please wait — talk to our pharmacist first

**referBody:** Because of one or more of your answers, please do not choose a medicine by yourself. Our pharmacist or registered seller will help you — please wait here a moment.

**okTitle:** Thank you for answering

**okBody:** Our staff will help you choose a product. If you are under treatment, feel unwell, or anything changes, please tell the staff before you buy.

**reset:** Clear answers

**staffRefer:** スタッフ用：1つでも「はい」があります。お客様の自己判断で販売せず、薬剤師・登録販売者に案内してください。

**staffOk:** スタッフ用：すべて「いいえ」です。通常の案内が可能ですが、治療中・体調変化があれば申し出てもらってください。

### Screening — Simplified Chinese (简体中文) (`sc`)

**Title:** 购买药品前，请先确认

**Intro:** 为了您的安全，请为每个问题点击「是」或「否」。请如实回答——没有对错之分。

**Yes / No:** 是 / 否

**Questions:**

- `age` — 您未满15岁吗？
- `preg` — 您正在怀孕，或有可能怀孕吗？
- `breast` — 您正在哺乳吗？
- `allergy` — 您是否曾对阿司匹林或止痛药出现过过敏反应（如皮疹、肿胀、呼吸困难）？
- `meds` — 您目前正在服用其他药物吗？
- `asthma` — 您有哮喘吗？
- `organ` — 您有胃溃疡，或肝脏、肾脏疾病吗？

**needAll:** 请回答所有问题。

**referTitle:** 请稍等——请先咨询药剂师

**referBody:** 根据您的回答，请不要自行选购药品。我们的药剂师或登录贩卖者会为您提供帮助，请在此稍等片刻。

**okTitle:** 感谢您的回答

**okBody:** 工作人员会帮您挑选商品。如果您正在接受治疗、身体不适，或情况有任何变化，请在购买前告诉工作人员。

**reset:** 清除回答

**staffRefer:** スタッフ用：1つでも「はい」があります。お客様の自己判断で販売せず、薬剤師・登録販売者に案内してください。

**staffOk:** スタッフ用：すべて「いいえ」です。通常の案内が可能ですが、治療中・体調変化があれば申し出てもらってください。

### Screening — Traditional Chinese (繁體中文) (`tc`)

**Title:** 購買藥品前，請先確認

**Intro:** 為了您的安全，請為每個問題點選「是」或「否」。請如實回答——沒有對錯之分。

**Yes / No:** 是 / 否

**Questions:**

- `age` — 您未滿15歲嗎？
- `preg` — 您正在懷孕，或有可能懷孕嗎？
- `breast` — 您正在哺乳嗎？
- `allergy` — 您是否曾對阿司匹林或止痛藥出現過過敏反應（如皮疹、腫脹、呼吸困難）？
- `meds` — 您目前正在服用其他藥物嗎？
- `asthma` — 您有哮喘嗎？
- `organ` — 您有胃潰瘍，或肝臟、腎臟疾病嗎？

**needAll:** 請回答所有問題。

**referTitle:** 請稍等——請先諮詢藥劑師

**referBody:** 根據您的回答，請不要自行選購藥品。我們的藥劑師或登錄販賣者會為您提供幫助，請在此稍等片刻。

**okTitle:** 感謝您的回答

**okBody:** 工作人員會幫您挑選商品。如果您正在接受治療、身體不適，或情況有任何變化，請在購買前告訴工作人員。

**reset:** 清除回答

**staffRefer:** スタッフ用：1つでも「はい」があります。お客様の自己判断で販売せず、薬剤師・登録販売者に案内してください。

**staffOk:** スタッフ用：すべて「いいえ」です。通常の案内が可能ですが、治療中・体調変化があれば申し出てもらってください。

### Screening — Japanese (日本語) (`ja`)

**Title:** 医薬品をご購入の前に

**Intro:** 安全のため、各質問に「はい」か「いいえ」をタップしてお答えください。正解・不正解はありませんので、正直にお答えください。

**Yes / No:** はい / いいえ

**Questions:**

- `age` — 15歳未満ですか？
- `preg` — 妊娠中、または妊娠している可能性はありますか？
- `breast` — 授乳中ですか？
- `allergy` — アスピリンや解熱鎮痛薬で、発疹・腫れ・息苦しさなどのアレルギーが出たことはありますか？
- `meds` — 現在、ほかに飲んでいる薬はありますか？
- `asthma` — ぜんそくはありますか？
- `organ` — 胃潰瘍、または肝臓・腎臓の病気はありますか？

**needAll:** すべての質問にお答えください。

**referTitle:** 少々お待ちください——まず薬剤師にご相談ください

**referBody:** ご回答の内容により、ご自身で医薬品を選ばないでください。薬剤師または登録販売者がご案内しますので、そのままお待ちください。

**okTitle:** ご回答ありがとうございます

**okBody:** スタッフが商品選びをお手伝いします。治療中の方や、体調に変化がある場合は、ご購入前にスタッフへお知らせください。

**reset:** 回答をクリア

**staffRefer:** スタッフ用：1つでも「はい」があります。お客様の自己判断で販売せず、薬剤師・登録販売者に案内してください。

**staffOk:** スタッフ用：すべて「いいえ」です。通常の案内が可能ですが、治療中・体調変化があれば申し出てもらってください。

## 8. Phrase cards

12 customer phrase cards. The Japanese `label` is the staff-facing label in the Space; the card is shown to the customer in the selected language.

| # | Staff label (Japanese) | English | Simplified Chinese | Traditional Chinese | Japanese |
|---|---|---|---|---|---|
| 1 | 薬剤師を呼ぶので待ってほしい | Please wait a moment — I will call the pharmacist for you. | 请稍等一下，我去为您叫药剂师。 | 請稍等一下，我去為您叫藥劑師。 | 少々お待ちください。薬剤師をお呼びします。 |
| 2 | 購入前に薬剤師へ相談してほしい | Before you buy this medicine, please talk to our pharmacist or registered seller. | 购买此药前，请先咨询我们的药剂师或登录贩卖者。 | 購買此藥前，請先諮詢我們的藥劑師或登錄販賣者。 | このお薬をご購入の前に、薬剤師または登録販売者にご相談ください。 |
| 3 | 妊娠中は服用しない | Please do not take this medicine if you are pregnant. | 如果您怀孕了，请勿服用此药。 | 如果您懷孕了，請勿服用此藥。 | 妊娠中の方は、このお薬を服用しないでください。 |
| 4 | 眠気が出る・服用後は運転しない | This medicine may make you sleepy. Please do not drive after taking it. | 此药可能使人困倦。服用后请勿开车。 | 此藥可能使人睏倦。服用後請勿開車。 | このお薬は眠気が出ることがあります。服用後は車の運転をしないでください。 |
| 5 | 5日たっても改善しなければ受診 | If your symptoms do not improve after 5 days, please stop using it and see a doctor. | 如果使用5天后症状仍未改善，请停用并就医。 | 如果使用5天後症狀仍未改善，請停用並就醫。 | 5日ほど使っても症状が改善しない場合は、使用をやめて医師にご相談ください。 |
| 6 | 食後に水で服用 | Take this after a meal, with a glass of water. | 请在饭后用水送服。 | 請在飯後用水送服。 | 食後に、水で服用してください。 |
| 7 | 服用中は飲酒しない | Please do not drink alcohol while taking this medicine. | 服用此药期间请勿饮酒。 | 服用此藥期間請勿飲酒。 | このお薬の服用中は、お酒を飲まないでください。 |
| 8 | 発疹・不調が出たら中止して伝える | If you get a rash or itching, or start to feel unwell, stop using it and tell our staff straight away. | 如果出现皮疹、瘙痒或身体不适，请立即停用并告诉工作人员。 | 如果出現皮疹、搔癢或身體不適，請立即停用並告訴工作人員。 | 発疹やかゆみが出たり、気分が悪くなったら、すぐに使用をやめてスタッフにお知らせください。 |
| 9 | 外用のみ・飲まない | This is for your skin only. Please do not swallow it. | 此药仅供外用，请勿吞服。 | 此藥僅供外用，請勿吞服。 | これは皮膚に使うお薬です。飲まないでください。 |
| 10 | 表示の用量を守る・多く飲まない | Please take only the amount shown on the package. Taking extra will not make it work better. | 请只按包装上标明的用量服用。多服并不会效果更好。 | 請只按包裝上標明的用量服用。多服並不會效果更好。 | パッケージに書かれた用量だけを守ってください。多く服用しても、効果が上がることはありません。 |
| 11 | 子どもの手の届かない場所へ | Please keep this out of the reach of children. | 请放在儿童接触不到的地方。 | 請放在兒童接觸不到的地方。 | お子様の手の届かない場所に保管してください。 |
| 12 | アレルギーがあれば先に伝える | If you have any allergies, please tell our staff before you buy. | 如果您有过敏史，请在购买前告诉工作人员。 | 如果您有過敏史，請在購買前告訴工作人員。 | アレルギーがある方は、ご購入前にスタッフにお知らせください。 |

Full phrase list, by card:

### 8.1 薬剤師を呼ぶので待ってほしい

- **English:** Please wait a moment — I will call the pharmacist for you.
- **Simplified Chinese (简体中文):** 请稍等一下，我去为您叫药剂师。
- **Traditional Chinese (繁體中文):** 請稍等一下，我去為您叫藥劑師。
- **Japanese (日本語):** 少々お待ちください。薬剤師をお呼びします。

### 8.2 購入前に薬剤師へ相談してほしい

- **English:** Before you buy this medicine, please talk to our pharmacist or registered seller.
- **Simplified Chinese (简体中文):** 购买此药前，请先咨询我们的药剂师或登录贩卖者。
- **Traditional Chinese (繁體中文):** 購買此藥前，請先諮詢我們的藥劑師或登錄販賣者。
- **Japanese (日本語):** このお薬をご購入の前に、薬剤師または登録販売者にご相談ください。

### 8.3 妊娠中は服用しない

- **English:** Please do not take this medicine if you are pregnant.
- **Simplified Chinese (简体中文):** 如果您怀孕了，请勿服用此药。
- **Traditional Chinese (繁體中文):** 如果您懷孕了，請勿服用此藥。
- **Japanese (日本語):** 妊娠中の方は、このお薬を服用しないでください。

### 8.4 眠気が出る・服用後は運転しない

- **English:** This medicine may make you sleepy. Please do not drive after taking it.
- **Simplified Chinese (简体中文):** 此药可能使人困倦。服用后请勿开车。
- **Traditional Chinese (繁體中文):** 此藥可能使人睏倦。服用後請勿開車。
- **Japanese (日本語):** このお薬は眠気が出ることがあります。服用後は車の運転をしないでください。

### 8.5 5日たっても改善しなければ受診

- **English:** If your symptoms do not improve after 5 days, please stop using it and see a doctor.
- **Simplified Chinese (简体中文):** 如果使用5天后症状仍未改善，请停用并就医。
- **Traditional Chinese (繁體中文):** 如果使用5天後症狀仍未改善，請停用並就醫。
- **Japanese (日本語):** 5日ほど使っても症状が改善しない場合は、使用をやめて医師にご相談ください。

### 8.6 食後に水で服用

- **English:** Take this after a meal, with a glass of water.
- **Simplified Chinese (简体中文):** 请在饭后用水送服。
- **Traditional Chinese (繁體中文):** 請在飯後用水送服。
- **Japanese (日本語):** 食後に、水で服用してください。

### 8.7 服用中は飲酒しない

- **English:** Please do not drink alcohol while taking this medicine.
- **Simplified Chinese (简体中文):** 服用此药期间请勿饮酒。
- **Traditional Chinese (繁體中文):** 服用此藥期間請勿飲酒。
- **Japanese (日本語):** このお薬の服用中は、お酒を飲まないでください。

### 8.8 発疹・不調が出たら中止して伝える

- **English:** If you get a rash or itching, or start to feel unwell, stop using it and tell our staff straight away.
- **Simplified Chinese (简体中文):** 如果出现皮疹、瘙痒或身体不适，请立即停用并告诉工作人员。
- **Traditional Chinese (繁體中文):** 如果出現皮疹、搔癢或身體不適，請立即停用並告訴工作人員。
- **Japanese (日本語):** 発疹やかゆみが出たり、気分が悪くなったら、すぐに使用をやめてスタッフにお知らせください。

### 8.9 外用のみ・飲まない

- **English:** This is for your skin only. Please do not swallow it.
- **Simplified Chinese (简体中文):** 此药仅供外用，请勿吞服。
- **Traditional Chinese (繁體中文):** 此藥僅供外用，請勿吞服。
- **Japanese (日本語):** これは皮膚に使うお薬です。飲まないでください。

### 8.10 表示の用量を守る・多く飲まない

- **English:** Please take only the amount shown on the package. Taking extra will not make it work better.
- **Simplified Chinese (简体中文):** 请只按包装上标明的用量服用。多服并不会效果更好。
- **Traditional Chinese (繁體中文):** 請只按包裝上標明的用量服用。多服並不會效果更好。
- **Japanese (日本語):** パッケージに書かれた用量だけを守ってください。多く服用しても、効果が上がることはありません。

### 8.11 子どもの手の届かない場所へ

- **English:** Please keep this out of the reach of children.
- **Simplified Chinese (简体中文):** 请放在儿童接触不到的地方。
- **Traditional Chinese (繁體中文):** 請放在兒童接觸不到的地方。
- **Japanese (日本語):** お子様の手の届かない場所に保管してください。

### 8.12 アレルギーがあれば先に伝える

- **English:** If you have any allergies, please tell our staff before you buy.
- **Simplified Chinese (简体中文):** 如果您有过敏史，请在购买前告诉工作人员。
- **Traditional Chinese (繁體中文):** 如果您有過敏史，請在購買前告訴工作人員。
- **Japanese (日本語):** アレルギーがある方は、ご購入前にスタッフにお知らせください。

## 9. Recommendation helper data

### Free-text synonym wiring (`SYN`)

Used by the recommendation form to map free-text input to a priority tag or to specific product IDs.

| Test terms | Tag | Product IDs |
|---|---|---|
| 敏感, sensitive | gentle | — |
| 無香料, 无香料, fragrance-free, fragrance free, no fragrance, 香りなし | nofragrance | — |
| 保湿, 保濕, moist | moisture | — |
| 関節, 腰痛, joint, back pain | — | chondroitin |
| 唇, lip, リップ | — | arouge-lip |
| 便秘, 整腸, お腹, おなか, constipation | — | guard-kowa |
| 湿疹, かゆみ, eczema, itch | — | beta-sg |
| 疲れ, 疲労, 滋養強壮, fatigue, tired | — | yunker-zonne, piles-exa, hepalyse-ex |
| 歯, 歯磨き, 歯周病, tooth, 牙 | — | denthealth |
| 目, 眼, ブルーライト, eye, blue light | — | ss-lutein, nu-lutein |
| 頭痛, 痛み, 生理痛, headache, pain | — | bufferin-dx |
| かぜ, 風邪, 感冒, cold, せき, 咳, cough, のど, 喉 | — | hari-premium-nx, hari-ace-premium-a, hari-v-sekitome |

### Usage-feature detection patterns

Internal patterns in the Space (`USE_POS` / `USE_NEG`) used to split a product's feature list into “How to use” versus “Key features” on the detail page. Recorded here as they appear in the source:

```
USE_POS = [/dosage/i,/^use:/i,/daily guide/i,/times a day/i,/twice a day/i,/once a day/i,/once-a-day/i,/once daily/i,/take \d/i,/guide[^.;]*a day/i,/after face washing/i,/apply a suitable amount/i,/removable with/i,/empty stomach/i,/per use/i,/for external use only/i,/mix \d+ stick/i,/1 drop/i,/dissolves/i,/用法/,/目安/,/服用/,/点眼/,/塗布/,/塗于/,/涂于/,/洗顔後/,/洗脸后/,/洗臉後/,/空腹/,/食後/,/参考量/,/參考量/,/每次/,/每日\d/,/每天\d/,/1回/,/落とせる/,/溶か/,/拌入/,/溶于/,/溶於/,/混ぜ/,/1日\d+(回|包|粒|錠|滴)/]
USE_NEG = [/per daily amount/i,/^per daily \d/i,/^per dose/i,/per daily 15 tablets/i,/あたり/,/^1回量/]
```

---

End of export. Product facts are reproduced exactly as held in the Space; where the Space records no value for a field (for example an empty official-source URL), the field is omitted for that product rather than filled in.
