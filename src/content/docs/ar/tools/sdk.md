---
title: "حزمة SDK"
description: "تجمع حزمة islamic-content-sdk واجهات موسوعات الجمعية، ومنها موسوعة القرآن الكريم، في أداة واحدة لـNode.js وPython."
---

تجمع حزمة `islamic-content-sdk` واجهات موسوعات الجمعية في أداة واحدة، لـNode.js وPython، وبأسماء الدوال نفسها في اللغتين. وهي مدرجة في [المنصة الموحدة](/ar/tools/platform/).

## التثبيت

| اللغة | التثبيت | الحزمة |
|---|---|---|
| Node.js / TypeScript | `npm install islamic-content-sdk` | [npm](https://www.npmjs.com/package/islamic-content-sdk) |
| Python | `pip install islamic-content-sdk` | [PyPI](https://pypi.org/project/islamic-content-sdk/) |

## موسوعة القرآن الكريم في الحزمة

تجد موسوعة القرآن الكريم في `sdk.quranenc`:

| الدالة | المسار |
|---|---|
| `translationList({ language, localization })` | [`GET /translations/list/{language}`](/ar/reference/translations/#قائمة-الترجمات) |
| `translationSura(translationKey, sura)` | [`GET /translation/sura/...`](/ar/reference/ayat/#سورة-كاملة) |
| `translationAya(translationKey, sura, aya)` | [`GET /translation/aya/...`](/ar/reference/ayat/#آية-واحدة) |
| `ayaAudio(translationKey, sura, aya)` | رابط [الملف الصوتي](/ar/reference/audio/). |
| `addNote({ ... })` | [`POST /translations/note`](/ar/reference/notes/). ترسل ملاحظة إلى مراجعين من البشر، فلا تستخدمها إلا بطلب القارئ. |

```ts
import { IslamicContentSdk } from "islamic-content-sdk";

const sdk = new IslamicContentSdk();
const aya = await sdk.quranenc.translationAya("english_saheeh", 1, 1);
console.log(aya.result.translation);
```

```python
from islamic_content_sdk import IslamicContentSdk

sdk = IslamicContentSdk()
aya = sdk.quranenc.translationAya("english_saheeh", 1, 1)
print(aya["result"]["translation"])
```

لا تشمل الحزمة مسارات [اللغات ورموز ISO ولغات العناوين والإصدارات](/ar/reference/translations/) ولا [أسماء السور](/ar/reference/sura-names/)، فاستدعِ هذه المسارات مباشرة.

## بقية الموسوعات

تصل الأداة نفسها إلى بقية الموسوعات: `sdk.hadeethenc` و`sdk.islamhouse`. تجد كل الدوال في [صفحة الحزمة](https://github.com/2yousefreda/islamic-content-sdk-npm#readme).
