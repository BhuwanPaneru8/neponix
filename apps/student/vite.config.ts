import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// The API the dev and preview servers forward /v1 to. End-to-end tests point it at their own API.
const api = process.env.API_PROXY_TARGET ?? "http://localhost:4010";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/v1": api } },
  preview: { proxy: { "/v1": api } },
  test: { environment: "jsdom", include: ["src/**/*.test.{ts,tsx}"] },
});
