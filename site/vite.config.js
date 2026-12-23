// free signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  server: {
    port: 5174,
  },
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        zh: "zh.html",
        en: "en.html",
      },
    },
  },
});
