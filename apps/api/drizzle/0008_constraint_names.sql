-- Renames constraints created by hand-written migrations 0005–0007 to the names Drizzle derives
-- from the TypeScript schema, so future generated migrations can find them (D-058).
-- Renaming is metadata-only: no data is touched and no lock is held beyond an instant.
ALTER TABLE "classroom_assignments" RENAME CONSTRAINT "classroom_assignments_classroom_id_fkey" TO "classroom_assignments_classroom_id_classrooms_id_fk";--> statement-breakpoint
ALTER TABLE "classroom_assignments" RENAME CONSTRAINT "classroom_assignments_created_by_fkey" TO "classroom_assignments_created_by_users_id_fk";--> statement-breakpoint
ALTER TABLE "classroom_assignments" RENAME CONSTRAINT "classroom_assignments_mock_paper_id_fkey" TO "classroom_assignments_mock_paper_id_mock_papers_id_fk";--> statement-breakpoint
ALTER TABLE "classroom_assignments" RENAME CONSTRAINT "classroom_assignments_node_id_fkey" TO "classroom_assignments_node_id_nodes_id_fk";--> statement-breakpoint
ALTER TABLE "classroom_members" RENAME CONSTRAINT "classroom_members_classroom_id_fkey" TO "classroom_members_classroom_id_classrooms_id_fk";--> statement-breakpoint
ALTER TABLE "classroom_members" RENAME CONSTRAINT "classroom_members_student_id_fkey" TO "classroom_members_student_id_users_id_fk";--> statement-breakpoint
ALTER TABLE "classroom_members" RENAME CONSTRAINT "classroom_members_pkey" TO "classroom_members_classroom_id_student_id_pk";--> statement-breakpoint
ALTER TABLE "classrooms" RENAME CONSTRAINT "classrooms_program_id_fkey" TO "classrooms_program_id_programs_id_fk";--> statement-breakpoint
ALTER TABLE "classrooms" RENAME CONSTRAINT "classrooms_teacher_id_fkey" TO "classrooms_teacher_id_users_id_fk";--> statement-breakpoint
ALTER TABLE "classrooms" RENAME CONSTRAINT "classrooms_join_code_key" TO "classrooms_join_code_unique";--> statement-breakpoint
ALTER TABLE "learner_responses" RENAME CONSTRAINT "learner_responses_session_id_fkey" TO "learner_responses_session_id_learner_sessions_id_fk";--> statement-breakpoint
ALTER TABLE "learner_responses" RENAME CONSTRAINT "learner_responses_user_id_fkey" TO "learner_responses_user_id_users_id_fk";--> statement-breakpoint
ALTER TABLE "learner_sessions" RENAME CONSTRAINT "learner_sessions_user_id_fkey" TO "learner_sessions_user_id_users_id_fk";--> statement-breakpoint
ALTER TABLE "learner_topic_progress" RENAME CONSTRAINT "learner_topic_progress_user_id_fkey" TO "learner_topic_progress_user_id_users_id_fk";--> statement-breakpoint
ALTER TABLE "learner_topic_progress" RENAME CONSTRAINT "learner_topic_progress_pkey" TO "learner_topic_progress_user_id_node_id_pk";--> statement-breakpoint
ALTER TABLE "platform_notices" RENAME CONSTRAINT "platform_notices_created_by_fkey" TO "platform_notices_created_by_users_id_fk";
