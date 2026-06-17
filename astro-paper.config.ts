import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "http://localhost:4321",
    title: "kwokbyte's Blog",
    description: "基于 AstroPaper 的个人博客",
    author: "kwokbyte",
    profile: "https://github.com/kwokbyte",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
  },
  socials: [
    { name: "github",   url: "https://github.com/kwokbyte" },
    { name: "mail",     url: "mailto:cherrypicker404@gmail.com" },
  ],
  shareLinks: [
    { name: "mail", url: "mailto:?subject=分享文章&body=" },
  ],
});