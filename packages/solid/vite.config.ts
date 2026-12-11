import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

export default defineConfig(({ mode }) => {
  const server = mode === "server";

  return {
    plugins: [
      solid({
        solid: { generate: server ? "ssr" : "dom", hydratable: true },
      }),
    ],
    build: {
      target: "es2022",
      minify: false,
      sourcemap: true,
      emptyOutDir: !server,
      lib: {
        entry: "src/index.ts",
        formats: ["es"],
        fileName: () => (server ? "server.js" : "index.js"),
      },
      rollupOptions: {
        external: [
          /^solid-js(\/|$)/,
          /^@ark-ui\/solid(\/|$)/,
          "@rinci-labs/styles",
        ],
      },
    },
  };
});
