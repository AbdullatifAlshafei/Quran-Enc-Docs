---
title: "Concepts"
description: "The data model behind the endpoints, so the field names make sense before you read the reference."
---

The data model behind the endpoints, so the field names make sense before you read the reference.

## Translations of the meanings

QuranEnc publishes **translations of the meanings** of the Noble Quran, reviewed by specialists. A translation is not the Quran itself: it is one team's understanding of its meanings in another language. Show it as such, with its name.

A **translation** is one work in one language: `english_saheeh` (Noor International Center), `french_rashid` (Rachid Maach). A language can have several. Each translation has:

| Field | Meaning |
|---|---|
| `key` | Its identifier, used by every other endpoint. |
| `language_iso_code` | The language it is in. |
| `direction` | `ltr` or `rtl`: set it on the text you show. |
| `title`, `description` | Its name and who made it, localized by `?localization=`. |
| `version`, `last_update` | The current edition (`1.1.2`) and when it was published (Unix time). Translations are corrected over time; the version tells you when your copy is stale. |
| `*_url`, `*_size` | Download links for the whole translation (SQLite, CSV, XML, Excel, EPUB, PDF), `null` when that format does not exist. |

## Suras and ayat

The Quran has 114 **suras**; each has a number of **ayat**, 6236 in all. An aya is identified by its sura and its number in the sura (`2:255`), or by `id`, its position in the whole mushaf (`262`).

Every aya in a translation comes with:

| Field | Meaning |
|---|---|
| `arabic_text` | The aya in Uthmanic Hafs script, the same for every translation. Needs the [Hafs font](/getting-started/#displaying-the-arabic-text). |
| `translation` | The translated meaning, with footnote markers such as `[2]` where a footnote applies. |
| `footnotes` | The translator's footnotes for this aya, one per line, each starting with its marker (`[2] Allāh is a proper name ...`). Empty when there are none. |

Footnote numbers can run through the whole translation rather than restart in each aya: in `english_saheeh`, sura 112 has footnotes `[2011]` and `[2012]`. Match a marker with its footnote by its text, not by position. To show a translation without markers, ask for `?without_footnotes_symbols=1` on the aya endpoint.

## Sura names

The names of the suras are a separate list, in 82 languages (more than the translations), from `/translations/sowar_names`. Pick the language of the translation you show, or the reader's.

## Audio

For some translations, QuranEnc publishes a recording of the translation of each aya, as a static MP3 file at a predictable URL. It is the translated meaning read aloud, not a recitation of the Arabic. See [Audio](/reference/audio/).

## Notes

Readers can send a note on the translation of an aya, a correction or a suggestion, to the translation's reviewers. The API accepts such notes from applications with `POST /translations/note`. See [Notes](/reference/notes/).
