import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // I browser che leggono light-dark() senza traduzioni (da maggio 2024): così il CSS pubblicato resta
    // quello scritto. Nei browser più vecchi i token non valgono e restano i colori di sistema, chiari o scuri.
    cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"],
  },
});
