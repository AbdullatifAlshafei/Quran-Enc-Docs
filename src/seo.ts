// What search engines and AI assistants should know about this site, used by
// routeData.ts for the social card, the page titles and the JSON-LD. The
// HadeethEnc docs have the same file with their own values.

export const SEO = {
  // <title> of the two home pages, instead of "site title | site title".
  homeTitle: {
    en: 'QuranEnc API: free Quran translation API in 57 languages',
    ar: 'واجهة برمجية مجانية لترجمات معاني القرآن الكريم | QuranEnc',
  },
  siteName: { en: 'QuranEnc API', ar: 'واجهة موسوعة القرآن الكريم البرمجية' },
  ogImage: {
    en: { file: 'og.png', alt: 'QuranEnc API: reviewed translations of the meanings of the Quran in 57 languages, over a free JSON API, SDK and MCP server' },
    ar: { file: 'og-ar.png', alt: 'واجهة موسوعة القرآن الكريم البرمجية: ترجمات مراجعة لمعاني القرآن الكريم بـ57 لغة' },
  },
  // The API these pages document (schema.org WebAPI).
  api: {
    name: 'QuranEnc API',
    url: 'https://quranenc.com/api/v1',
    description: {
      en: 'Free, public JSON API over QuranEnc.com: 77 reviewed translations of the meanings of the Noble Quran in 57 languages, each aya with the Arabic Uthmanic text and the translators\' footnotes, plus sura names in 82 languages and per-aya audio. No key needed.',
      ar: 'واجهة JSON عامة ومجانية لموسوعة القرآن الكريم QuranEnc.com: 77 ترجمة مراجعة لمعاني القرآن الكريم بـ57 لغة، وكل آية مع نصها العربي بالرسم العثماني وحواشي المترجم، مع أسماء السور بـ82 لغة والملفات الصوتية للآيات. لا تحتاج إلى مفتاح.',
    },
    keywords: ['Quran API', 'Quran translation API', 'Quran JSON', 'QuranEnc', 'Islamic API', 'MCP'],
    source: { name: 'QuranEnc.com', url: 'https://quranenc.com' },
  },
  // Section names for the breadcrumb trail, by the first path segment.
  sections: {
    reference: { en: 'Reference', ar: 'المرجع' },
    tools: { en: 'Developer tools', ar: 'أدوات المطورين' },
  } as Record<string, { en: string; ar: string }>,
  publisher: {
    name: { en: 'The Association for Multi-lingual Islamic Content', ar: 'جمعية خدمة المحتوى الإسلامي باللغات' },
    url: 'https://islamiccontent.sa',
    sameAs: ['https://dev.islamiccontent.org', 'https://quranenc.com', 'https://hadeethenc.com'],
  },
  repository: 'https://github.com/AbdullatifAlshafei/Quran-Enc-Docs',
};
