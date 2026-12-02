---
title: "FAQ"
description: "The questions developers and publishers ask QuranEnc most often: using the translations, paid apps and ads, credit and versions, downloads, audio and fonts, and reporting mistakes."
---

The questions developers and publishers ask QuranEnc most often, from the messages the team has received since 2019, most common first. The answers follow QuranEnc's published terms and the team's replies.

## Using the translations

### Can I use QuranEnc translations in my app or website?

Yes. The translations can be downloaded and republished on the terms QuranEnc publishes on its site:

1. No modification, addition, or deletion of the content.
2. Clearly referring to the publisher and the source (QuranEnc.com).
3. Mentioning the version number when re-publishing the translation.
4. Keeping the transcript information inside the document.
5. Notifying the source (QuranEnc.com) of any note on the translation.
6. Updating the translation according to the latest version issued from the source (QuranEnc.com).
7. Inappropriate advertisements must not be included when displaying translations of the meanings of the Noble Quran.

### Do I need to ask for permission first?

No separate permission is needed: the published terms above are the permission. The team also confirms a use in writing when asked, through the [contact page](https://quranenc.com/en/home/contact_us). For a translation published through QuranEnc, you do not need separate permission from its translator or publisher.

### Can I use every translation, including those by other publishers?

The translations of the meanings published through QuranEnc can all be used on QuranEnc's terms, whoever issued them. One exception: **Al-Mukhtasar in Tafsir** (the `*_mokhtasar` keys), in every language, belongs to the Tafsir Center for Quranic Studies. QuranEnc cannot grant permission to republish it; ask the Tafsir Center.

### Which translation do you recommend?

Where a language has one, the team recommends the translation by the Rowwad Translation Center (keys ending in `_rwwad`, such as `english_rwwad` or `german_rwwad`): QuranEnc holds its rights, and it is under continuous review.

### Can I shorten, edit or transliterate a translation?

No change to the text is allowed. Converting a translation to another script (for example, Uzbek from Cyrillic to Latin) is a change too: send the converted file to the team, which reviews it before it is published.

## Paid apps and ads

### Can I use the translations in a paid app?

Yes, if the translations themselves stay free. The team accepts apps with a paid subscription for other features, but the translations must not be placed behind a paywall or sold as part of the paid content.

### Can I show ads in my app?

Not with the translations. Besides the seventh condition, the team has turned down apps that carry commercial advertising alongside its translations.

## Credit and versions

### How do I credit QuranEnc?

Name QuranEnc.com and the translation you show, as its `title` gives it, for example: *Source: QuranEnc.com — Muhammad Isa García*. Keep the version information with it.

### Where do I find the version number?

In `version` and `last_update` from [`/translations/list`](/reference/translations/#all-translations) or [`/translations/updates`](/reference/translations/#one-translations-version). The download file names carry it too: `english_saheeh_v1.1.2-csv.1.csv` is version 1.1.2.

### Can I store translations in my app for offline use?

Yes. Translations are reviewed and corrected continuously, so the team asks that stored copies be updated, at least once a month. If your app can be online, the team recommends reading through the API, so corrections reach your users by themselves. See [Translations](/reference/translations/#versions-since-a-date) for how to find what changed.

### Why can't I download a certain translation?

Some translations are withheld from download while they are under review, then published with a new version number. Until then, the team suggests using the version shown on the site.

## Data, audio and fonts

### Is there an API? Do I need a key?

Yes, and no key: every read endpoint is public. Start with [Getting started](/getting-started/).

### Can I download a whole translation?

Yes. Every translation is available as SQLite and CSV, and most also as XML, Excel, EPUB or PDF. The links are in [`/translations/list`](/reference/translations/#download-a-translation). Use them rather than calling the API for each of the 6236 ayat.

### Can I print a translation?

The PDF files of a translation can be printed unchanged, keeping the version and verification details printed with them. The right to print a translation issued by another publisher belongs to its owner: ask the team through the [contact page](https://quranenc.com/en/home/contact_us) before printing one.

### Can I use the audio translations, for example in an app or on YouTube?

Yes. QuranEnc holds the rights to the audio, so name QuranEnc.com as the source. The team offers the files per aya or per sura, with or without the Arabic recitation; the API documents the [per-aya files](/reference/audio/).

### Do you have recitations of the Arabic Quran?

QuranEnc's audio is the translation read aloud, not a recitation of the Arabic. For recitations, the team points to dedicated sources such as [mp3quran.net](https://mp3quran.net).

### Can I use the Hafs font from Hafs_20.zip in my app?

The KFGQPC Uthmanic Hafs font belongs to the King Fahd Glorious Quran Printing Complex, and QuranEnc's permission for its content does not cover it. Ask the Complex for approval before embedding the font in an app or converting it for the web, and use the credit they ask for. See [Displaying the Arabic text](/getting-started/#displaying-the-arabic-text).

## Mistakes and AI

### How do I report a mistake in a translation?

From the site, with the note box next to each aya, or from your app with [`POST /translations/note`](/reference/notes/) when a reader asks you to send one. Give the translation and the aya (sura and number), quote the text and suggest the correction. Reporting notes is one of the terms.

### Can I use QuranEnc with an AI assistant or chatbot?

Yes, through the Association's unified MCP server, which gives assistants the Quran with its translations, hadiths and the IslamHouse library together. See [MCP](/tools/mcp/).
