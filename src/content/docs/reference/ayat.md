---
title: "Ayat"
description: "A whole sura or a single aya in one translation, each aya with the Arabic Uthmanic text and the translator's footnotes."
---

A whole sura or a single aya in one translation, each aya with the Arabic Uthmanic text and the translator's footnotes. The fields are explained in [Concepts](/concepts/#suras-and-ayat).

## A whole sura

<div class="endpoint"><span class="method">GET</span>/translation/sura/{translation_key}/{sura_number}</div>

| Parameter | Status | Description |
|---|---|---|
| `translation_key` | required, path | A `key` from [`/translations/list`](/reference/translations/). |
| `sura_number` | required, path | 1 to 114. |

```bash
curl "https://quranenc.com/api/v1/translation/sura/english_saheeh/112"
```

```json
{
  "result": [
    {
      "id": "6222",
      "sura": "112",
      "aya": "1",
      "arabic_text": "قُلۡ هُوَ ٱللَّهُ أَحَدٌ",
      "translation": "Say, \"He is Allāh, [who is] One,[2011]",
      "footnotes": "[2011] Alone, without another, indivisible with absolute and permanent unity and distinct from all else. The one and only true deity, unique in His essence, attributes and deeds."
    },
    {
      "id": "6223",
      "sura": "112",
      "aya": "2",
      "arabic_text": "ٱللَّهُ ٱلصَّمَدُ",
      "translation": "Allāh, the Eternal Refuge.[2012]",
      "footnotes": "[2012] He who is absolute, perfect, complete, essential, self-sufficient and sufficient to meet the needs of all creation; the one eternally and constantly required and sought, depended upon by all existence and to whom all matters will ultimately return."
    },
    {
      "id": "6224",
      "sura": "112",
      "aya": "3",
      "arabic_text": "لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ",
      "translation": "He neither begets nor is born,",
      "footnotes": ""
    },
    {
      "id": "6225",
      "sura": "112",
      "aya": "4",
      "arabic_text": "وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ",
      "translation": "Nor is there to Him any equivalent.\"",
      "footnotes": ""
    }
  ]
}
```

The ayat come in order. Al-Baqarah, the longest sura, is 286 ayat in one answer; there are no pages.

`?without_footnotes_symbols=1` has no effect here: the markers stay in `translation`. Use the aya endpoint, or strip them yourself (see [below](#footnote-markers)).

Errors: an unknown key or a sura outside 1 to 114 answers `404` with an empty body.

## A single aya

<div class="endpoint"><span class="method">GET</span>/translation/aya/{translation_key}/{sura_number}/{aya_number}</div>

| Parameter | Status | Description |
|---|---|---|
| `translation_key` | required, path | A `key` from [`/translations/list`](/reference/translations/). |
| `sura_number` | required, path | 1 to 114. |
| `aya_number` | required, path | From 1 to the number of ayat in the sura. |
| `without_footnotes_symbols` | optional, query | `1`: remove footnote markers such as `[1]` from `translation`. `footnotes` is unchanged. |

```bash
curl "https://quranenc.com/api/v1/translation/aya/english_saheeh/1/1"
```

```json
{
  "result": {
    "id": "1",
    "sura": "1",
    "aya": "1",
    "arabic_text": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ",
    "translation": "In the name of Allāh,[2] the Entirely Merciful, the Especially Merciful.[3]",
    "footnotes": "[2] Allāh is a proper name belonging only to the one Almighty God, Creator and Sustainer of the heavens and the earth and all that is within them, the Eternal and Absolute, to whom alone all worship is due.\n[3] Ar-Raḥmān and ar-Raḥeem are two names of Allāh derived from the word \"raḥmah\" (mercy) . ..."
  }
}
```

With `?without_footnotes_symbols=1`:

```json
{
  "result": {
    "id": "1",
    "sura": "1",
    "aya": "1",
    "arabic_text": "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ",
    "translation": "In the name of Allāh, the Entirely Merciful, the Especially Merciful.",
    "footnotes": "[2] Allāh is a proper name ...\n[3] Ar-Raḥmān and ar-Raḥeem are two names of Allāh ..."
  }
}
```

Unlike the sura endpoint, `result` is a single object, not an array.

Errors: an unknown key, a sura outside 1 to 114, or an aya past the end of the sura (`/1/8`, Al-Fatihah has 7) answers `404` with an empty body.

## Footnote markers

Markers in `translation` look like `[2]`, and each line of `footnotes` starts with the same marker. To show footnotes as links, split `footnotes` on new lines and match the markers:

```js
const notes = Object.fromEntries(
  aya.footnotes.split("\n").filter(Boolean).map((line) => {
    const [, mark, text] = line.match(/^\[(\d+)\]\s*(.*)$/s) ?? [];
    return [mark, text];
  }),
);
const html = escapeHtml(aya.translation).replace(/\[(\d+)\]/g, (m, n) =>
  notes[n] ? `<sup><a href="#fn-${n}">${n}</a></sup>` : m,
);
```

The format of footnotes varies between translations; check the ones you use.
