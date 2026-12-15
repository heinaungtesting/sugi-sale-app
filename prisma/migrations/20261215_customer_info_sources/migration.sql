BEGIN;

-- Each Product Space item can list the official Japanese pages its text was
-- checked against (PMDA 添付文書, 消費者庁 届出, the maker's page): one
-- "title | https://…" line per source, stored under field_key 'sources'.

ALTER TABLE "sugi"."product_customer_info"
  DROP CONSTRAINT IF EXISTS "product_customer_info_field_key_check";
ALTER TABLE "sugi"."product_customer_info"
  ADD CONSTRAINT "product_customer_info_field_key_check"
    CHECK ("field_key" IN (
      'display_name', 'unique_features', 'purpose', 'risks', 'ingredients', 'kampo_formula', 'claim',
      'what', 'why', 'features', 'best_for', 'limits', 'dose', 'supports', 'say', 'sources'
    ));

COMMIT;
