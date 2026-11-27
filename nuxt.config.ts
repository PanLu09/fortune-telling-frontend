// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: '玄学助手',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/icons/home.svg' },
      ]
    }
  },
  modules: ['nuxt-svgo', '@ant-design-vue/nuxt'],
  // Optional: Customize SVGO settings
  svgo: {
    autoImportPath: '~/public/icons',
  },
  runtimeConfig: {
    public: {
      fortuneApiBase: process.env.NUXT_PUBLIC_FORTUNE_API_BASE || 'http://localhost:8000',
      fortuneRagVariant: process.env.NUXT_PUBLIC_FORTUNE_RAG_VARIANT || 'hybrid',
      fortuneEnableMemory: process.env.NUXT_PUBLIC_FORTUNE_ENABLE_MEMORY || 'true',
    }
  },
  vite: {
    assetsInclude: ['**/*.ttf'], // Explicitly include TTF fonts
    // plugins: [svgLoader()],
    plugins: []
  },
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: [
    '~/assets/css/main.css',
    '~/assets/css/fonts.css'
  ],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
})
