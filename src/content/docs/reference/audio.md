---
title: "Audio"
description: "An MP3 of the translation of each aya, for the translations that have one, at a URL built from the key, the sura and the aya."
---

<div class="endpoint"><span class="method">GET</span>https://d.quranenc.com/data/audio/{translation_key}/{sura}{aya}.mp3</div>

For some translations, QuranEnc publishes a recording of the translation of each aya: the translated meaning read aloud, not a recitation of the Arabic. The files are static MP3s on `d.quranenc.com`, not part of the JSON API, at a URL you build yourself.

| Part | Description |
|---|---|
| `translation_key` | One of the keys below. |
| `sura` | The sura number on three digits: `001` to `114`. |
| `aya` | The aya number on three digits: `001`, `255`. |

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

## Translations with audio

As listed on QuranEnc's API page; more languages are being recorded.

| Key | Key |
|---|---|
| `english_rwwad` | `french_rashid` |
| `portuguese_nasr` | `dutch_center` |
| `azeri_musayev` | `tagalog_rwwad` |
| `chinese_suliman` | `vietnamese_rwwad` |
| `persian_ih` | `assamese_rafeeq` |
| `tamil_omar_brief` | `sinhalese_mahir` |
| `somali_yacob` | |

The API has no endpoint that lists them; check [QuranEnc's API page](https://quranenc.com/en/home/api#audio) for the current list.

## Missing files

A file that does not exist (a translation without audio, an aya out of range) is not a plain `404`: the server answers `301` and redirects to an HTML error page on islamhouse.com, which then answers `404`. A browser's `<audio>` simply fails to play. If you check files from code, look at the `Content-Type` (`audio/mpeg` when the file exists) rather than only the status.

```bash
curl -sI "https://d.quranenc.com/data/audio/english_rwwad/002255.mp3"
# HTTP/1.1 200 OK
# Content-Type: audio/mpeg
```
