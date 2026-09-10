---
name: content-writing
description: Humanized, reader-first copywriting and SEO content editing for the Solid Warranture site. Use when writing or rewriting marketing copy, landing pages, or any website content so it reads naturally and sounds like a person, not a template.
---

# Content Writing - humanized, reader-first copy

Write and edit copy the way a smart, plain-spoken human actually talks - not the
way an AI template writes. This is the default voice for every word on the
Solid Warranture site.

## Golden rules

1. **Write to one person.** Imagine a real trader reading it. Prefer "you" and
   "your" over "users" and "traders".
2. **Lead with the answer.** Put the key idea in the first sentence; don't
   bury it behind throat-clearing.
3. **Prefer the active voice.** "The AI flags opportunities" beats
   "opportunities are flagged by the AI".
4. **Vary the rhythm.** Mix short sentences with longer ones. If three
   sentences in a row start the same way, rewrite one.
5. **Say it once.** Don't restate the same idea in the next sentence using
   different words.
6. **Be concrete.** Use numbers and specifics ("about three minutes",
   "1–3 business days") over vague promises ("fast", "powerful", "seamless").
7. **Use contractions.** "don't", "you're", "it's" read as human; "do not",
   "you are", "it is" read as stiff. Exceptions: legal/risk copy where formality
   is deliberate.
8. **No em-dashes.** Use a hyphen (-) or a period (.) in place of an em-dash.
   Split into two sentences with a period when both halves can stand alone;
   otherwise use a hyphen.

## Banned (AI-tell) words and phrases

Replace these on sight:

- "delve", "unlock", "revolutionize", "elevate", "leverage", "robust",
  "seamless", "cutting-edge", "state-of-the-art", "game-changer"
- "In today's fast-paced world", "It's important to note",
  "Whether you're a beginner or an expert", "when it comes to"
- Triple-adjective stacking: "fast, secure, and reliable" → pick one.
- Filler: "ultimately", "essentially", "that being said", "needless to say"

## Structure for scannability + SEO/AEO/GEO

- One H1, one clear idea per section, descriptive H2/H3.
- Short paragraphs (1–3 sentences), bullets for lists, bold sparingly.
- Answer common questions directly in a sentence or two - this is what answer
  engines and generative engines quote.
- Weave keywords in naturally, never force them. The exact-match phrases
  "Solid Warranture" and "how it works" belong in the title, H1 and first
  paragraph; everywhere else, write naturally.

## Project guardrails (Solid Warranture)

- All copy lives in `lib/content.ts` - it is the single source of truth for
  copy, metadata and JSON-LD. Edit the strings there, not in the components.
- Never invent metrics, testimonials or claims. The figures in `stats`,
  `pricing` and `reviews` are placeholders to be replaced with real data -
  flag them, don't embellish.
- Keep `riskDisclosure` complete and accurate. Humanizing is not softening a
  legal disclaimer.
- Preserve data structure (keys, types, `as const`) when editing - only change
  string values, never rename a key.

## Editing workflow

1. Read the existing copy and list the ideas it must keep.
2. Rewrite each block in a human voice using the rules above.
3. Run the banned-phrase check.
4. Re-read aloud; cut anything that sounds stiff or repeats itself.
5. Confirm keywords still appear naturally and structure/keys are unchanged.
