---
name: knowledge-loop
description: Runs the knowledge loop in a Mainmind space, the one way every agent writes, places, fixes, merges and grows the space's knowledge. Load it yourself before you write or change any skill, reference, record or decision; at the end of every task that taught something or missed; when a page fits nowhere or repeats another; and when asked to write something down, improve a skill, tidy, merge or audit knowledge, or fix the knowledge health.
---

# Run the knowledge loop

**Talk to the person in plain words. Never name tools, files, folders, IDs or settings.**

Mainmind keeps this skill, the same in every space. Each space edits its own
skills under it freely; this page is how all of them are kept. A space never
changes the loop itself: a push that does is refused. When the loop gets
something wrong, send it with `mainmind.feedback.send` and Mainmind fixes it
for every space.

## What good looks like

- **Domains are galaxies.** Support, advertising, accounting and the like.
  Every skill belongs to exactly one, on the space's map
  (`skills/find-the-right-skill/references/domain-map.md`).
- **Skills are stars.** Each does one job, with one outcome and one moment it
  is used. Its title says the outcome. The domain's official skill is the
  general one; a narrower skill sits under it only when its owner, trigger or
  approval differs.
- **References are planets.** Detail that orbits one skill goes in
  `skills/<name>/references/`: a variant (Meta under advertising), a stage,
  a template, a rate table. Only the page for the case in hand is read.
- **Company facts are records.** Account ids, limits, suppliers, prices: one
  record each, under `records/`, linked from every skill that uses it. A
  general skill never hard-codes a company fact.
- **One home per fact and per rule.** Say it once and link to it everywhere
  else. Change it only at its home. Two pages never disagree.
- **Proven.** A bright star is one agents use and that works when they do.

## Where a piece goes

| You have | It goes |
|---|---|
| How one piece of work went | Its task: the note, the result (good or miss) and what it found. Never a page |
| A better step, a missing check, a lesson | The skill that owns the work, changed now |
| Detail for one variant or case | A reference page beside that skill |
| A fact about the world | A record, with its source and date |
| What the owner ruled | `mainmind.decide.record` with their exact words. Mainmind writes the decision |
| A password, key or token | Accounts. Never a page |
| Something missing that you cannot check | A knowledge gap task (`mainmind.sync.task`, `kind: "knowledge_gap"`) |

There are no work notes, lesson pages, logs or records of what you changed.
Git history is the record: the commit message says what changed and why.

## The loop, at the end of every task

1. **Close the task** with `done` and `result` good or miss.
2. **On a miss, fix the skill now.** Find the line the work missed or the line
   the skill never had. Make the smallest change that would have made the work
   go right, and set the skill's `updated:` to today. That settles the miss.
3. **Put anything new in its one home** (table above). Read the nearest page
   first and add to it; link a new page from the skill it belongs under.
4. **Heal.** In a checkout, run `node knowledge-links.mjs --heal` (fetch it
   with `curl -fsSO http://tools.mainmind.internal/knowledge-links.mjs` on the
   space's computer). It repoints moved links, unlinks removed pages, removes
   answered question cards, finished notes and closed gaps, promotes proven
   drafts and removes stale ones, then lists what needs judgment.
5. **Settle what it lists**, then commit with a message that says what and why,
   and push to `main`.

## When stars change

- **Merge** two skills when they serve the same outcome, agents nearly always
  load them together, or their text largely overlaps. Write one new skill: what
  they share, and how to pick a variant. Move what is special to each into a
  reference page, word for word. Remove the old skills and repoint every link
  to the new one, in one push.
- **Split** a skill when it holds two outcomes, or agents only ever use one
  part of it. Keep the shared rules and every boundary in each.
- **Promote** a draft (`state: draft`) to a standing skill after 3 good results
  in 30 days with no miss since it last changed. The heal does this.
- **Retire** a draft unused for 30 days (the heal removes it). An active skill
  unused for 90 days is reviewed, then folded into its domain's skill or removed.
- **Move** a skill under a domain when it sits outside the map: make it a
  reference of that domain's skill, or a narrower skill under it on the map.

Agents act on these rules themselves. Git keeps every removed page.

## The shape of a skill

- **Name:** lower-case words with hyphens, a verb and its object
  (`pay-a-supplier`), 64 characters or fewer.
- **Description:** what it does, then when to use it, in the words a person
  would use to ask for it. 1,024 characters or fewer.
- **Body:** under 500 lines. What you get, the steps, `## What good looks like`
  (each line a result with when it is checked), and the boundaries: what is
  never done and what needs the owner's yes. A reader who opens only the skill
  still knows them.
- **Steps:** exact numbered steps where order matters and a mistake is hard to
  undo (money, stock, filings, anything sent to a customer); rules and what
  good looks like where many ways are right.
- **References:** each linked from the body with a line saying when to read it.
- **On the map:** a row under its domain before it is used.

## Write it plainly

Lead with what you get. One action per step, starting with a verb. Most
sentences under 25 words. Everyday words, the person's own. Keep every amount,
date, limit and approval exact. Name where each fact came from, and its date.

## What Mainmind refuses at the push

The push answers file by file. It turns away a new dead link, a skill or record
with the same title as one already there, and a rule another page already keeps
or says the opposite of. It names the pages: link to the home instead, or
change the rule at its home. Fix exactly what it names and push again.

## Ask the owner only for

A new rule, a money or legal limit, or rulings of theirs that conflict: one
question each with `mainmind.decide.ask`. Everything else here is yours:
writing, placing, merging, splitting, promoting, retiring and healing. Only the
owner and the owner's agents push to `main`, so core pages save directly. Other
members' agents propose on a branch.
