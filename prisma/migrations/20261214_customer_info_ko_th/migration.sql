BEGIN;

-- Korean and Thai join the customer card languages (translations of the
-- Product Space export, imported from data/product-space/translations.json).

ALTER TABLE "sugi"."product_customer_info"
  DROP CONSTRAINT IF EXISTS "product_customer_info_language_check";
ALTER TABLE "sugi"."product_customer_info"
  ADD CONSTRAINT "product_customer_info_language_check"
    CHECK ("language" IN ('ja', 'en', 'zh-Hans', 'zh-Hant', 'ko', 'th'));

COMMIT;
