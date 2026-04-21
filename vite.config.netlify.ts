import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import path from "node:path";

// Standalone Vite config for building a static SPA for Netlify.
// This config does NOT use @lovable.dev/vite-tanstack-config (which enables
// SSR + Cloudflare Workers). Use: `npm run build:netlify`.
export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
      routesDirectory: "src/routes",
      generatedRouteTree: "src/routeTree.gen.ts",
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist-netlify",
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, "index.netlify.html"),
    },
  },
});
