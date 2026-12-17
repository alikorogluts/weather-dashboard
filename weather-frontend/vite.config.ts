import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";

const key = path.resolve(__dirname, '.certs/key.pem')
const cert = path.resolve(__dirname, '.certs/cert.pem')

export default defineConfig({
  plugins: [react()],
  server: {
    https: fs.existsSync(key) && fs.existsSync(cert)
      ? { key: fs.readFileSync(key), cert: fs.readFileSync(cert) }
      : undefined,
    strictPort: true,
    host: "localhost",
    port: 5173,
  },
});