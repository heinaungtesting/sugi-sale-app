BEGIN;

-- Product Space import: several catalogue items can hang off one main product
-- (item_key), Traditional Chinese joins the card languages, and the export's
-- own sections become field keys. '' stays the Hermes classic card slot.

ALTER TABLE "sugi"."product_customer_info"
  ADD COLUMN "item_key" TEXT NOT NULL DEFAULT '';

ALTER TABLE "sugi"."product_customer_info"
  ADD CONSTRAINT "product_customer_info_item_key_check"
    CHECK ("item_key" ~ '^[a-z0-9-]{0,64}$');

ALTER TABLE "sugi"."product_customer_info"
  DROP CONSTRAINT IF EXISTS "product_customer_info_language_check";
ALTER TABLE "sugi"."product_customer_info"
  ADD CONSTRAINT "product_customer_info_language_check"
    CHECK ("language" IN ('ja', 'en', 'zh-Hans', 'zh-Hant'));

ALTER TABLE "sugi"."product_customer_info"
  DROP CONSTRAINT IF EXISTS "product_customer_info_field_key_check";
ALTER TABLE "sugi"."product_customer_info"
  ADD CONSTRAINT "product_customer_info_field_key_check"
    CHECK ("field_key" IN (
      'display_name', 'unique_features', 'purpose', 'risks', 'ingredients', 'kampo_formula', 'claim',
      'what', 'why', 'features', 'best_for', 'limits', 'dose', 'supports', 'say'
    ));

DROP INDEX IF EXISTS "sugi"."product_customer_info_product_language_field_key";
CREATE UNIQUE INDEX "product_customer_info_product_item_language_field_key"
  ON "sugi"."product_customer_info" ("product_id", "item_key", "language", "field_key");

COMMIT;
