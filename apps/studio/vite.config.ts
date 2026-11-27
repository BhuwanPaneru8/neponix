import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/v1": "http://localhost:4010" } },
  test: { environment: "jsdom", include: ["src/**/*.test.{ts,tsx}"] },
});
