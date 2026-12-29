import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// The legacy React app is preserved untouched in legacy/ while the SvelteKit
// anniversary edition is reviewed under /test. It reads the shared Supabase
// project credentials from the repository root .env file.
export default defineConfig({
  envDir: path.resolve(__dirname, ".."),
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
