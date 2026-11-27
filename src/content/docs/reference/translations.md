---
title: "Translations"
description: "List the translations, filter them by language, and check versions. The languages, ISO codes and locales the list understands."
---

List the translations, filter them by language, and check their versions. Every other endpoint takes a translation's `key` from here.

## All translations

<div class="endpoint"><span class="method">GET</span>/translations/list</div>
<div class="endpoint"><span class="method">GET</span>/translations/list/{language}</div>

| Parameter | Status | Description |
|---|---|---|
| `language` | optional, path | ISO code (`fr`): only the translations in that language. Codes from [`/translations/languages`](#languages-with-a-translation). |
| `localization` | optional, query | Locale of `title` and `description`. Default `en`. Codes from [`/translations/locales`](#locales). |

```bash
curl "https://quranenc.com/api/v1/translations/list/fr"
```

```json
{
  "translations": [
    {
      "key": "french_rashid",
      "direction": "ltr",
      "language_iso_code": "fr",
      "version": "1.0.3",
      "title": "French Translation - Rachid Maach",
      "...": "..."
    },
    {
      "key": "french_montada",
      "direction": "ltr",
      "language_iso_code": "fr",
      "version": "1.0.0",
      "title": "French translation - Noor International Center",
      "...": "..."
    }
  ]
}
```

One translation in full, from `/translations/list/en`:

```json
{
  "key": "english_saheeh",
  "direction": "ltr",
  "language_iso_code": "en",
  "version": "1.1.2",
  "last_update": 1750772247,
  "title": "English Translation - Noor International Center",
  "description": "Issued by Noor International Center.",
  "file": "english_saheeh",
  "database_url": "https://quranenc.com/downloads/sqlite/english_saheeh.zip",
  "database_uncompressed_url": "https://quranenc.com/downloads/sqlite/english_saheeh.sqlite",
  "pdf_url": null,
  "pdf_size": null,
  "pdf_cover": null,
  "pdf_pure_url": null,
  "pdf_pure_size": null,
  "pdf_pure_cover": null,
  "pdf_mobile_url": null,
  "pdf_mobile_size": null,
  "pdf_mobile_cover": null,
  "epub_url": null,
  "epub_size": null,
  "csv_url": "https://quranenc.com/downloads/csv/english_saheeh_v1.1.2-csv.1.csv",
  "csv_size": 1146154,
  "xml_url": null,
  "xml_size": null,
  "excel_url": null,
  "excel_size": null
}
```

| Field | Meaning |
|---|---|
| `key` | The translation's identifier, for the aya, audio and update endpoints. |
| `direction` | `ltr` or `rtl`. |
| `language_iso_code` | The language of the translation. |
| `version` | The current edition. |
| `last_update` | When that edition was published, in Unix seconds. |
| `title`, `description` | In the `localization` locale. |
| `file` | The base name of the download files. |

`localization` changes only `title` and `description`; an unknown locale is ignored and gives English. With `?localization=ar`, `spanish_garcia` is titled `الترجمة الإسبانية (أمريكا اللاتينية) - عيسى غارسيا`.

A language with no translation answers `200` with `{"translations":[]}`.

### Download a translation

Each item carries links to the whole translation in several formats. A field is `null` when that format does not exist for this translation. All 77 translations have SQLite and CSV, 76 have XML and Excel, 40 have EPUB and 31 have PDF.

| Fields | Format |
|---|---|
| `database_url`, `database_uncompressed_url` | SQLite, zipped and plain. |
| `csv_url`, `csv_size` | CSV. |
| `xml_url`, `xml_size` | XML. |
| `excel_url`, `excel_size` | Excel. |
| `epub_url`, `epub_size` | EPUB. |
| `pdf_url`, `pdf_pure_url`, `pdf_mobile_url` (each with `_size` and `_cover`, an image of the cover) | Up to three PDF editions (`english_rwwad.pdf`, `.pure.pdf`, `.mobile.pdf`). The API does not describe how they differ; open them to choose. |

Sizes are in bytes. For an app that works offline, or anything that reads the whole translation, download the file and check [`/translations/updates`](#one-translations-version) now and then, rather than calling the aya endpoint for every aya.

## Languages with a translation

<div class="endpoint"><span class="method">GET</span>/translations/languages</div>

The ISO codes of the 57 languages that have at least one translation.

```json
{ "languages": ["en", "fr", "es", "pt", "de", "ro", "nl", "sv", "tr", "az", "..."] }
```

## ISO codes

<div class="endpoint"><span class="method">GET</span>/translations/isocodes</div>

The language names QuranEnc uses, mapped to ISO codes and back, for 84 languages.

```json
{
  "languages_isocodes": { "arabic": "ar", "english": "en", "french": "fr", "indonesian": "id", "...": "..." },
  "isocodes_languages": { "ar": "arabic", "en": "english", "fr": "french", "id": "indonesian", "...": "..." }
}
```

The names are lowercase English (`azeri`, `ankobambara`) and not meant for display; use the translation's `title`, or your own language names.

## Locales

<div class="endpoint"><span class="method">GET</span>/translations/locales</div>

The 41 locales `localization` accepts.

```json
{ "locales": ["ar", "en", "fr", "id", "bs", "es", "ru", "tr", "de", "fa", "..."] }
```

## One translation's version

<div class="endpoint"><span class="method">GET</span>/translations/updates?key={translation_key}</div>

| Parameter | Status | Description |
|---|---|---|
| `key` | required, query | The translation key. |

The current version of one translation, with its database links. Compare `version` or `last_update` with the copy you have.

```bash
curl "https://quranenc.com/api/v1/translations/updates?key=english_saheeh"
```

```json
{
  "key": "english_saheeh",
  "direction": "ltr",
  "version": "1.1.2",
  "last_update": 1750772247,
  "database_url": "https://quranenc.com/downloads/sqlite/english_saheeh.zip",
  "database_uncompressed_url": "https://quranenc.com/downloads/sqlite/english_saheeh.sqlite"
}
```

An unknown or missing `key` answers `400` with `{"error":"Invalid translation id"}`.

## Versions since a date

<div class="endpoint"><span class="method">GET</span>/translations/versions/{from}</div>

| Parameter | Status | Description |
|---|---|---|
| `from` | required, path | A Unix timestamp in seconds. `0` for every translation. |

The translations updated after `from`, each with its current version. An app that keeps several translations offline can make one request to know which to download again.

```bash
curl "https://quranenc.com/api/v1/translations/versions/1790000000"
```

```json
[
  { "key": "english_rwwad", "version": "1.0.21", "last_update": 1794213356 },
  { "key": "english_hilali_khan", "version": "1.1.3", "last_update": 1793779302 },
  "..."
]
```

The answer is a bare array, not wrapped in an object like the other endpoints.
