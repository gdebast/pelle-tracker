import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // IMPORTANT for Home Assistant ingress: the app is served from an unknown
  // sub-path, so every asset URL in index.html must be relative.
  base: "./",
  server: {
    // In dev, "api/..." is forwarded to the FastAPI server.
    proxy: { "/api": "http://localhost:8000" },
  },
});
