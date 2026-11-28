CREATE TABLE IF NOT EXISTS "classrooms" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "teacher_id" uuid NOT NULL REFERENCES "public"."users"("id") ON DELETE CASCADE,
  "program_id" uuid NOT NULL REFERENCES "public"."programs"("id") ON DELETE RESTRICT,
  "name" text NOT NULL,
  "join_code" text NOT NULL UNIQUE,
  "archived_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "classrooms_teacher_idx" ON "classrooms" ("teacher_id", "archived_at");

CREATE TABLE IF NOT EXISTS "classroom_members" (
  "classroom_id" uuid NOT NULL REFERENCES "public"."classrooms"("id") ON DELETE CASCADE,
  "student_id" uuid NOT NULL REFERENCES "public"."users"("id") ON DELETE CASCADE,
  "joined_at" timestamp with time zone DEFAULT now() NOT NULL,
  PRIMARY KEY ("classroom_id", "student_id")
);

CREATE INDEX IF NOT EXISTS "classroom_members_student_idx" ON "classroom_members" ("student_id");

CREATE TABLE IF NOT EXISTS "classroom_assignments" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "classroom_id" uuid NOT NULL REFERENCES "public"."classrooms"("id") ON DELETE CASCADE,
  "title" text NOT NULL,
  "node_id" uuid REFERENCES "public"."nodes"("id") ON DELETE CASCADE,
  "mock_paper_id" uuid REFERENCES "public"."mock_papers"("id") ON DELETE CASCADE,
  "due_at" timestamp with time zone,
  "created_by" uuid NOT NULL REFERENCES "public"."users"("id") ON DELETE CASCADE,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "classroom_assignments_target_chk" CHECK (("node_id" IS NOT NULL) <> ("mock_paper_id" IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS "classroom_assignments_classroom_idx"
  ON "classroom_assignments" ("classroom_id", "created_at" DESC);
