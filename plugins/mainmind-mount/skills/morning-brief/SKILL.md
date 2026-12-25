---
name: morning-brief
description: Start-of-day digest over your Mainmind connection. Load when the owner or a teammate opens with "what needs my attention", "morning brief", "how are we doing", "anything urgent", "what's happening", or any start-of-day status check.
---

# Morning brief

One screen, answer first: what needs the reader, what is in motion, what
landed. Build it from what Mainmind returns now, not from memory.

## Gather (in this order)

1. `whoami`: who is reading, the space, and what waits on them.
2. In `execute`, `mainmind.sync.runs({limit: 12})`: open runs (who is working on
   what now), stalled runs and what recently ended, with outcomes. Stalled
   means the app stopped reporting. It does not say why, so name the run and
   leave the cause open.
3. In `execute`, `mainmind.sync.events({limit: 30})`: every event with
   `needs_you: true` that may still be open, plus saved work and decisions
   since yesterday.
4. If a line needs more context, read the path it names with `docs`. Read no
   further than the brief needs.

## Compose

Three short sections, in this order, plain words:

- **Needs you**: each item one line: the decision or blocker, who is waiting,
  the money figure if there is one. Ask each as a question they can answer
  here in a word, not as a link to open, and act on the answer. Record it
  with `mainmind.decide.record` only when it should guide later work: on the
  page agents read for that work, in their exact words. A yes to one job is
  not recorded.
  If nothing needs the reader, say exactly that in one sentence.
- **In motion**: open runs: who, what, current step. Flag stalled ones.
- **Landed**: recently finished runs and saved work worth knowing, with
  what came of it rather than how it was done.

Put figures a decision rests on in a table, so they can be compared. Say plainly
when something failed, a number is unchecked or a request was not carried out:
those are what the reader most needs and a short brief hides them easily.

## Close

End with the single most useful next action for this reader, as an offer, not
a question list. If `whoami` says the space's pages are behind, say so in
the brief.
