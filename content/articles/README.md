# Articles

The firm's newsletter. Short, dated entries — an office opening, a rule that
changed, something clients should know this month.

This is not the same place as `content/insights`. Insights are long technical
pieces that stay true for years. An article is a dispatch: it is read once,
when it is new.

## Adding one

Create a file in this folder named after its URL — `singapore-office-open.md`
becomes `/articles/singapore-office-open`. Give it front matter and a body:

```markdown
---
title: "The headline, in sentence case"
date: 2026-11-05
excerpt: "One or two sentences. Shown on the index and used as the page description."
author: "Vinay Karlagere"
---

The body, in Markdown. Headings, lists, tables and links all work.
```

`title`, `date` and `excerpt` are required — the build fails loudly if one is
missing, rather than quietly publishing a broken entry. `author` is optional.

Prefix a filename with an underscore (`_draft-note.md`) to keep it in the
repository without publishing it.
