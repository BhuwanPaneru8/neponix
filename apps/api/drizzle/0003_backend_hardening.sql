ALTER TABLE "item_versions" ADD COLUMN "last_edited_by" uuid;--> statement-breakpoint
ALTER TABLE "item_versions" ADD CONSTRAINT "item_versions_last_edited_by_users_id_fk" FOREIGN KEY ("last_edited_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
-- Two-person verification (C-04): neither the original author nor the last editor may review a version.
CREATE OR REPLACE FUNCTION reviews_reviewer_not_author() RETURNS trigger AS $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM item_versions v
    WHERE v.id = NEW.item_version_id
      AND (v.author_id = NEW.reviewer_id OR v.last_edited_by = NEW.reviewer_id)
  ) THEN
    RAISE EXCEPTION 'reviewer cannot review their own or edited version' USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
-- Immutability after submission: once submitted/approved/published/archived, content fields are frozen.
CREATE OR REPLACE FUNCTION item_versions_immutable_after_submit() RETURNS trigger AS $$
BEGIN
  IF OLD.state NOT IN ('draft', 'changes_requested')
     AND (
       NEW.body IS DISTINCT FROM OLD.body
       OR NEW.answer IS DISTINCT FROM OLD.answer
       OR NEW.meta IS DISTINCT FROM OLD.meta
       OR NEW.author_id IS DISTINCT FROM OLD.author_id
     ) THEN
    RAISE EXCEPTION 'item_version content is immutable once submitted' USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER item_versions_immutable_after_submit_trg
  BEFORE UPDATE ON item_versions
  FOR EACH ROW EXECUTE FUNCTION item_versions_immutable_after_submit();
--> statement-breakpoint
-- Hot-path indexes and case-insensitive email uniqueness.
CREATE INDEX "items_published_version_idx" ON "items" USING btree ("published_version_id") WHERE "published_version_id" IS NOT NULL;--> statement-breakpoint
CREATE INDEX "items_created_id_idx" ON "items" USING btree ("created_at" DESC, "id" DESC);--> statement-breakpoint
CREATE INDEX "item_versions_author_idx" ON "item_versions" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "reviews_created_at_idx" ON "reviews" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "nodes_parent_idx" ON "nodes" USING btree ("parent_id");--> statement-breakpoint
CREATE INDEX "sessions_user_idx" ON "sessions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "sessions_expires_idx" ON "sessions" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "accounts_user_idx" ON "accounts" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "media_assets_kind_status_created_idx" ON "media_assets" USING btree ("kind", "status", "created_at" DESC);--> statement-breakpoint
CREATE INDEX "exam_spec_rows_nodes_idx" ON "exam_spec_rows" USING btree ("subject_node_id", "area_node_id");--> statement-breakpoint
CREATE UNIQUE INDEX "users_email_lower_uq" ON "users" USING btree (LOWER("email"));
