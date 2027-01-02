import { defineConfig } from "blume";
import { orama } from "blume/search";

export default defineConfig({
  title: "Claude Library",
  description:
    "Personal Claude Code reference — commands, skills, keyboard shortcuts, and best practices.",

  content: {
    root: "content",
  },

  i18n: {
    defaultLocale: "en",
    locales: [
      { code: "en", label: "English" },
      { code: "bg", label: "Български" },
    ],
  },

  deployment: {
    site: "https://claude.ventsislavnikolov.com",
  },

  theme: {
    accent: "purple",
    radius: "md",
    mode: "dark",
  },

  search: orama(),

  markdown: {
    code: {
      icons: true,
    },
  },
});
