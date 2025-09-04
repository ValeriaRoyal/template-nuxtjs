export default defineNuxtConfig({
  devtools: { enabled: true },
  
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxt/image',
    '@nuxt/eslint'
  ],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Nuxt Template Pro',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Template Nuxt.js profissional com melhores práticas' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  runtimeConfig: {
    apiSecret: '',
    public: {
      apiBase: '/api'
    }
  },

  typescript: {
    typeCheck: true
  },

  eslint: {
    config: {
      stylistic: true
    }
  },

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.js'
  },

  image: {
    quality: 80,
    format: ['webp']
  }
})
