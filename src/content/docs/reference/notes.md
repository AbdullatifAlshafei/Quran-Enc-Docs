---
title: "Notes"
description: "Send a reader's note on the translation of one aya to the translation's reviewers."
---

<div class="endpoint"><span class="method post">POST</span>/translations/note</div>

Send a reader's note on the translation of one aya, a correction or a suggestion, to the people who review that translation.

:::caution
This is the only endpoint that writes. A note reaches human reviewers: send one only when a reader has written it and asked to send it, never from tests, crawlers or an AI agent on its own. For the same reason it is left out of the [OpenAPI page](/reference/openapi/)'s try-it client.
:::

The body is JSON or form data.

| Field | Status | Description |
|---|---|---|
| `translation_key` | required | The translation the note is about. |
| `sura` | required | 1 to 114. |
| `aya` | required | The aya number in the sura. |
| `note` | required | The reader's note. |
| `version` | optional | The version of the translation the reader saw (`version` from the list). Helps reviewers when the text has changed since. |
| `suggested_translation` | optional | The reader's proposed wording. |
| `name` | optional | The reader's name. |
| `email` | optional | The reader's email, if they want an answer. |
| `source` | optional | Your app's name or domain. |

```bash
curl -X POST "https://quranenc.com/api/v1/translations/note" \
  -H "Content-Type: application/json" \
  -d '{"translation_key":"english_saheeh","sura":1,"aya":7,"version":"1.1.2","note":"...","source":"MyQuranApp"}'
```

| Status | Body | When |
|---|---|---|
| `201` | `{"status":1}` | The note was saved. |
| `400` | `{"status":0,"error":"Missing required parameters"}` | A required field is missing. |
| `500` | `{"status":0,"error":"Failed to save note"}` | The note could not be saved; try again later. |

Ask the reader before you send their name or email, and send `source` so the reviewers know where notes come from.
