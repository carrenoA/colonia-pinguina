import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";
import path from "node:path";

// Evaluación con los modelos reales: lee la clave del .env y escribe en BITACORA.md.
export default defineConfig({
  test: {
    environment: "node",
    include: ["evaluacion/evaluar.ts"],
    env: loadEnv("development", process.cwd(), "OPENROUTER_"),
    testTimeout: 15 * 60_000,
    disableConsoleIntercept: true,
  },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
