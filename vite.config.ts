import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  build: { license: true },
  plugins: [react()],
  base: "./",
});
