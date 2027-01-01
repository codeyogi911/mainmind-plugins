# Mainmind plugins

Connect your AI app to your [Mainmind](https://mainmind.app) space. MIT licensed.
There is no secret in here: you sign in with your email in the browser, and your
own role decides what the app may see and do.

Moving from one AI app to another? Connect Mainmind in the new one and ask it to
carry on. The work, the rules and what your space knows are already there.

## Install

| App | How |
|---|---|
| **Claude Code** | `/plugin marketplace add codeyogi911/mainmind-plugins`, then `/plugin install mainmind@mainmind` |
| **Codex** | `codex plugin marketplace add codeyogi911/mainmind-plugins`, then `codex plugin add mainmind@mainmind`. To update: `codex plugin marketplace upgrade mainmind`, then add it again. [More](plugins/mainmind-codex/README.md) |
| **ChatGPT** | In [Plugins](https://chatgpt.com/plugins), choose **+ → Add custom MCP server** and give it `https://mainmind.app/mcp`. The packaged version is not in OpenAI's directory yet |
| **Cursor** | For a team, an admin opens **Dashboard → Plugins & MCPs → Add Marketplace → Import from Repo** and gives this repository's address. On your own, copy `plugins/mainmind-mount` to `~/.cursor/plugins/local/mainmind` and restart Cursor |
| **Grok** | Grok Build takes the plugin; Grok on the web takes a connector. [Both setups](plugins/mainmind-grok/README.md) |
| **Muse** | A connector. [What is known so far](plugins/mainmind-muse/README.md) |
| **Anything else** | Give it the address `https://mainmind.app/mcp`. An app that reads [Agent Plugins](https://agent-plugins.org) can load `plugins/mainmind-mount` |

That one address holds every space you belong to. Steps for each app are in the
[Mainmind docs](https://mainmind.app/docs/harnesses). What has been tested, and
what has not, is in [HOST-COMPATIBILITY.md](HOST-COMPATIBILITY.md).

**Check that it works:** ask the app to call `whoami`. It should name you and your
space.

## What is inside

The connection, and six skills for apps that cannot read them from Mainmind yet:

- `mainmind-start`: how to begin, and to use a Git checkout when the app can.
- `sync`: record what changed for a goal, and pass work to another app.
- `morning-brief`: what needs you, what is moving and what finished.
- `improvement-loop`: points to the one guide on how a space gets better.
- `mainmind-wake`: for an always-on app that checks for messages.
- `connections-and-secrets`: add a business login without pasting a secret in chat.

Changing this repository? Start with [AGENTS.md](AGENTS.md).
