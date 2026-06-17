import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type UserConfig } from "vite";

const config: UserConfig & {
  test: {
    globals: boolean;
    environment: string;
    setupFiles: string;
    css: boolean;
    exclude: string[];
  };
} = {
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "@electron": path.resolve(__dirname, "electron"),
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    strictPort: true,
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./vitest.setup.ts",
    css: true,
    exclude: ["node_modules/**", "dist/**", "dist-electron/**", "release/**", "tests/e2e/**", "tests/performance/**"],
  },
};

export default defineConfig(config);
