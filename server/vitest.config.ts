import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    setupFiles: ["./tests/loadEnv.ts", "./tests/setup.ts"],
    environment: "node",
    fileParallelism: false,
  },
});
