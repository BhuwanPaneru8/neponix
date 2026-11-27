import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // Global setup runs in this process, so expose the URL here as well as to test workers.
  if (env.TEST_DATABASE_URL) process.env.TEST_DATABASE_URL = env.TEST_DATABASE_URL;
  return {
    test: {
      include: ["test/**/*.test.ts"],
      environment: "node",
      env: { TEST_DATABASE_URL: env.TEST_DATABASE_URL ?? "" },
      globalSetup: ["test/support/global-setup.ts"],
      // Integration tests share one database, so test files run one at a time.
      fileParallelism: false,
    },
  };
});
