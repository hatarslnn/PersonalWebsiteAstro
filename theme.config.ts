import type { ThemeConfig } from './types/theme-config.d.ts';

// language files from ./src/i18n
// The `with { type: 'json' }` import attribute is required so this file can also be
// imported from a plain ESM context (e.g. `ec.config.mjs`, which Node loads directly).
import enStrings from './src/i18n/en.json' with { type: 'json' };

export const themeConfig: ThemeConfig = {
  // `import.meta.env?.` is guarded because this file is also imported from `ec.config.mjs`,
  // which Node loads as plain ESM where `import.meta.env` is not defined (only Vite injects it).
  site: import.meta.env?.SITE_OVERRIDE || 'https://astro-stardrive.com',
  primaryColor: '#f26430', // mind to also update the Tailwind config if you change this!
  themeColor: '#50168a',
  generateWebmanifest: true,
  name: 'Hasan Ata Arslan',
  shortName: 'Ata',
  darkMode: true,
  robots: import.meta.env?.ROBOTS || 'index, follow',
  xHandle: 'example',

  // Structured data
  author: {
    type: 'Person',
    name: 'Hasan Ata Arslan',
    url: 'https://en.wikipedia.org/wiki/John_Doe',
    image: '',
  },
  publisher: {
    type: 'Organization',
    name: 'Hasan Ata Arslan',
    url: 'https://en.wikipedia.org/wiki/Acme_Corporation',
    image: '',
  },

  // I18n
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    languages: { en: 'English' },
    languageModules: { en: enStrings },
    translatedStructuredData: {
      de: {
        author: {
          name: 'Max Mustermann',
          url: 'https://de.wikipedia.org/wiki/Mustermann#Max_Mustermann',
        },
        publisher: {
          name: 'ACME',
          url: 'https://de.wikipedia.org/wiki/ACME',
        },
      },
    },
  },

  // md(x) code block rendering
  expressiveCodeThemes: {
    light: 'min-light',
    dark: 'min-dark',
  },

  // content/article settings
  articles: {
    imageFallback: true,
    gridView: true,
    textOverImage: false,
    categories: true, // if set false, make sure to also remove category directories under /pages
    tags: true, // if set false, make sure to also remove tag directories under /pages
    entriesPerPage: 4,
    tocMaxDepth: 3,
    defaults: {
      author: {
        name: 'Jane Doe',
        url: 'https://en.wikipedia.org/wiki/Jane_Doe_(disambiguation)',
      },
    },
    social: {
      // default values - can be overridden at the Single component level
      xHandle: 'example', // to be added as "via @handle" in the tweet
      buttons: {
        email: true,
        facebook: true,
        hackernews: true,
        linkedin: true,
        pinterest: false,
        reddit: true,
        telegram: false,
        x: true,
        whatsapp: false,
      },
      buttonsSmallScreen: {
        email: true,
        facebook: true,
        hackernews: false,
        linkedin: true,
        pinterest: false,
        reddit: true,
        telegram: true,
        x: true,
        whatsapp: true,
      },
    },
  },

  // promotion settings
  promotions: {
    newsletterSignup: false,
    footerBanner: false,
    navAd: false,
    topBanner: false,
    heroChip: false,
  },

  // for the purpose of this demo, we render intergration options on-demand instead of prerendering them.
  onDemandRenderedCollections: [],

  // you can also dynamically integrate events from your Add to Calendar PRO account (https://add-to-calendar-pro.com/), having your API key set as environment variable ADD_TO_CALENDAR_PRO_API_KEY.
  dynamicEvents: {
    pullFromAddToCalendarPro: false,
    filterBy: {
      from: '',
      to: '',
      group: '',
    },
  },

  // LLM and coding assistant settings
  llms: {
    autoGeneration: true,
    intro: 'Personal portfolio of Hasan Ata Arslan, a student researcher, robotics leader, and software developer.',
    excludePagesPattern: [],
    includePages: [],
    addArticles: 'selected',
    addEvents: 'none',
    addFAQ: 'none',
  },

  askAiTrigger: "Learn about Hasan Ata Arslan's projects, research, robotics work, and interests.",
};
