CREATE TYPE "public"."mock_paper_state" AS ENUM('draft', 'published', 'archived');--> statement-breakpoint
CREATE TABLE "mock_papers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exam_id" uuid NOT NULL,
	"subject_node_id" uuid NOT NULL,
	"title_ne" text NOT NULL,
	"title_en" text NOT NULL,
	"duration_min" integer NOT NULL,
	"total_marks" double precision DEFAULT 0 NOT NULL,
	"state" "mock_paper_state" DEFAULT 'draft' NOT NULL,
	"published_at" timestamp with time zone,
	"created_by" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "mock_papers_positive" CHECK ("mock_papers"."duration_min" > 0 AND "mock_papers"."total_marks" >= 0)
);
--> statement-breakpoint
CREATE TABLE "mock_paper_items" (
	"mock_paper_id" uuid NOT NULL,
	"item_id" uuid NOT NULL,
	"section" text DEFAULT 'Group A' NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "mock_paper_items_mock_paper_id_item_id_pk" PRIMARY KEY("mock_paper_id","item_id")
);
--> statement-breakpoint
ALTER TABLE "mock_papers" ADD CONSTRAINT "mock_papers_exam_id_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."exams"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mock_papers" ADD CONSTRAINT "mock_papers_subject_node_id_nodes_id_fk" FOREIGN KEY ("subject_node_id") REFERENCES "public"."nodes"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mock_papers" ADD CONSTRAINT "mock_papers_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mock_paper_items" ADD CONSTRAINT "mock_paper_items_mock_paper_id_mock_papers_id_fk" FOREIGN KEY ("mock_paper_id") REFERENCES "public"."mock_papers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mock_paper_items" ADD CONSTRAINT "mock_paper_items_item_id_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."items"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "mock_papers_exam_idx" ON "mock_papers" USING btree ("exam_id");--> statement-breakpoint
CREATE INDEX "mock_papers_subject_state_idx" ON "mock_papers" USING btree ("subject_node_id","state");--> statement-breakpoint
CREATE INDEX "mock_paper_items_order_idx" ON "mock_paper_items" USING btree ("mock_paper_id","position");
