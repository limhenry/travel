import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-07',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  nitro: {
    cloudflare: {
      nodeCompat: false,
    },
  },
  app: {
    head: {
      title: 'Henry\'s Travel Achievements',
      htmlAttrs: {
        lang: 'en'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { key: 'description', name: 'description', content: '' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ],
      bodyAttrs: {
        class: 'transition dark:bg-gray-900 dark:text-gray-50'
      },
      script: [
        {
          key: 'theme',
          innerHTML: `
            if (typeof theme === 'undefined') {
              if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark')
              } else {
                document.documentElement.classList.remove('dark')
              }
            }
          `,
          type: 'text/javascript',
        },
        {
          key: 'speculationrules',
          innerHTML: `
            {
              "prerender": [{
                "where": {
                  "href_matches": "/*"
                },
                "eagerness": "moderate"
              }]
            }
          `,
          type: 'speculationrules',
        }
      ],
    }
  }
})
