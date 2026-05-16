import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { videoListPlugin } from "./vite-plugin-video-list";

export default defineConfig({
  plugins: [react(), videoListPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    port: 16166,
    strictPort: true,
    open: true,
    cors: true,
  },
});
