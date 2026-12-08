-- "Create your own test" (D-133): a student-built set is its own kind of practice session.
ALTER TABLE "learner_sessions" DROP CONSTRAINT IF EXISTS "learner_sessions_kind_check";--> statement-breakpoint
ALTER TABLE "learner_sessions" ADD CONSTRAINT "learner_sessions_kind_check" CHECK (kind IN ('topic', 'retry', 'revision', 'mock', 'today', 'custom'));
