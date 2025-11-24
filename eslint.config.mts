import antfu from '@antfu/eslint-config'

export default antfu(
  {
    react: true,
    nextjs: {
      overrides: {
        'next/no-html-link-for-pages': 'off',
      },
    },
    pnpm: true,
    jsonc: true,
    vue: false,
    yaml: true,
    gitignore: true,
    markdown: true,
    formatters: {
      css: true,
      html: true,
      markdown: true,
    },
  },
)
