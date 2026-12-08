-- Multiple-choice option ids are lowercase (D-133). 64 seeded questions used "A".."D", which the
-- published shape refuses, so their chapters' practice sets failed to load. Lowercase the ids, the
-- correct answer and the per-option explanations together; nothing else changes. Published versions
-- are immutable (0003), so this one-off correction lifts that guard for this statement only, inside
-- the migration's transaction. Safe for history: learner_responses keep scores, not option ids.
ALTER TABLE "item_versions" DISABLE TRIGGER "item_versions_immutable_after_submit_trg";
--> statement-breakpoint
UPDATE "item_versions" v
SET
  "body" = jsonb_set(
    v."body",
    '{options}',
    (SELECT jsonb_agg(jsonb_set(o, '{id}', to_jsonb(lower(o->>'id'))) ORDER BY n)
       FROM jsonb_array_elements(v."body"->'options') WITH ORDINALITY AS e(o, n))
  ),
  "answer" = CASE
    WHEN v."answer"->>'type' = 'mcq' THEN
      jsonb_set(
        jsonb_set(v."answer", '{correct}', to_jsonb(lower(v."answer"->>'correct'))),
        '{whyWrong}',
        COALESCE((SELECT jsonb_object_agg(lower(k), val) FROM jsonb_each(v."answer"->'whyWrong') AS w(k, val)), '{}'::jsonb)
      )
    ELSE v."answer"
  END
WHERE jsonb_typeof(v."body"->'options') = 'array'
  AND EXISTS (
    SELECT 1 FROM jsonb_array_elements(v."body"->'options') AS x(o) WHERE (o->>'id') !~ '^[a-z0-9]{1,8}$'
  );
--> statement-breakpoint
ALTER TABLE "item_versions" ENABLE TRIGGER "item_versions_immutable_after_submit_trg";
