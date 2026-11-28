import { defineConfig, devices } from "@playwright/test";
import { API_PORT, e2eDatabaseUrl, STUDENT_PORT } from "./env.js";

/**
 * End-to-end tests of the student app: the production build (bundle, service worker) served by
 * `vite preview`, against a real API and database, on an emulated mid-range Android phone.
 */
export default defineConfig({
  testDir: ".",
  globalSetup: "./global-setup.ts",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    ...devices["Pixel 7"],
    baseURL: `http://localhost:${STUDENT_PORT}`,
    trace: "retain-on-failure",
    locale: "ne-NP",
  },
  webServer: [
    {
      command: "npx tsx --env-file-if-exists=.env src/server.ts",
      cwd: "../apps/api",
      port: API_PORT,
      reuseExistingServer: false,
      env: {
        DATABASE_URL: e2eDatabaseUrl,
        PORT: String(API_PORT),
        CORS_ORIGINS: `http://localhost:${STUDENT_PORT}`,
        LOG_LEVEL: "warn",
        NODE_ENV: "development",
      },
    },
    {
      command: `npx vite preview --port ${STUDENT_PORT} --strictPort`,
      cwd: "../apps/student",
      port: STUDENT_PORT,
      reuseExistingServer: false,
      env: { API_PROXY_TARGET: `http://localhost:${API_PORT}` },
    },
  ],
});
