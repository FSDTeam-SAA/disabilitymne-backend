import js from "@eslint/js";
import globals from "globals";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "no-console": "off",
    },
  },
];
