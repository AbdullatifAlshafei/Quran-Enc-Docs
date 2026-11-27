---
title: "أسماء السور"
description: "أسماء سور القرآن الكريم (114 سورة) بـ82 لغة، وقائمة هذه اللغات."
---

أسماء سور القرآن الكريم (114 سورة) بـ82 لغة. لغات أسماء السور أكثر من لغات الترجمات.

## اللغات المتاحة لأسماء السور

<div class="endpoint"><span class="method">GET</span>/translations/sowar_locales</div>

رموز ISO للغات المتاحة لها أسماء السور. لا يقبل هذا المسار أي معاملات.

```json
{ "locales": ["aa", "sq", "am", "nqo", "ar", "ak", "as", "az", "be", "bn", "..."] }
```

## أسماء السور بلغة محددة

<div class="endpoint"><span class="method">GET</span>/translations/sowar_names?iso_code={language}</div>

| المعامل | الحالة | الوصف |
|---|---|---|
| `iso_code` | اختياري، في رابط الطلب | رمز من `sowar_locales`. القيمة الافتراضية `en`. |

تُرجع الواجهة كائنًا مفاتيحه أرقام السور من `"1"` إلى `"114"`.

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

مع `iso_code=ar` تأتي الأسماء بالعربية: `"1": "الفاتحة"`، `"2": "البقرة"`، `"3": "آل عمران"`.

المفاتيح نصوص: اقرأ اسم السورة الثانية بـ`names["2"]` أو `names[String(sura)]`.

إذا أرسلت رمز لغة ليس لها أسماء سور، فستكون الاستجابة `400` مع `{"error":"Invalid locale"}`.
