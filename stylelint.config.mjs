/** @type {import('stylelint').Config} */
export default {
  extends: [
    'stylelint-config-standard',
    '@dreamsicle.io/stylelint-config-tailwindcss',
    'stylelint-config-recess-order',
  ],
  overrides: [
    {
      files: ['*.scss', '**/*.scss'],
      customSyntax: 'postcss-scss',
      extends: ['stylelint-config-standard-scss'],
      rules: {},
    },
    {
      files: ['*.html', '**/*.html'],
      customSyntax: 'postcss-html',
      extends: ['stylelint-config-standard'],
      rules: {},
    },
  ],
  rules: {},
  ignoreFiles: ['**/*.js', '**/*.ts', '**/*.jsx', '**/*.tsx', '**/*.md', '**/*.json', '**/*.yaml', '**/*.xml', '**/*.d.ts'],
}
