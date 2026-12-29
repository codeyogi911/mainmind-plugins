---
name: sync
description: Save a goal's new number or what changed for it in Mainmind, or leave what the next app needs to carry on. Use when you read a goal's number, when you changed something for a goal, when you know what came of that change, when work moves to another AI app or channel half done, and when the person says "sync" or "save progress".
---

# Sync

Mainmind keeps goals, not tasks. A goal has a number to reach and one move
under way. Steps, plans, drafts, research and a check that changed nothing
stay in your app or in the system they are about. Most work needs no save here.

## Find the goal

1. Check the space with `whoami` if you have not already. Read its `ORG.md`.
   `docs` with path `mainmind://docs/guide` has the full way of working.
2. In `execute`, list the channels with `mainmind.sync.channel({})`. Open the
   one the work belongs to with `mainmind.sync.channel({name})`: it shows the
   channel's rules, its goals and the move under way on each. Use a listed
   name, since opening an unknown one can create it.
3. No goal fits? Then there is nothing to save. Only the owner starts, changes
   or ends a goal. Suggest one in this app if the work deserves it.

## Write on it

Set `channel` beside `code` on `execute`. In the code, call
`mainmind.sync.sync({harness, idempotency_key, goals})`. Use the current app's
harness, such as `codex`, `chatgpt` or `claude-code`, or `byo` for an unlisted app.

- **When you read its number:** send its `id` with `reading`: the `value`, the
  `period` and the last `day` it covers. Save no number with a part missing: say
  in this app what is missing.
- **When you changed something for the goal:** send its `id` with `move`:
  `what` you changed, what you `expect` it to do to the number, what was tried
  `before`, what would prove it wrong (`wrong_if`) and the day to `look`. Put what the owner still has to do in `needs_owner`, after you asked
  them in this app. A plan is not a move: send it once the change is made.
- **When you know what came of it:** send its `id` with `result`: `outcome`
  (`worked`, `did_not` or `too_early`), what you `found`, whether it is `kept`,
  and the `skill` page the lesson went onto. `too_early` needs a new `look` day.
- A goal under its target is worked on every day until it is reached. Mainmind
  calls the channel's bot for that. Read the number, see that the move is in
  place, and send its result early if what would prove it wrong has happened.
  A goal with no move needs the next one.
- When the owner starts, changes or ends a goal, send their exact `words` with
  it. A goal that is measured needs the number to reach (`target`) and its `unit`.

Nothing you save here grants permission. Follow the guide on what needs the
owner's yes.

## Pass work on

- **Another channel or person must do a part:** use `mainmind.sync.send` with
  `kind: "request"`, the `recipient`, a `body` with everything they need, and an
  `idempotency_key`. It also wakes that channel's app when it has one.
- **You stop halfway and another app will carry on:** send `stopped` with a
  `summary`, the `next` step and any `unresolved_effects`, so the next session
  knows what to check before retrying. Keep credentials and transcripts out.
- **Carrying on yourself:** open the channel and read its latest notes and
  goals, then check the order, ticket or file the work is about before
  repeating any outside action.

## Check the save

Use a fresh `idempotency_key` for each change (8 to 96 letters, digits, hyphens
or underscores). On a timeout or uncertain result, retry the identical call
once with the same key within 15 minutes. Read the receipt: it names anything
that was not kept and why. Correct only that, with a new key.

Keep routine syncs quiet. When the person asks to sync, do it right away, and
say "Synced." only after checking the result. If there was nothing to save,
say so.
