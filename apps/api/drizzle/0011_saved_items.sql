CREATE TABLE "learner_saved" (
	"user_id" uuid NOT NULL,
	"node_id" uuid NOT NULL,
	"kind" text NOT NULL,
	"saved_at" timestamp with time zone NOT NULL,
	"removed_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "learner_saved_user_id_node_id_pk" PRIMARY KEY("user_id","node_id"),
	CONSTRAINT "learner_saved_kind_check" CHECK ("learner_saved"."kind" IN ('topic', 'chapter'))
);
--> statement-breakpoint
ALTER TABLE "learner_saved" ADD CONSTRAINT "learner_saved_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;