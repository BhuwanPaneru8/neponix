/** End-to-end tests use their own database and ports, so they never touch development data. */
export const e2eDatabaseUrl =
  process.env.E2E_DATABASE_URL ?? process.env.TEST_DATABASE_URL ?? "postgres://localhost:5432/elearning_test";
export const API_PORT = 4110;
export const STUDENT_PORT = 5283;
