# Start here

This public repository packages [Mainmind](https://mainmind.app) for each AI
app: the connection, and six skills for the apps that cannot yet read skills
from Mainmind itself. Nothing else belongs here.

**What Mainmind tells an agent is not written here.** Its instructions, guide,
tools and skills come from the
[mainmind repository](https://github.com/codeyogi911/mainmind) and are served on
connecting. Where a file here disagrees with what Mainmind serves, Mainmind is
right: fix the file. Never add a rule about how to work, or a second guide.

| To change | Edit | Never edit |
|---|---|---|
| A shared skill | The one in `product-skills/` in mainmind first, then `skills/<name>/SKILL.md` to say the same. `improvement-loop` only points to the guide Mainmind serves | The copies in `.agents/skills/` and `plugins/*/skills/` |
| The setup skill and labels only OpenAI's apps need | `tools/openai-skills/` | The copies in `plugins/mainmind-codex/` |
| How one app loads the package | `plugins/<app>/`: its manifest, its server file, its README | |
| Which apps are tested, and what is not proven | [HOST-COMPATIBILITY.md](HOST-COMPATIBILITY.md), with the date checked | A claim that an app works without a run that showed it |
| How a person installs it | [README.md](README.md) | |
| Answers for a directory's review form | `submissions/` | |

| App | Folder | Files that app reads |
|---|---|---|
| Claude | `plugins/mainmind` | `.claude-plugin/plugin.json`, `.mcp.json`. No skills: Claude reads them from Mainmind |
| ChatGPT, Codex | `plugins/mainmind-codex` | `plugin.json`, `mcp.json` |
| Cursor, Agent Plugins | `plugins/mainmind-mount` | `.cursor-plugin/plugin.json` with `cursor-mcp.json`; `plugin.json` with `mcp.json` |
| Grok Build | `plugins/mainmind-grok` | `.grok-plugin/plugin.json`, `.mcp.json` with type `http`, where Agent Plugins needs `streamable-http` |
| Muse | `plugins/mainmind-muse` | None: a submission form takes the address |

## How a change goes

1. `npm ci --ignore-scripts`, edit the source, then `npm run sync`.
   The skills are written in the mainmind repository, in `product-skills/`: change
   them there, then run `npm run sync -- --from ../mainmind`.
2. If a package changed, raise the version in `package.json` and in every
   manifest that carries one; installed apps update only on a new version.
3. `npm run check`. It fails on an edited copy, a manifest no app reads, and a
   missing one an app needs. An app's file format follows that vendor's own page,
   never a guess.
4. Open a pull request, get one review, merge. Then install it in that app and ask for
   `whoami`: a listed tool is not proof, a named person and space are.

This repository is public. No secret, no company's or person's facts, and no
claim about price or what Mainmind promises without the owner's word.
