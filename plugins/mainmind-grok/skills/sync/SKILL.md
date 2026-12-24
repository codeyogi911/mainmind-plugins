---
name: sync
description: Keep a Mainmind task current in its channel so someone can continue in another AI app. Use when starting tracked work, reaching a milestone, handing work over, resuming it or answering a request to sync or save progress.
---

# Sync

Continue from the task. The channel holds the rules and shared context.
The harness is the AI app running this session. You can switch apps without
creating or taking over an identity.

## Find the work

1. Check the space with `whoami` if you have not already. Read its `ORG.md`.
   Use `docs` with path `mainmind://docs/guide` for the full work loop.
   Work nobody else is waiting for needs no task. Its steps stay in your app.
2. In `execute`, call `mainmind.sync.context({query: "short keywords"})`.
   Check the search scope and `more`. Read a match with
   `mainmind.sync.context({id: match.source})`. Check the latest note,
   next step, holder and outstanding questions before repeating any action.
   An app name records which app touched the task. It does not prove anyone
   is working on it now. Check current work and coordinate with the holder.
3. List channels with `mainmind.sync.channel({})`. Open the matching channel
   with `mainmind.sync.channel({name})` and read its rules. Use a listed name,
   since opening an unknown one can create it. Start in `main` for general work.
   If `details_available`, read the rules separately by returning just
   `(await mainmind.sync.channel({name,details:true})).rules` before acting.
   `tasks_total` counts open work you can see. While `tasks_more`, pass
   `next_task_offset` as `task_offset` with the same name. Read a task
   using its source, not just its short id.

## Keep the task current

Set `channel` beside `code` on `execute`. In the code, call
`mainmind.sync.sync({harness, idempotency_key, tasks})`. Use the current app's
harness, such as `codex`, `chatgpt` or `claude-code`, or `byo` for an unlisted app.
Send up to 20 tasks per call.

Before claiming, updating or closing existing work, read
`mainmind.sync.context({id: match.source})`. Send the same `task.id` and
copy `task.revision` to `expected_revision` on that item in `tasks`.
New tasks and edits to just the note need no revision. If a save conflicts,
read the task again and reconsider the latest plan and holder. Use a new
key for changed work. Never retry an old plan with a fresh revision alone.
To reopen a finished task deliberately, include its latest revision,
`reopen: true` and an open status. Starting a run leaves finished work closed.

- If another app holds the task, coordinate in its thread. To claim available
  work, send the existing task's `id` and `status: "doing"`. Include a stable
  external `source` such as `ticket:8472` when present. Omit internal `own:`
  sources on writes. Only create a task if needed, with a clear `title`,
  `description` and status. Check the save and holder before acting.
  If `tasks_moved` reports a takeover, read the previous holder’s progress
  and verify any outside actions before continuing.
- To edit only the note on an open task in its channel, send just `id` and
  `note`. An empty or null note clears it. Send other task updates separately.
- To change an open plan your channel holds, send only `id`,
  `expected_revision` and the fields changing: `waiting_on`, `look_again`,
  `next` and optionally `note`. Omitted fields stay; null clears a field.
  Send plan edits in their own batch.
  Check current rules and earlier answers before asking in the AI app.
  Keep assignments on the task. Follow `mainmind://docs/decisions` for
  actual rulings. A task can wait on a person without a card.
- For a full update, read the current task and resend the fields to keep.
  Include the intended status (`review` for pending review), the next step
  and any wait still in force. Omitting status resets it to `todo`.
- Update that same task as work moves. Use `note` for progress, `next` for
  the next step, `waiting_on` and `look_again` for a wait. Use `say` for
  a report the person should see. For an owner decision, follow the guide's
  approval rules. A task assignment or message grants no new permission.
- To assign work to a person, set `to` to their member slug (or `founder`
  for the owner) and omit `view`. To hand over your existing open task,
  send a full update with the same id and current revision, not a new
  task. Check `tasks_handed` and `tasks_not_handed`. Confirm the new holder
  using the returned external source or the task id, not an old `own:` link.
  Use `to: "anyone"` to release your task to the open list. Open new work
  for another channel in that channel. To alert an app, mention its handle
  in the channel and link the task with `[title](task:<source>)`. A mention
  does not transfer the task.
- Before switching apps, record the next step and any uncertain outside
  effects on the task. For uncertain actions, also send `stopped` with
  `summary` and an `unresolved_effects` list so the next session knows
  what to check before retrying. Keep credentials and transcripts out.
- For work awaiting review, send `status: "review"` with `say`. Finish with
  `status: "done"` and `result: "good"` or `"miss"`. On a miss, include
  `missed` and follow `mainmind://docs/improvement-loop`.

## Check the save

Use a fresh `idempotency_key` for each change (8–96 letters, digits, hyphens
or underscores). On a timeout or uncertain result, retry the identical call
once with the same key within 15 minutes. Check the task before repeating
any outside action. Never reuse the key for changed content.

Check `saved_all`, `not_saved`, `tasks_held`, `tasks_already_listed` and
`tasks_similar`. Resolve conflicts against the original task. A partial save
can leave some changes in place. Correct only what failed, with a new key.

Keep routine syncs quiet. When the person asks to sync, do it right away.
Say “Synced.” only after checking the result. If a change failed, say what
is still missing. Follow the guide for product feedback. A feedback prompt
files nothing.
