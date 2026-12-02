---
title: "SDK"
description: "islamic-content-sdk wraps the Association's encyclopedias, QuranEnc among them, in one client for Node.js and Python."
---

`islamic-content-sdk` wraps the APIs of the Association's encyclopedias in one client, for Node.js and Python, with the same method names in both. It is listed on the [unified platform](/tools/platform/).

## Install

| Language | Install | Package |
|---|---|---|
| Node.js / TypeScript | `npm install islamic-content-sdk` | [npm](https://www.npmjs.com/package/islamic-content-sdk) |
| Python | `pip install islamic-content-sdk` | [PyPI](https://pypi.org/project/islamic-content-sdk/) |

## QuranEnc in the SDK

QuranEnc is `sdk.quranenc`:

| Method | Endpoint |
|---|---|
| `translationList({ language, localization })` | [`GET /translations/list/{language}`](/reference/translations/#all-translations) |
| `translationSura(translationKey, sura)` | [`GET /translation/sura/...`](/reference/ayat/#a-whole-sura) |
| `translationAya(translationKey, sura, aya)` | [`GET /translation/aya/...`](/reference/ayat/#a-single-aya) |
| `ayaAudio(translationKey, sura, aya)` | The [audio file](/reference/audio/) URL. |
| `addNote({ ... })` | [`POST /translations/note`](/reference/notes/). Sends a note to human reviewers: only on a reader's request. |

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

The SDK does not cover the [languages, ISO codes, locales and versions](/reference/translations/) or [sura names](/reference/sura-names/) endpoints; call those directly.

## The other encyclopedias

The same client reaches the other encyclopedias: `sdk.hadeethenc` and `sdk.islamhouse`. See its [README](https://github.com/2yousefreda/islamic-content-sdk-npm#readme) for every method.
