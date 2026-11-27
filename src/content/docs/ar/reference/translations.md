---
title: "الترجمات"
description: "اعرض الترجمات وصفّها حسب اللغة، وتحقق من إصداراتها. واعرف اللغات ورموز ISO واللغات المتاحة لعناوين القائمة."
---

اعرض الترجمات وصفّها حسب اللغة، وتحقق من إصداراتها. تأخذ كل المسارات الأخرى قيمة `key` للترجمة من هنا.

## قائمة الترجمات

<div class="endpoint"><span class="method">GET</span>/translations/list</div>
<div class="endpoint"><span class="method">GET</span>/translations/list/{language}</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `language` | اختياري، في المسار | رمز ISO (`fr`): الترجمات بهذه اللغة فقط. الرموز من [`/translations/languages`](#اللغات-التي-لها-ترجمة). |
| `localization` | اختياري، في رابط الطلب | لغة `title` و`description`. القيمة الافتراضية `en`. الرموز من [`/translations/locales`](#لغات-العناوين). |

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

ترجمة واحدة بكل حقولها، من `/translations/list/en`:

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

| الحقل | المعنى |
|---|---|
| `key` | معرّف الترجمة، لمسارات الآيات والملفات الصوتية والإصدارات. |
| `direction` | اتجاه الكتابة: `ltr` أو `rtl`. |
| `language_iso_code` | لغة الترجمة. |
| `version` | رقم الإصدار الحالي. |
| `last_update` | تاريخ نشر هذا الإصدار، بالثواني بتوقيت Unix. |
| `title`، `description` | بلغة `localization`. |
| `file` | الاسم الأساسي لملفات التنزيل. |

يغيّر `localization` الحقلين `title` و`description` فقط. وإذا أرسلت قيمة غير معروفة، فتتجاهلها الواجهة وتُرجع العناوين بالإنجليزية. مع `?localization=ar` يصبح عنوان `spanish_garcia`: `الترجمة الإسبانية (أمريكا اللاتينية) - عيسى غارسيا`.

وإذا طلبت لغة ليس لها ترجمة، فستكون الاستجابة `200` مع `{"translations":[]}`.

### تنزيل الترجمة

يحتوي كل عنصر على روابط لتنزيل الترجمة كاملة بعدة صيغ. تكون قيمة الحقل `null` إذا لم تتوفر الصيغة لهذه الترجمة. كل الترجمات (77 ترجمة) متاحة بصيغتي SQLite وCSV، و76 منها بصيغتي XML وExcel، و40 بصيغة EPUB، و31 بصيغة PDF.

| الحقول | الصيغة |
|---|---|
| `database_url`، `database_uncompressed_url` | SQLite، مضغوطًا وغير مضغوط. |
| `csv_url`، `csv_size` | CSV. |
| `xml_url`، `xml_size` | XML. |
| `excel_url`، `excel_size` | Excel. |
| `epub_url`، `epub_size` | EPUB. |
| `pdf_url`، `pdf_pure_url`، `pdf_mobile_url` (ولكل منها `_size`، و`_cover` وهي صورة الغلاف) | حتى ثلاث نسخ PDF (`english_rwwad.pdf` و`.pure.pdf` و`.mobile.pdf`). لا توضح الواجهة الفرق بينها، فافتحها لتختار. |

الأحجام بالبايت. إذا كان تطبيقك يعمل دون اتصال أو يقرأ الترجمة كاملة، فنزّل الملف وتحقق من [`/translations/updates`](#إصدار-ترجمة-واحدة) من وقت لآخر، بدل استدعاء مسار الآية لكل آية.

## اللغات التي لها ترجمة

<div class="endpoint"><span class="method">GET</span>/translations/languages</div>

رموز ISO للغات التي لها ترجمة واحدة على الأقل، وعددها 57 لغة.

```json
{ "languages": ["en", "fr", "es", "pt", "de", "ro", "nl", "sv", "tr", "az", "..."] }
```

## رموز ISO

<div class="endpoint"><span class="method">GET</span>/translations/isocodes</div>

أسماء اللغات المستخدمة في QuranEnc، وما يقابلها من رموز ISO في الاتجاهين، لـ84 لغة.

```json
{
  "languages_isocodes": { "arabic": "ar", "english": "en", "french": "fr", "indonesian": "id", "...": "..." },
  "isocodes_languages": { "ar": "arabic", "en": "english", "fr": "french", "id": "indonesian", "...": "..." }
}
```

الأسماء إنجليزية بأحرف صغيرة (`azeri`، `ankobambara`) وليست مُعدّة للعرض. اعرض `title` الترجمة، أو أسماء اللغات الخاصة بتطبيقك.

## لغات العناوين

<div class="endpoint"><span class="method">GET</span>/translations/locales</div>

اللغات التي يقبلها المعامل `localization`، وعددها 41 لغة.

```json
{ "locales": ["ar", "en", "fr", "id", "bs", "es", "ru", "tr", "de", "fa", "..."] }
```

## إصدار ترجمة واحدة

<div class="endpoint"><span class="method">GET</span>/translations/updates?key={translation_key}</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `key` | مطلوب، في رابط الطلب | معرّف الترجمة. |

الإصدار الحالي لترجمة واحدة، مع روابط قاعدة بياناتها. قارن `version` أو `last_update` بالنسخة التي لديك.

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

إذا أرسلت `key` غير موجود أو لم ترسله، فستكون الاستجابة `400` مع `{"error":"Invalid translation id"}`.

## الإصدارات منذ تاريخ محدد

<div class="endpoint"><span class="method">GET</span>/translations/versions/{from}</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `from` | مطلوب، في المسار | وقت بتوقيت Unix بالثواني. استخدم `0` لكل الترجمات. |

الترجمات التي حُدّثت بعد `from`، مع الإصدار الحالي لكل منها. إذا كان تطبيقك يحفظ عدة ترجمات، فيكفيه طلب واحد لمعرفة ما يحتاج إلى إعادة تنزيل.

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

الاستجابة مصفوفة مباشرة، وليست داخل كائن كما في المسارات الأخرى.
