import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage', '.remember'] },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        // Typed linting on TypeScript 7 (the `@typescript/native` alias).
        projectService: { EXPERIMENTAL_backend: 'tsgo' },
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  { files: ['*.mjs', 'scripts/*.mjs'], ...tseslint.configs.disableTypeChecked },
);
