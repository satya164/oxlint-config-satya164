import { defineConfig, type OxlintConfig, type OxlintOverride } from 'oxlint';

export default defineConfig<OxlintConfig>({
  categories: {
    correctness: 'error',
  },
  overrides: [
    {
      files: [
        '**/*.{spec,test}.{js,jsx,ts,mts,tsx}',
        '**/__tests__/**/*.{js,jsx,ts,mts,tsx}',
      ],
      plugins: ['vitest'],
      rules: {
        'vitest/consistent-test-it': ['error', { fn: 'test' }],
        'vitest/expect-expect': 'error',
        'vitest/no-commented-out-tests': 'error',
        'vitest/no-disabled-tests': 'error',
        'vitest/no-duplicate-hooks': 'error',
        'vitest/no-identical-title': 'error',
        'vitest/no-import-node-test': 'error',
        'vitest/no-interpolation-in-snapshots': 'error',
        'vitest/no-mocks-import': 'error',
        'vitest/no-test-prefixes': 'error',
        'vitest/no-test-return-statement': 'error',
        'vitest/prefer-to-be': 'error',
        'vitest/prefer-todo': 'error',
        'vitest/require-local-test-context-for-concurrent-snapshots': 'error',
        'vitest/require-to-throw-message': 'error',
        'vitest/valid-describe-callback': 'error',
        'vitest/valid-expect': 'error',
      },
    },
  ] satisfies OxlintOverride[],
});
