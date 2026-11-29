/// <reference types="node" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// The API the dev server forwards /v1 to; override it to point at another local API.
const api = process.env.API_PROXY_TARGET ?? "http://localhost:4010";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/v1": api } },
  test: { environment: "jsdom", include: ["src/**/*.test.{ts,tsx}"] },
});
