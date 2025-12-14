export default defineNuxtConfig({
  srcDir: "app/",
  modules: ["@nuxt/content", "@nuxtjs/tailwindcss"],
  css: ["@/assets/css/tailwind.css"],
  nitro: {
    preset: "vercel",
  },
});
