import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("@clerk/")) return "vendor-clerk";
          if (id.includes("@supabase/")) return "vendor-supabase";
          if (id.includes("framer-motion") || id.includes("/motion/") || id.includes("motion-dom") || id.includes("motion-utils")) {
            return "vendor-motion";
          }
          if (id.includes("lucide-react")) return "vendor-icons";
          if (id.includes("react-router") || id.includes("/react-dom/") || id.includes("/react/")) {
            return "vendor-react";
          }
        },
      },
    },
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
  },
});
