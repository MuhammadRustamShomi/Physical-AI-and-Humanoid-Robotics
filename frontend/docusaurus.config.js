// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Backend root URL without a trailing slash or /api/v1 ('' = not configured)
const BACKEND_ROOT = (
  process.env.CHATBOT_API_URL ||
  (process.env.API_BASE_URL || '').replace(/\/api\/v1\/?$/, '')
).replace(/\/+$/, '');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'Bridge the gap between digital intelligence and physical embodiment',
  favicon: 'img/favicon.ico',

  url: 'https://physical-ai-textbook.vercel.app',
  baseUrl: '/',

  organizationName: 'physical-ai',
  projectName: 'textbook',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Backend address, read at build time (chatbot, sign-in, personalize, translate).
  // Set CHATBOT_API_URL in Vercel (Project > Settings > Environment Variables),
  // e.g. https://<user>-<space>.hf.space  (no trailing slash, no /api/v1).
  // The older API_BASE_URL (ending in /api/v1) is still accepted.
  // Left empty, localhost:8000 is used only when the site itself runs on
  // localhost (npm start); a deployed site shows an "offline" note instead.
  customFields: {
    chatApiUrl: BACKEND_ROOT,
    apiBaseUrl: BACKEND_ROOT ? `${BACKEND_ROOT}/api/v1` : '',
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        docsRouteBasePath: '/docs',
        indexBlog: false,
        searchBarShortcut: true,
        searchBarShortcutHint: true,
      }),
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          // Disabled for Vercel deployment (no git history in build environment)
          showLastUpdateTime: false,
          showLastUpdateAuthor: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css',
      type: 'text/css',
      integrity: 'sha384-n8MVd4RsNIU0tAv4ct0nTaAbDJwPJzDEaqSD1odI+WdtXRGWt2kTvGFasHpSy3SV',
      crossorigin: 'anonymous',
    },
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.jpg',
      navbar: {
        title: 'Physical AI Textbook',
        logo: {
          alt: 'Physical AI Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'curriculumSidebar',
            position: 'left',
            label: 'Curriculum',
          },
          {
            href: 'https://github.com/MuhammadRustamShomi/Physical-AI-and-Humanoid-Robotics',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Curriculum',
            items: [
              {
                label: 'Physical AI Foundations',
                to: '/docs/mod-1-physical-ai/intro',
              },
              {
                label: 'ROS 2 Nervous System',
                to: '/docs/mod-2-ros2/intro',
              },
            ],
          },
          {
            title: 'Resources',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/MuhammadRustamShomi/Physical-AI-and-Humanoid-Robotics',
              },
            ],
          },
        ],
        copyright: `Copyright ${new Date().getFullYear()} Physical AI & Humanoid Robotics. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['python', 'cpp', 'yaml', 'bash', 'json'],
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
    }),
};

export default config;
