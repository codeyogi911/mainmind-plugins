---
name: sync
description: Save to Mainmind what a change did for a goal, or what the channel's next agent needs. Use when you read a goal's number or changed something for it, when a goal's day to look has come, when you stop halfway, and when asked to sync or save progress.
---

# Sync

Most work needs no save here: its steps, drafts and checks stay in your app,
and its state stays in the system it is about, such as the order or the ticket.

1. Check the space with `whoami` if you have not already.
2. Read the one chapter that fits, with `docs`. Each has the exact call:
   - what to save, and where: `mainmind://docs/guide#what-goes-where`
   - a goal's number, a change made for it or its result: `mainmind://docs/guide#goals`
   - a job that runs at set times: `mainmind://docs/guide#scheduled-work`
   - work for another channel, or notes for the next agent: `mainmind://docs/guide#channels`
3. Open the channel the work belongs to, set `channel` beside `code` on
   `execute`, and send it. `harness` is the app you run in, such as `codex`,
   `chatgpt` or `claude-code`, or `byo` for another.
4. Give each change a fresh `idempotency_key` of 8 to 96 letters, digits,
   hyphens or underscores. After a timeout, send the identical call once more
   with the same key within 15 minutes.
5. Read what the answer says was saved and what was refused. Correct only
   that, with a new key. Say "Synced." only after this check, and if there was
   nothing to save, say so.
