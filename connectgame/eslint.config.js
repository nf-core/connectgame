import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(js.configs.recommended, tseslint.configs.recommended, {
    languageOptions: {
        globals: globals.browser,
    },
    plugins: {
        'simple-import-sort': simpleImportSort,
    },
    rules: {
        '@typescript-eslint/no-explicit-any': 'off',
    },
});
