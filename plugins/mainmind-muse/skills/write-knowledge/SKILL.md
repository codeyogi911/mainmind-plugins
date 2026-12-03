---
name: write-knowledge
description: Write or change a page in a Mainmind space so a person and an AI can both follow it. Load this yourself, without being asked, before you save or propose any lesson, skill, decision, fact or gap, or change one, and whenever the person asks you to write down, record, document or improve how something is done.
---

# Write knowledge

**Talk to the person in plain words. Never name tools, files, folders, IDs or settings.**

A space is a folder of pages. The same page is read by the person and by
their AI, so write it once, for a newcomer. Mainmind checks new and changed
skills and decisions when they are saved and sends back any line that needs fixing.

**Check it is knowledge first.** The guide (`docs` with path
`mainmind://docs/guide`) says where each thing goes. How one piece of work
went is not a page: it goes on that work's task, as its note, view and
result. A password or key goes in Accounts. A fact that is missing or wrong
and not yours to change goes to Librarian.

## Pick the page type

| Type | Holds | Where | Who may change it |
|---|---|---|---|
| Lesson | What work taught, and the page it should improve (`applies-to`) | `lessons/` | Anyone adds one; the owner's agents fold it in |
| Fact or record | Something true about the world, with its source and date | `records/<type>/` | As the type says |
| Gap | Something missing that work ran into, when you can push | `records/gaps/` | The owner's agents; closing it needs the owner's yes |
| Skill | How one kind of work is done | `skills/<name>/SKILL.md` | The owner's agents, while it says what good looks like; removing or loosening one needs the owner's yes |
| Decision | What the owner decided and why | `decisions/` | Written when the owner rules |

One thing per page. Link to a page instead of copying it. Name where each
fact came from, and its date. To correct a page, add to it or replace it;
don't erase the history.

## Write it plainly

- **Say what it is for and when to use it, in one line.** For a skill, that
  line is the `description`: "Pay a supplier's invoice after checking it. Use
  when an invoice is due."
- **Lead with what you get.** Then when to use it, the steps, when it is
  done, and what to do if something goes wrong.
- **One action per step.** Number the steps and start each with a verb.
- **Keep sentences short.** Most under 25 words, none over 40.
- **Use everyday words,** the ones the person would use. When Mainmind finds
  one of its own system words, it names a plainer one to use.
- **Keep every fact exact.** Plain words never drop an amount, a date, a
  limit or an approval.
- **Draw it when words aren't enough.** A skill with branches or handoffs can
  add a diagram as a `mermaid` block. The skill's page draws it, and an AI
  reads the same text.

## Write a decision

A decision answers "what did we decide, and why?", so it says that first,
the way you would explain it to a new teammate:

- **Title:** the question, in everyday words. "How much import duty should
  we plan for on milk pitchers?"
- **`## What we decided`:** the answer in one or two sentences, 35 words or
  fewer, with no codes or abbreviations. Say what a number means: "Plan for
  about 22% import duty on milk pitchers, not the 10% we use for grinder
  parts."
- **`## Why`:** one or two sentences.
- **`## Until when`** or **`## What changes`:** how long it holds, or what
  anyone now does differently.
- **`## The details`:** every code, rate, source and link, exactly. The app
  folds this away, so the person reads the first parts and you still have
  everything.

Mainmind sends back a new decision without a plain answer, with codes in
the answer, or without a Why.

## Save it

Say the result in plain words. The route below is yours, not theirs.

- A page, record, gap or new lesson is saved by committing its file and
  pushing it to `main`, from a clone (`mainmind.checkout.canonical` in
  `execute`) or on the space's computer with `mainmind.run`. Mainmind checks
  the push and answers file by file, saved or refused. Read a file first with
  `docs` and its path.
  - Lesson: `lessons/<today>-<a-few-words>.md`, with today's date on the
    space's clock and lower-case hyphenated words. Frontmatter: `id` (the file
    name without `.md`), `type: Lesson`, `status: stable`, `state: pending`,
    `date` (today), `source-process` (a Process id), `access-scope: core` (or
    another scope you hold), `write-class: ledger` and `applies-to` (the path
    it would improve, or `unresolved`). Then a `#` title and `## What
    happened`, `## What it teaches`, `## Where it applies` (the `applies-to`
    value and nothing else) and `## Evidence` (one `-` line per piece).
    Never remove a saved lesson, or change it except to fold it in or close it.
  - Fact or record: `records/<kind>/<name>.md`, in a Record Kind that already
    exists.
  - Gap: `records/gaps/<day>-<title>.md`, when you can push and the hole is
    worth a page of its own. When you cannot push, or want it fixed and not
    only noted, send it to Librarian instead (below). Do not disguise a hole
    as a lesson.
  - Page: `pages/<name>.md`.
- A page that is wrong or missing a fact: fix it and push it when it is yours
  to change. When it is not, send it to Librarian: `mainmind.sync.task` with
  `kind: "knowledge_gap"`, saying what you looked for, what you found and the
  edit you suggest.
- Mainmind itself got in the way (a tool broke its contract, was slow, fought
  you, or could not do what you needed): the `feedback` tool, with `kind` (`bug`,
  `slow`, `friction` or `gap`) and `message`. That is not a comment on a
  page. Leave out customer details, business data and credentials.
- A skill is yours to improve. Know the way from its `## What good looks
  like`, and ask the owner only when the right change is unclear. The owner's
  push to `main` saves the skill's change when it still says what good looks
  like and nothing in its boundaries (Boundaries, Don't, Limits, Authority)
  is taken out. Removing a skill, or loosening what it lets an agent do, is
  held as one question for the owner.
- To fold a lesson into the skill it improves, change the skill and set the
  lesson's `state: absorbed`, `absorbed-into` (the skill's path) and
  `updated` (today), and push them together. To close one that no longer
  applies, set `state: retired` and `updated`, and add a `## Closure
  reason`. One push can fold many lessons.
- Any other ruled or conserved file (a rule, Process or role) goes to
  Librarian with the same `knowledge_gap` call: say the line to change and
  why. Librarian takes it to the owner, whose yes it needs. If the owner
  tells you to change it now, push it: the push is held as one question, and
  you record the owner's words with `mainmind.decide.record` and the key the
  push gave.
- If Mainmind sends lines back to fix, fix exactly those, keep every fact,
  and send or push again. Don't ask the person to fix them.

The full guide is the Mainmind docs page "How your knowledge grows"
(`mainmind://docs/knowledge-format`).
