---
title: "Sura names"
description: "The names of the 114 suras in 82 languages, and the list of those languages."
---

The names of the 114 suras in 82 languages. Sura names exist in more languages than translations do.

## Languages with sura names

<div class="endpoint"><span class="method">GET</span>/translations/sowar_locales</div>

The ISO codes for which sura names exist. No parameters.

```json
{ "locales": ["aa", "sq", "am", "nqo", "ar", "ak", "as", "az", "be", "bn", "..."] }
```

## The names in one language

<div class="endpoint"><span class="method">GET</span>/translations/sowar_names?iso_code={language}</div>

| Parameter | Status | Description |
|---|---|---|
| `iso_code` | optional, query | A code from `sowar_locales`. Default `en`. |

An object keyed by sura number, `"1"` to `"114"`.

```bash
curl "https://quranenc.com/api/v1/translations/sowar_names?iso_code=fr"
```

```json
{
  "1": "Al Fâtiha",
  "2": "Al Baqarah",
  "...": "...",
  "112": "Al Ikhlâs",
  "114": "An Nâs"
}
```

With `iso_code=ar`, the names in Arabic: `"1": "الفاتحة"`, `"2": "البقرة"`, `"3": "آل عمران"`.

The keys are strings: read sura 2 as `names["2"]`, or `names[String(sura)]`.

A code without sura names answers `400` with `{"error":"Invalid locale"}`.
