import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    https: false,
    proxy: {
      "/events": "http://localhost:3000",
      "/clubs": "http://localhost:3000",
    },
  },
});