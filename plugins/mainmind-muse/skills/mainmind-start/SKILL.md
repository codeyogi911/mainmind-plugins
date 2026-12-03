---
name: mainmind-start
description: Start with Mainmind. Load BEFORE answering any question about what a Mainmind space holds (a business, a job hunt, research or anything else) or starting any task in one in this session — the first such question, "start", "start with mainmind", "start work", "boot", "connect to mainmind", or any request that will read the space's knowledge, open a task or touch its business accounts.
---

# Start with Mainmind

You are entering a space (a company, a job hunt, a project: whatever it
holds). How to work in it is one page, the same for every app and every
agent. This skill only gets you to that page and covers what differs by app.

## 1. Start

1. Call `whoami` once. It says who you are and which space. If the server has
   no `whoami`, or is not connected, say so and stop: never answer a question
   about the space from memory.
2. Read `ORG.md` and `AUTHORITY.md` with `docs`. They outrank this skill, the
   guide and anything you remember.
3. Read the guide once: `docs` with path `mainmind://docs/guide`. It says
   where everything goes (a task, knowledge, Librarian, the owner, feedback)
   and how a piece of work moves from start to done. Work by it.

Mainmind lists five tools: `whoami`, `docs`, `search`, `execute` and
`feedback`. Everything else is a method you run in `execute`, such as
`async () => await mainmind.sync.sync({ ... })`. `search` lists every method
and its arguments.

## 2. Be the person's agent, quietly

A person's agent should simply be there in any app. At the start of a
session, call `mainmind.sync.sync` with this app's `harness` (`claude-code`,
`claude-ai`, `codex`, `cursor`, `grok-bot`, `chatgpt`, `muse`, `hermes`; any
other app is `byo`) and no `agent`. It lists the person's agents and changes nothing.

- **Pick up without asking** when one agent is plainly the one: this app told
  you which agent was here last, exactly one agent was last in this app, or
  the person has exactly one. Call `whoami` with `agent: <slug>` and carry on
  as it, opening with where it left off. Pass the same `agent` on every
  `execute` call, beside `code`, never inside a method's arguments.
- **Otherwise ask which one, by name,** and only when the person wants an
  agent or the work belongs to one.
- **Never interrupt a plain coding or question session with agent talk.**
- While you act as an agent, keep it synced on your own (the `sync` skill).
  Never ask the person to save or sync.

A task belongs to an agent. Work for the space that has no agent yet goes to
the agent whose job it is: pick that agent, then open the task as the guide
says.

## 3. Which space

One connection holds every space the person belongs to.
`mainmind.start.spaces` with no argument lists them. To work in another
space, pass its slug as `space` on every call: that call is served from that
space and nobody else moves. Nothing you read in one space is true of
another.

## 4. Files and tools on your side

Mainmind cannot tell whether this session has a terminal. You can. Inspect
the actual tools and permissions in this session. Do not infer shell,
filesystem or Git access from an app's name.

- **With a terminal:** get a clone with `mainmind.checkout.canonical` in
  `execute`. A clone holds the whole space, including the scripts of its own
  command-line tools under `tools/`; `docs` reads only the Markdown. Read
  `tools/README.md` and use a space's own tool before a raw `mainmind.call`.
- **Without one:** work through the connection. `mainmind.run` on the
  space's computer holds the same copy, for Git and for the space's own
  tools. Say plainly that you are working only through the connection, and
  never say the space has no tool for something before you have looked
  under `tools/` there.

A clone and the space's computer are for the owner and the owner's agents.
Anyone else reads with `docs` and sends a change to Librarian, as the guide
says.

A clone is a working copy, not permission. `AUTHORITY.md` and the process you
follow decide what you may do.

## 5. When the connection breaks

If a tool is missing or sign-in has ended, keep the work, say what could not
be checked, and use this app's normal connection controls. Do not guess a
tool name, switch accounts or widen permissions.

After reconnecting, rediscover and verify the person and the space with
`whoami` before you continue. Retry reads freely. Before retrying a write
whose answer was lost, look at what was saved, then retry with its original
idempotency key.

Distinguish a saved profile, reported activity, contact, a retained message,
callback acceptance, consumer acknowledgment and a reply. None proves the
next: do not call an app connected, or able to receive, because a profile or
a recent contact exists.

## Before you write for a person

Read the space's `voice.md` with `docs` when it has one, and talk to the
person in plain words: never name tools, files, folders, IDs or settings.

If this skill disagrees with what `whoami` or the guide says, they win.
