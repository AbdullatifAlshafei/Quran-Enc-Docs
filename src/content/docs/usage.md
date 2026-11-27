---
title: "Usage guidance"
description: "How to show the translations faithfully: name them, keep their text unaltered, and make clear they are translations of the meanings."
---

The API is public and needs no registration. These translations are of the meanings of the Noble Quran, so how you show them matters.

## When you show a translation

- **Name it.** Show the translation's `title` with its text, so the reader knows whose understanding they are reading.
- **Keep the text unaltered.** Show `translation` and `footnotes` as the API returns them. Do not rewrite or merge translations.
- **Call it a translation of the meanings.** It is not the Quran itself, and should not be presented as the Quran or as a word-for-word equivalent of it.
- **Show the Arabic with its font.** If you show `arabic_text`, use the KFGQPC Uthmanic Hafs font v20 it was made for (see [Displaying the Arabic text](/getting-started/#displaying-the-arabic-text)).
- **Refer to the source.** Mention [QuranEnc.com](https://quranenc.com), where readers can see the translation and send their remarks.

## QuranEnc's note on translations

QuranEnc.com carries this reminder in the footer of its pages, and it applies wherever its translations are shown: however accurate a translation of the meanings of the Quran is, it falls short of the meanings of the Quranic text itself, and reflects only what its team understood of it. Like any human work, it cannot be free of error. Readers who find one can send a note, from the site or from your app through [Notes](/reference/notes/).

## Using the API well

- **For whole translations, download them.** Every translation is available as SQLite and CSV (see [Download a translation](/reference/translations/#download-a-translation)); calling the aya endpoint 6236 times is slower for you and heavier for the server.
- **Keep your copy current.** Check [`/translations/updates`](/reference/translations/#one-translations-version) or [`/translations/versions/{from}`](/reference/translations/#versions-since-a-date) and download again when the version changes.
- **Identify your client.** Send a `User-Agent` that names your app.
- **Send notes only from readers.** [`POST /translations/note`](/reference/notes/) reaches human reviewers.

## No warranty

The API is provided as is, with no uptime guarantee. Endpoints may change; changes to it are recorded in the [changelog](/changelog/).
