import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Le build React est généré dans client/build (servi par Express sur Azure)
// En développement, /api est redirigé vers le serveur Express local.
export default defineConfig({
  plugins: [react()],
  build: { outDir: "build" },
  server: {
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
