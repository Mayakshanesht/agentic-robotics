import { defineConfig, type Connect, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/** Locally, every page below /de uses the German entry, as the rewrites in vercel.json do online. */
const germanPages = (): Plugin => {
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    if (/^\/de(\/[^.]*)?(\?.*)?$/.test(req.url ?? "")) req.url = "/de/index.html";
    next();
  };
  return {
    name: "german-pages",
    configureServer: (server) => void server.middlewares.use(rewrite),
    configurePreviewServer: (server) => void server.middlewares.use(rewrite),
  };
};

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "127.0.0.1",
    port: 8080,
    cors: false,
    fs: {
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/private-media/**"],
    },
  },
  plugins: [react({ jsxImportSource: "@/i18n" }), germanPages()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        de: path.resolve(__dirname, "de/index.html"),
      },
    },
  },
});
