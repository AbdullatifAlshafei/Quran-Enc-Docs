---
title: "الآيات"
description: "استرجع سورة كاملة أو آية واحدة بترجمة محددة، وكل آية مع نصها العربي بالرسم العثماني وحواشي المترجم."
---

استرجع سورة كاملة أو آية واحدة بترجمة محددة، وكل آية مع نصها العربي بالرسم العثماني وحواشي المترجم. تجد شرح الحقول في [المفاهيم](/ar/concepts/#السور-والآيات).

## سورة كاملة

<div class="endpoint"><span class="method">GET</span>/translation/sura/{translation_key}/{sura_number}</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `translation_key` | مطلوب، في المسار | قيمة `key` من [`/translations/list`](/ar/reference/translations/). |
| `sura_number` | مطلوب، في المسار | من 1 إلى 114. |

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

تأتي الآيات بترتيبها. سورة البقرة، وهي أطول سورة، تأتي آياتها كلها (286 آية) في استجابة واحدة، ولا يوجد تقسيم إلى صفحات.

لا أثر لـ`?without_footnotes_symbols=1` في هذا المسار، فتبقى علامات الحواشي في `translation`. استخدم مسار الآية، أو احذف العلامات بنفسك (انظر [علامات الحواشي](#علامات-الحواشي)).

الأخطاء: إذا أرسلت معرّف ترجمة غير موجود أو رقم سورة خارج النطاق من 1 إلى 114، فستكون الاستجابة `404` فارغة.

## آية واحدة

<div class="endpoint"><span class="method">GET</span>/translation/aya/{translation_key}/{sura_number}/{aya_number}</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `translation_key` | مطلوب، في المسار | قيمة `key` من [`/translations/list`](/ar/reference/translations/). |
| `sura_number` | مطلوب، في المسار | من 1 إلى 114. |
| `aya_number` | مطلوب، في المسار | من 1 إلى عدد آيات السورة. |
| `without_footnotes_symbols` | اختياري، في رابط الطلب | `1`: احذف علامات الحواشي مثل `[1]` من `translation`. لا يتغير `footnotes`. |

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

مع `?without_footnotes_symbols=1`:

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

قيمة `result` هنا كائن واحد، وليست مصفوفة كما في مسار السورة.

الأخطاء: إذا أرسلت معرّف ترجمة غير موجود، أو رقم سورة خارج النطاق من 1 إلى 114، أو رقم آية بعد آخر آية في السورة (`/1/8`، والفاتحة سبع آيات)، فستكون الاستجابة `404` فارغة.

## علامات الحواشي

تظهر العلامات في `translation` بالشكل `[2]`، ويبدأ كل سطر في `footnotes` بالعلامة نفسها. لعرض الحواشي روابطَ، قسّم `footnotes` إلى أسطر، ثم اربط كل علامة بسطرها:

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

يختلف شكل الحواشي من ترجمة لأخرى، فتحقق من الترجمات التي تستخدمها.
