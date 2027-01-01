// https://v3.nuxtjs.org/api/configuration/nuxt.config

// export default defineNuxtConfig({
//     css: ['~/assets/css/tailwind.css', '~/Layouts/global.css'],
//     modules: [
//       '@nuxtjs/tailwindcss'
//     ],
//     nitro: {
//       preset: 'netlify'
//     }
//   });

export default defineNuxtConfig({
  css: [
    "~/assets/css/tailwind.css",
    "~/Layouts/global.css"
  ],
  modules: ["@nuxtjs/tailwindcss", "nuxt-icon"],
  ssr: false,
  plugins: [{ src: "@/plugins/aos", ssr: false, mode: "client" }]
});

// export default {
//   vite: {
//     optimizeDeps: {
//       include: [
//         // 'vue-google-maps-community-fork',
//         "fast-deep-equal",
//       ],
//     },
//   },
//   css: [
//     "~/assets/css/tailwind.css",
//     "~/Layouts/global.css"
//   ],
//   modules: ["@nuxtjs/tailwindcss", "nuxt-icon"],
//   target: "static",
//   router: {
//     base: "/Coinpad/",
//   },
//   plugins: [{ src: "@/plugins/aos", ssr: false, mode: "client" }],
// };