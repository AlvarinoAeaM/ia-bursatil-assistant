import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  server: {
    host: true, // Permite acceso LAN sin romper localhost
    port: 8080, // Puerto fijo
    strictPort: true, // No cambia de puerto
    open: true, // Abre navegador automáticamente
  },
  plugins: [
    react(),
    // Evita que el plugin modifique archivos fuera de src/
    mode === "development" && componentTagger({
      include: ["src/**/*.{tsx,jsx}"],
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
