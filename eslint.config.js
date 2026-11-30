import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import tseslint from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  // build output and the static legacy portfolio files
  globalIgnores(["dist", "public"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    rules: {
      // route modules export their loader/action next to the component
      "react-refresh/only-export-components": [
        "warn",
        {
          allowExportNames: [
            "archiveLoader",
            "archiveType",
            "demoUrl",
            "contactAction",
            "validateContact",
          ],
        },
      ],
    },
  },
])
