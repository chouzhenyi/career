import type { Plugin } from "vite";
import fs from "fs";
import path from "path";

export function videoListPlugin(): Plugin {
  const videosDir = path.resolve(__dirname, "public/videos");

  return {
    name: "vite-plugin-video-list",
    configureServer(server) {
      server.middlewares.use("/api/videos", (_req, res) => {
        try {
          const files = fs.readdirSync(videosDir);
          const videoFiles = files
            .filter((f) => /\.(mp4|webm|ogg|mov)$/i.test(f))
            .map((f) => {
              const stat = fs.statSync(path.join(videosDir, f));
              return {
                name: f.replace(/\.[^.]+$/, ""),
                filename: f,
                path: `/videos/${f}`,
                size: stat.size,
                lastModified: stat.mtimeMs,
              };
            });
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ videos: videoFiles, total: videoFiles.length }));
        } catch (err: any) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: err.message }));
        }
      });
    },
  };
}
