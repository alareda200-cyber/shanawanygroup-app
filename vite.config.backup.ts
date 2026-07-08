// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
//
// DEPLOYMENT TARGET CHANGE (Firebase Hosting + Cloud Run):
// Nitro has no built-in Firebase preset. Overriding the default "cloudflare"
// target with "node" produces a portable Node.js server — the correct,
// standard artifact to containerize and deploy to Cloud Run, fronted by
// Firebase Hosting rewrites. This preserves every server-side feature
// (User Management, Audit Log IP capture, service-role operations) exactly
// as-is; nothing about the application code changes, only where the
// resulting server binary is meant to run.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    // @ts-expect-error - nitro option is injected by the base config's own
    // plugin at a different type layer than defineConfig's public surface;
    // this mirrors how the base config already sets its own nitro options.
    nitro: { preset: "node" },
  },
});
