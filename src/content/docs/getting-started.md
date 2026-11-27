---
title: "Getting started"
description: "Every endpoint lives under https://quranenc.com/api/v1 and answers JSON. There is no API key; a plain GET is enough."
---

## Base URL and format

Every endpoint lives under `https://quranenc.com/api/v1` and answers JSON in UTF-8. There is no API key and nothing to sign; a plain `GET` is enough. Parameters are part of the path (`/translation/aya/english_saheeh/2/255`), with a few options in the query string.

```bash
curl -s "https://quranenc.com/api/v1/translation/aya/english_saheeh/112/1"
```

```json
{"result":{"id":"6222","sura":"112","aya":"1","arabic_text":"قُلۡ هُوَ ٱللَّهُ أَحَدٌ","translation":"Say, \"He is Allāh, [who is] One,[2011]","footnotes":"[2011] Alone, without another, ..."}}
```

Arabic and other non-Latin characters come back as escaped Unicode in the raw body (`"بِ..."`). Any JSON parser turns them back into text.

## The typical flow

1. **Pick a translation.** `GET /translations/list/fr` lists the French translations; the `key` of each one (`french_rashid`) is what the other endpoints take. Don't guess keys: take them from the list.
2. **Fetch the text.** `GET /translation/sura/french_rashid/36` for a whole sura, or `GET /translation/aya/french_rashid/36/1` for one aya.
3. **Name the suras.** `GET /translations/sowar_names?iso_code=fr` gives the 114 names in French.

For a whole translation, don't loop over the aya endpoint 6236 times: download the translation as SQLite or CSV from the links in the list (see [Download a translation](/reference/translations/#download-a-translation)).

## Identifiers

| Thing | Identifier | Example |
|---|---|---|
| Translation | `key` from `/translations/list` | `english_saheeh` |
| Language | ISO code | `en`, `fr`, `prs` |
| Sura | Number, 1 to 114 | `2` |
| Aya | Number within the sura, from 1 | `255` |
| Aya, globally | `id`, 1 to 6236 in mushaf order | `262` is sura 2, aya 255 |

A translation's `key` does not change between versions; its `version` and `last_update` do.

The aya endpoints return `id`, `sura` and `aya` as **strings** (`"sura": "2"`); convert them if you compare numbers. The list endpoints return numbers as numbers (`"last_update": 1750772247`).

## Errors

| Status | When | Body |
|---|---|---|
| `404` | Unknown translation key, sura outside 1 to 114, or aya past the end of the sura. | Empty (`""`). |
| `400` | `/translations/updates` with an unknown or missing `key`. | `{"error":"Invalid translation id"}` |
| `400` | `/translations/sowar_names` with a language that has no sura names. | `{"error":"Invalid locale"}` |

Some answers are not errors but deserve a check:

- `/translations/list/{language}` with a language that has no translation answers `200` with `{"translations":[]}`.
- An unknown `localization` is ignored: titles come back in English.
- A missing audio file is not a plain `404`: see [Audio](/reference/audio/#missing-files).

## Calling from a browser

CORS is open, so the API can be called straight from client-side code:

```js
const res = await fetch("https://quranenc.com/api/v1/translation/sura/english_saheeh/112");
const { result } = await res.json();
for (const aya of result) console.log(aya.aya, aya.translation);
```

## Displaying the Arabic text

`arabic_text` is the Uthmanic Hafs script. It renders correctly only with the font it was made for: the KFGQPC Uthmanic Hafs font, version 20. QuranEnc packages the font with the matching text in [Hafs_20.zip](https://quranenc.com/downloads/assets/Hafs_20.zip) (about 550 KB):

| File | What it is |
|---|---|
| `Hafs_20.ttf` | The font, for desktop and mobile apps. |
| `Hafs_20.woff2` | The same font for the web. |
| `Quran_text.csv` | The whole Quran in that script, one row per aya (6236 rows), columns `id`, `sura`, `aya`, `uthmani`. |

Older or newer versions of the font may show some characters wrongly; use the font and the text together.

```css
@font-face {
  font-family: "Hafs";
  src: url("/fonts/Hafs_20.woff2") format("woff2");
}
.aya-arabic { font-family: "Hafs"; direction: rtl; }
```

## Caching

Answers carry `Cache-Control: no-store`, but translations change rarely: a handful of the 77 get a new version each month. Cache on your side, and use [`/translations/updates`](/reference/translations/#one-translations-version) or [`/translations/versions/{from}`](/reference/translations/#versions-since-a-date) to know when to refresh. There is no published rate limit; for bulk use, download the translation instead.
