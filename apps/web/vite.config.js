import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { journal } from "./journal.js";
import { seoPages } from "./seo-pages.js";

/**
 * Content-Security-Policy: what the browser is allowed to load or send.
 * Only our own scripts run; fonts come from Google Fonts; the contact form may only post
 * to FormSubmit, which e-mails it to us. Added to the built page (dev mode needs inline scripts, so it is left out
 * there). The same policy, plus frame-ancestors (which only works as a header), is in
 * public/_headers, vercel.json and public/.htaccess for the host.
 */
export const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "connect-src 'self' https://formsubmit.co",
  "form-action 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityMeta = {
  name: "tdp-security-meta",
  apply: "build",
  transformIndexHtml() {
    return [
      {
        tag: "meta",
        attrs: { "http-equiv": "Content-Security-Policy", content: CSP },
        injectTo: "head-prepend",
      },
      {
        tag: "meta",
        attrs: { name: "referrer", content: "strict-origin-when-cross-origin" },
        injectTo: "head",
      },
    ];
  },
};

// base "./" so the production build also works when opened from disk or a sub-folder.
export default defineConfig({
  base: "./",
  define: { __SITE_URL__: JSON.stringify(process.env.SITE_URL || "") },
  plugins: [react(), journal, securityMeta, seoPages],
  server: { port: 5173, open: false },
  build: { outDir: "dist", assetsInlineLimit: 0, sourcemap: false },
});
