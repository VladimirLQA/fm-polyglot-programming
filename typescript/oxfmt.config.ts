import { defineConfig } from 'oxfmt';

export const ignorePatterns: string[] = ['**/node_modules/**', '**/dist/**', '**/CHANGELOG.md'];

export default defineConfig({
    printWidth: 120,
    semi: true,
    insertFinalNewline: true,
    tabWidth: 4,
    singleQuote: true,
    sortPackageJson: false,
    ignorePatterns,
});
