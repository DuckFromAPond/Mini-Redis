import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

// points @/ to ./src parent dir  
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});