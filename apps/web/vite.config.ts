import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  // Lazy so lint/fmt/check don't load the plugin packages.
  plugins: lazyPlugins(async () => {
    const [{ default: solid }, { fileRoutes }, { default: tailwindcss }] = await Promise.all([
      import("@solidjs/vite-plugin"),
      import("filesystem-routing/vite"),
      import("@tailwindcss/vite"),
    ]);
    return [
      // `ssr: true` for streaming SSR — see README "Rendering modes".
      solid({ start: true, extensions: [".jsx", ".tsx"], diagnostics: true }),
      fileRoutes({ types: true }),
      tailwindcss(),
    ];
  }),
  server: { port: 3000 },
  // Vite DevTools: `vp run web#dev:devtools`, then open /__devtools/.
  devtools: process.env.DEVTOOLS ? { apply: "serve" } : false,
  build: { target: "esnext", assetsInlineLimit: 0 },
});
