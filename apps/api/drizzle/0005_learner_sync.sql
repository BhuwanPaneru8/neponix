-- M6 Slice 1: Idempotent offline-to-cloud learner progress sync tables (D-027).

CREATE TABLE IF NOT EXISTS learner_sessions (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('topic', 'retry', 'revision', 'mock')),
  node_id uuid,
  mock_paper_id uuid,
  duration_sec integer CHECK (duration_sec IS NULL OR duration_sec >= 0),
  title_ne text NOT NULL DEFAULT '',
  title_en text NOT NULL DEFAULT '',
  started_at timestamptz NOT NULL,
  finished_at timestamptz,
  synced_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS learner_sessions_user_started_idx
  ON learner_sessions (user_id, started_at DESC);

CREATE TABLE IF NOT EXISTS learner_responses (
  id uuid PRIMARY KEY,
  session_id uuid NOT NULL REFERENCES learner_sessions(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id uuid NOT NULL,
  item_version_id uuid NOT NULL,
  node_id uuid,
  question_type text NOT NULL,
  score_x2 integer NOT NULL,
  max_score_x2 integer NOT NULL,
  marking text NOT NULL CHECK (marking IN ('auto', 'self')),
  answered_at timestamptz NOT NULL,
  CHECK (score_x2 >= 0 AND max_score_x2 >= 1 AND score_x2 <= max_score_x2)
);

CREATE INDEX IF NOT EXISTS learner_responses_user_answered_idx
  ON learner_responses (user_id, answered_at DESC);

CREATE INDEX IF NOT EXISTS learner_responses_session_idx
  ON learner_responses (session_id);

CREATE TABLE IF NOT EXISTS learner_topic_progress (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  node_id uuid NOT NULL,
  completed_at timestamptz NOT NULL,
  removed_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, node_id)
);
