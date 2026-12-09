import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Require rel="noreferrer" (which implies noopener) on new-tab links,
    // including next/link's <Link>.
    settings: { linkComponents: ["Link"] },
    rules: { "react/jsx-no-target-blank": "error" },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
