import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import legacy from "@vitejs/plugin-legacy";

export default defineConfig({
  plugins: [
    react(),
    legacy({
      targets: ["defaults", "safari >= 11", "ios >= 11", "chrome >= 61", "firefox >= 60", "samsung >= 8"],
    }),
  ],
  base: "./",
});
