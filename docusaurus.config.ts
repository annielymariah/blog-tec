import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Anniely Mariah - Blog Técnico',
  tagline: 'Blog de tecnologia',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://annielymariah.github.io',
  baseUrl: '/blog-tec/',

  organizationName: 'annielymariah',
  projectName: 'blog-tec',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: {
          routeBasePath: '/',
          showReadingTime: true,
          blogTitle: 'Blog',
          blogDescription: 'Blog de tecnologia',
          blogSidebarTitle: 'Arquivo',
          blogSidebarCount: 'ALL',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'Anniely Mariah',
      items: [
        {to: '/sobre', label: 'Sobre', position: 'left'},
        // {to: '/tags', label: 'Tags', position: 'left'},
        // {to: '/archive', label: 'Arquivo', position: 'left'},
        {
          href: 'https://github.com/annielymariah',
          label: 'GitHub',
          position: 'right',
          className: 'navbar-icon-link header-github-link',
          'aria-label': 'GitHub',
        },
        {
          href: 'https://linkedin.com/in/annielymariah',
          label: 'LinkedIn',
          position: 'right',
          className: 'navbar-icon-link header-linkedin-link',
          'aria-label': 'LinkedIn',
        },
        {
          href: 'mailto:annielyms.contato@gmail.com',
          label: 'Contato',
          position: 'right',
          className: 'navbar-icon-link header-mail-link',
          'aria-label': 'Contato por e-mail',
        },
        {
          type: 'custom-navbarSearch',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'light',
      copyright: `Copyright © ${new Date().getFullYear()} Anniely Mariah.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
