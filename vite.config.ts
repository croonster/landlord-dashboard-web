import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // One copy of each, even when the shared store package is linked locally.
  resolve: { dedupe: ["react", "react-dom", "react-redux", "@reduxjs/toolkit"] },
  test: { environment: "jsdom" },
});
