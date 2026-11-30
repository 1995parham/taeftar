export default defineNuxtConfig({
  compatibilityDate: "2026-11-30",
  ssr: false,

  app: {
    baseURL: "/taeftar/",
    head: {
      htmlAttrs: { lang: "fa", dir: "rtl" },
      title: "تا افطار",
      meta: [
        { name: "description", content: "چقدر مونده تا افطار و سحر، به وقت شهر شما" },
        { name: "theme-color", content: "#333334" },
      ],
      link: [{ rel: "icon", type: "image/png", href: "/taeftar/icon.png" }],
    },
  },

  css: ["~/assets/css/main.css"],

  typescript: {
    strict: true,
    appTsConfig: { include: ["../test/**/*"] },
  },
});
