// QuranEnc API docs - Starlight.
//
// Same layout as the HadeethEnc docs (hadeethenc-api-docs) and the Islamenc
// docs (Islamenc/api-docs): English is the default locale at the site root,
// Arabic under /ar/ with the same file names, so the language switcher maps
// page to page. The sidebar is declared here (labels translated inline) so the
// order is the reading order, not the alphabet.
//
// Published on GitHub Pages as a project site, under a base path. Pages link
// to each other as `/reference/...`; rehype-base-links and routeData.ts add
// the base at build. For a custom domain at its root, set SITE and BASE=/ (or
// change the defaults below); nothing else needs to change.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';
import rehypeBaseLinks from './src/plugins/rehype-base-links.mjs';

const t = (en, ar) => ({ label: en, translations: { ar } });

const site = process.env.SITE || 'https://abdullatifalshafei.github.io';
const base = process.env.BASE || '/Quran-Enc-Docs';
const docsUrl = site + base.replace(/\/$/, '');

export default defineConfig({
  site,
  base,
  markdown: {
    rehypePlugins: [[rehypeBaseLinks, { base }]],
  },
  integrations: [
    starlight({
      title: { en: 'QuranEnc API', ar: 'واجهة موسوعة القرآن الكريم البرمجية' },
      description:
        'Developer documentation for the QuranEnc API: reviewed translations of the meanings of the Noble Quran in dozens of languages, with the Arabic Uthmanic text, footnotes, sura names and per-aya audio, over a public JSON API.',
      // quranenc.com's logo (assets_2/img/nav/logo.svg) and its own white
      // version for dark backgrounds (assets_2/img/logo-white.svg). The logo
      // carries the name in both languages, so it replaces the title.
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        alt: 'QuranEnc.com - موسوعة القرآن الكريم',
        replacesTitle: true,
      },
      // quranenc.com's own favicon.
      favicon: '/favicon.ico',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ar: { label: 'العربية', lang: 'ar', dir: 'rtl' },
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
      },
      // Base path on the hero buttons, home-page titles, social cards and
      // JSON-LD (see src/routeData.ts and src/seo.ts).
      routeMiddleware: './src/routeData.ts',
      // "Last updated" on every page, from git: a freshness signal for search
      // engines and assistants (the deploy workflow checks out full history).
      lastUpdated: true,
      head: [
        { tag: 'meta', attrs: { name: 'theme-color', content: '#0b6fa3' } },
        // For AI assistants and agents: the docs as Markdown, and the API's
        // machine-readable description (RFC 8631 service-desc).
        { tag: 'link', attrs: { rel: 'alternate', type: 'text/plain', title: 'llms.txt', href: docsUrl + '/llms.txt' } },
        { tag: 'link', attrs: { rel: 'service-desc', type: 'application/openapi+json', href: docsUrl + '/openapi.json' } },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap',
          },
        },
      ],
      sidebar: [
        { ...t('Getting started', 'ابدأ من هنا'), slug: 'getting-started' },
        { ...t('Concepts', 'المفاهيم'), slug: 'concepts' },
        {
          ...t('Reference', 'المرجع'),
          items: [
            { ...t('Translations', 'الترجمات'), slug: 'reference/translations' },
            { ...t('Ayat', 'الآيات'), slug: 'reference/ayat' },
            { ...t('Sura names', 'أسماء السور'), slug: 'reference/sura-names' },
            { ...t('Audio', 'الملفات الصوتية'), slug: 'reference/audio' },
            { ...t('Notes', 'الملاحظات'), slug: 'reference/notes' },
            { ...t('OpenAPI', 'OpenAPI'), slug: 'reference/openapi' },
          ],
        },
        {
          ...t('Developer tools', 'أدوات المطورين'),
          items: [
            { ...t('Unified platform', 'المنصة الموحدة'), slug: 'tools/platform' },
            { ...t('SDK', 'حزمة SDK'), slug: 'tools/sdk' },
            { ...t('MCP', 'MCP'), slug: 'tools/mcp' },
          ],
        },
        { ...t('FAQ', 'الأسئلة الشائعة'), slug: 'faq' },
        { ...t('Usage guidance', 'إرشادات الاستخدام'), slug: 'usage' },
        { ...t('Changelog', 'سجل التغييرات'), slug: 'changelog' },
      ],
      // /llms.txt, /llms-full.txt and /llms-small.txt: the docs as Markdown
      // for assistants and agents, beside the OpenAPI file.
      plugins: [
        starlightLlmsTxt({
          projectName: 'QuranEnc API',
          description:
            'Public JSON API over QuranEnc.com: reviewed translations of the meanings of the Noble Quran in dozens of languages, each aya with the Arabic Uthmanic text and the translation footnotes, localized sura names and per-aya audio. Base URL https://quranenc.com/api/v1, no authentication, CORS open. Machine-readable contract: https://quranenc.com/openapi.json (a copy without the write endpoint at ' + docsUrl + '/openapi.json). For AI assistants, the MCP server https://mcp.islamiccontent.org/mcp covers the Quran, hadiths and the IslamHouse library together. SDK: islamic-content-sdk on npm and PyPI. All the Association\'s encyclopedias are listed on its unified developer platform, https://dev.islamiccontent.org.',
          details:
            'The site is bilingual; the English pages are the reference. These are translations of the meanings of the Quran: name the translation when quoting it and keep the text unaltered. Numbers in aya responses are strings.',
          promote: ['index*', 'getting-started*', 'reference/**', 'faq*', 'tools/**', 'usage*'],
          exclude: ['ar/**'],
        }),
      ],
    }),
  ],
});
