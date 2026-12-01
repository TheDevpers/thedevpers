import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" so the production build also works when opened from disk or a sub-folder.
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { port: 5173, open: false },
  build: { outDir: "dist", assetsInlineLimit: 0, sourcemap: false },
});
