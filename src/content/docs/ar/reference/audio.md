---
title: "الملفات الصوتية"
description: "ملف MP3 لترجمة كل آية، في الترجمات التي لها تسجيل صوتي، على رابط تبنيه من معرّف الترجمة ورقم السورة ورقم الآية."
---

<div class="endpoint"><span class="method">GET</span>https://d.quranenc.com/data/audio/{translation_key}/{sura}{aya}.mp3</div>

لبعض الترجمات، تنشر QuranEnc تسجيلًا صوتيًا لترجمة كل آية: قراءة لترجمة المعنى، وليس تلاوة للنص العربي. الملفات بصيغة MP3 ثابتة على `d.quranenc.com`، وليست جزءًا من واجهة JSON، وتبني رابط كل ملف بنفسك.

| الجزء | الوصف |
|---|---|
| `translation_key` | أحد المعرّفات في الجدول أدناه. |
| `sura` | رقم السورة بثلاث خانات: من `001` إلى `114`. |
| `aya` | رقم الآية بثلاث خانات: `001`، `255`. |

```js
function audioUrl(translationKey, sura, aya) {
  const s = String(sura).padStart(3, "0");
  const a = String(aya).padStart(3, "0");
  return `https://d.quranenc.com/data/audio/${translationKey}/${s}${a}.mp3`;
}

audioUrl("english_rwwad", 2, 255);
// "https://d.quranenc.com/data/audio/english_rwwad/002255.mp3"
```

```html
<audio controls src="https://d.quranenc.com/data/audio/english_rwwad/002255.mp3"></audio>
```

## الترجمات التي لها ملفات صوتية

كما وردت في صفحة الواجهة على QuranEnc، والعمل جارٍ على تسجيل لغات أخرى.

| المعرّف | المعرّف |
|---|---|
| `english_rwwad` | `french_rashid` |
| `portuguese_nasr` | `dutch_center` |
| `azeri_musayev` | `tagalog_rwwad` |
| `chinese_suliman` | `vietnamese_rwwad` |
| `persian_ih` | `assamese_rafeeq` |
| `tamil_omar_brief` | `sinhalese_mahir` |
| `somali_yacob` | |

لا يوجد مسار في الواجهة يُرجع هذه القائمة. راجع [صفحة الواجهة على QuranEnc](https://quranenc.com/ar/home/api#audio) لمعرفة القائمة الحالية.

## الملفات غير الموجودة

إذا طلبت ملفًا غير موجود (ترجمة ليس لها تسجيل، أو آية خارج النطاق)، فلن تكون الاستجابة `404` مباشرة: يُرجع الخادم `301` ويحوّلك إلى صفحة خطأ HTML على islamhouse.com، وهي التي تُرجع `404`. في المتصفح، يفشل عنصر `<audio>` في التشغيل فقط. وإذا كنت تتحقق من الملفات برمجيًا، فاعتمد على `Content-Type` (يكون `audio/mpeg` عند وجود الملف)، لا على رمز الحالة وحده.

```bash
curl -sI "https://d.quranenc.com/data/audio/english_rwwad/002255.mp3"
# HTTP/1.1 200 OK
# Content-Type: audio/mpeg
```
