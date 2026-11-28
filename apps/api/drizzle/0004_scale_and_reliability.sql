ALTER TABLE "items" ADD COLUMN "latest_version_id" uuid;--> statement-breakpoint
ALTER TABLE "items" ADD CONSTRAINT "items_latest_version_id_item_versions_id_fk" FOREIGN KEY ("latest_version_id") REFERENCES "public"."item_versions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "items_latest_version_idx" ON "items" USING btree ("latest_version_id") WHERE "latest_version_id" IS NOT NULL;--> statement-breakpoint
UPDATE "items" i
SET "latest_version_id" = sub.id
FROM (
  SELECT DISTINCT ON ("item_id") "item_id", "id"
  FROM "item_versions"
  ORDER BY "item_id", "version_no" DESC
) sub
WHERE i.id = sub.item_id;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION items_sync_latest_version() RETURNS trigger AS $$
BEGIN
  UPDATE "items"
  SET "latest_version_id" = NEW.id
  WHERE "id" = NEW.item_id
    AND (
      "latest_version_id" IS NULL
      OR NOT EXISTS (
        SELECT 1 FROM "item_versions" cur
        WHERE cur.id = "items"."latest_version_id" AND cur.version_no > NEW.version_no
      )
    );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER items_sync_latest_version_trg
  AFTER INSERT ON "item_versions"
  FOR EACH ROW EXECUTE FUNCTION items_sync_latest_version();
--> statement-breakpoint
CREATE TABLE "idempotency_keys" (
	"scope" text NOT NULL,
	"key" text NOT NULL,
	"request_hash" text NOT NULL,
	"status_code" integer NOT NULL,
	"response_body" text NOT NULL,
	"content_type" text DEFAULT 'application/json' NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "idempotency_keys_scope_key_pk" PRIMARY KEY("scope","key")
);
--> statement-breakpoint
CREATE INDEX "idempotency_keys_expires_idx" ON "idempotency_keys" USING btree ("expires_at");--> statement-breakpoint
CREATE UNLOGGED TABLE "rate_limit_buckets" (
	"key" text PRIMARY KEY NOT NULL,
	"hits" integer NOT NULL,
	"reset_at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE INDEX "rate_limit_buckets_reset_idx" ON "rate_limit_buckets" USING btree ("reset_at");
