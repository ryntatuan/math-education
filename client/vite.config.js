import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("framer-motion")) return "vendor-motion";
            if (id.includes("@supabase")) return "vendor-supabase";
            if (id.includes("lucide-react")) return "vendor-lucide";
            if (
              id.includes("react-dom") ||
              id.includes("react-router") ||
              id.includes("/react/")
            )
              return "vendor-react";
          }
          if (id.includes("/src/data/grade1")) return "curriculum-g1";
          if (id.includes("/src/data/grade2")) return "curriculum-g2";
          if (id.includes("/src/data/grade3")) return "curriculum-g3";
          if (id.includes("/src/data/grade4")) return "curriculum-g4";
          if (id.includes("/src/data/grade5")) return "curriculum-g5";
        },
      },
    },
  },
  // Port cố định để không tranh chấp với Admin Portal (admin/ chạy ở 5174).
  // Không dùng strictPort: nếu 5173 bận thì Vite tự nhảy port thay vì báo lỗi.
  server: { port: 5173 },
  plugins: [
    react(),
    {
      name: "tts-proxy-middleware",
      configureServer(server) {
        server.middlewares.use("/api/tts", async (req, res) => {
          try {
            const parsedUrl = new URL(req.url, "http://localhost");
            const text = parsedUrl.searchParams.get("q") || "";
            if (!text) {
              res.statusCode = 400;
              return res.end("Missing text q");
            }
            const googleUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&q=${encodeURIComponent(text)}`;
            const upstream = await fetch(googleUrl, {
              headers: {
                "User-Agent":
                  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
              },
            });
            if (!upstream.ok) {
              res.statusCode = upstream.status;
              return res.end(`Google TTS error: ${upstream.status}`);
            }
            res.setHeader("Content-Type", "audio/mpeg");
            res.setHeader("Cache-Control", "public, max-age=86400");
            res.setHeader("Access-Control-Allow-Origin", "*");
            const arrayBuffer = await upstream.arrayBuffer();
            res.end(Buffer.from(arrayBuffer));
          } catch (e) {
            res.statusCode = 500;
            res.end(`Server error: ${e.message}`);
          }
        });
      },
    },
  ],
});
