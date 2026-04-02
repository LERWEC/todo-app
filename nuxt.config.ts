export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
  ],
  colorMode: {
    preference: 'light',
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
