import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { copyFileSync, mkdirSync, existsSync } from "fs";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    strictPort: true,
    allowedHosts: [
      "aincuru.com",
      "www.aincuru.com",
      "n8n.aincuru.com",
      ".aincuru.com",
      "localhost",
    ],
    proxy: {
      '/n8n': {
        target: 'http://127.0.0.1:5678',
        changeOrigin: true,
        ws: true,
        rewrite: (path) => path.replace(/^\/n8n/, '') || '/',
        configure: (proxy) => {
          proxy.on('error', (err, _req, _res) => {
            // Prevent Node from crashing on aborted requests or socket hang ups
            console.warn('[vite proxy warning]:', err.message);
          });
        },
      },
    },
  },
  plugins: [
    react(),
    {
      name: 'copy-zohoverify',
      closeBundle() {
        const destDir = path.resolve(__dirname, 'dist/zohoverify');
        if (!existsSync(destDir)) {
          mkdirSync(destDir, { recursive: true });
        }
        copyFileSync(
          path.resolve(__dirname, 'zohoverify/verifyforzoho.html'),
          path.resolve(__dirname, 'dist/zohoverify/verifyforzoho.html')
        );
      }
    }
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
