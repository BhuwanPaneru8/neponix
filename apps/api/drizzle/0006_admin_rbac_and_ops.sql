ALTER TYPE "public"."staff_role" ADD VALUE IF NOT EXISTS 'teacher';

ALTER TABLE "users"
  ADD COLUMN IF NOT EXISTS "suspended_at" timestamp with time zone,
  ADD COLUMN IF NOT EXISTS "suspended_reason" text;

CREATE INDEX IF NOT EXISTS "users_suspended_at_idx" ON "users" ("suspended_at") WHERE "suspended_at" IS NOT NULL;

CREATE TABLE IF NOT EXISTS "platform_notices" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "title_ne" text NOT NULL,
  "title_en" text NOT NULL,
  "body_ne" text NOT NULL,
  "body_en" text NOT NULL,
  "tone" text DEFAULT 'info' NOT NULL,
  "active" boolean DEFAULT true NOT NULL,
  "created_by" uuid REFERENCES "public"."users"("id") ON DELETE SET NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "platform_notices_tone_chk" CHECK ("tone" IN ('info', 'warning', 'success'))
);

CREATE INDEX IF NOT EXISTS "platform_notices_active_idx"
  ON "platform_notices" ("active", "created_at" DESC);
