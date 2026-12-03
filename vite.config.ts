// Shared fmt/lint for the workspace: `vp check` ignores these blocks in package configs.
import solidV2 from "eslint-plugin-solid/configs/v2";
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["**/dist/**", "**/file-routes.d.ts", "**/*.gen.*"],
  },
  lint: {
    ignorePatterns: ["**/dist/**", "**/*.gen.*"],
    jsPlugins: ["eslint-plugin-solid", { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    settings: solidV2.settings,
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    overrides: [
      {
        // Add new Solid packages here.
        files: ["apps/web/**", "packages/ui/**"],
        rules: solidV2.rules,
      },
      {
        // False positive on testing-library's `const { getByRole } = render(...)`.
        files: ["**/*.test.tsx", "**/*.test.ts"],
        rules: { "typescript/unbound-method": "off" },
      },
    ],
  },
  run: {
    cache: true,
  },
  staged: {
    "*": "vp check --fix",
  },
});
