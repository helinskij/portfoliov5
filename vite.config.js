import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Strict CSP for production builds only (dev needs Vite's inline HMR
// scripts). GitHub Pages can't set headers, so it ships as a meta tag.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'", // inline style attributes
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://formspree.io",
  'frame-src https://tryhackme.com https://helinskij.github.io',
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://formspree.io",
].join('; ')

function cspPlugin() {
  return {
    name: 'inject-csp',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
          injectTo: 'head-prepend',
        },
      ]
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cspPlugin()],
  // Listen on all interfaces (IPv4 + IPv6) so localhost/127.0.0.1 always
  // works, and the site is reachable from other devices on the LAN.
  server: { host: true },
  preview: { host: true },
})
