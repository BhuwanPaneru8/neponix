-- Today's practice (D-078): a daily mixed session is its own kind, so it can be counted per day.
ALTER TABLE "learner_sessions" DROP CONSTRAINT IF EXISTS "learner_sessions_kind_check";--> statement-breakpoint
ALTER TABLE "learner_sessions" ADD CONSTRAINT "learner_sessions_kind_check" CHECK (kind IN ('topic', 'retry', 'revision', 'mock', 'today'));
