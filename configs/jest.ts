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
      plugins: ['jest'],
      env: {
        jest: true,
      },
      rules: {
        'jest/consistent-test-it': ['error', { fn: 'test' }],
        'jest/expect-expect': 'error',
        'jest/no-alias-methods': 'error',
        'jest/no-commented-out-tests': 'error',
        'jest/no-conditional-expect': 'error',
        'jest/no-deprecated-functions': 'error',
        'jest/no-disabled-tests': 'error',
        'jest/no-done-callback': 'error',
        'jest/no-duplicate-hooks': 'error',
        'jest/no-export': 'error',
        'jest/no-focused-tests': 'error',
        'jest/no-identical-title': 'error',
        'jest/no-interpolation-in-snapshots': 'error',
        'jest/no-jasmine-globals': 'error',
        'jest/no-mocks-import': 'error',
        'jest/no-standalone-expect': 'error',
        'jest/no-test-prefixes': 'error',
        'jest/no-test-return-statement': 'error',
        'jest/prefer-to-be': 'error',
        'jest/prefer-todo': 'error',
        'jest/require-to-throw-message': 'error',
        'jest/valid-describe-callback': 'error',
        'jest/valid-expect': 'error',
        'jest/valid-title': 'error',
      },
    },
    {
      files: [
        '**/jest.setup.{js,jsx,ts,mts,tsx}',
        '**/jest-setup.{js,jsx,ts,mts,tsx}',
        '**/jest/setup.{js,jsx,ts,mts,tsx}',
        '**/jest/setup.*.{js,jsx,ts,mts,tsx}',
      ],
      env: {
        jest: true,
      },
    },
  ] satisfies OxlintOverride[],
});
