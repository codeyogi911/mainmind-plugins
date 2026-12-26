#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { SKILL_ROOTS, validateSkillFrontmatter } from "./skill-frontmatter.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Tools, methods and pages Mainmind removed. A call to one only gets a sentence back saying what
// to use instead, so a skill that still names one sends the agent the long way
// round. Matched in backticks. note, why and agent_home are left out: sync
// still answers with agent_home, and "why" names a section.
const RETIRED_TOOLS = [
  "agent_session",
  "find_process", "read_node", "list_nodes", "explain_node", "page_history", "what_changed", "what_points_here",
  "keep_page", "deposit_record", "deposit_gap", "deposit_work_note", "deposit_lesson",
  "list_notes", "retract_note", "harvest_notes", "under_strain", "space_health",
  "register_agent", "adopt_agent", "sync.register", "sync.adopt", "AUTHORITY.md",
  "sync.context", "take_off", "move_files_to_storage", "save_source_file", "source_file_status",
];
const retired = new RegExp("`(?:mainmind\\.)?(" + RETIRED_TOOLS.map((name) => name.replaceAll(".", "\\.")).join("|") + ")`", "g");
function retiredNames(text, path) {
  for (const [, name] of text.matchAll(retired)) problems.push(`${relative(root, path)}: names ${name}, which Mainmind removed`);
}
// Mainmind serves the one guide to improving a space. The skill here points to
// it and stays short, so a second guide cannot grow in a published copy.
const POINTER_WORDS = 200;
let checked = 0;
const problems = [];
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.isFile() && entry.name === "SKILL.md") {
      checked += 1;
      retiredNames(readFileSync(path, "utf8"), path);
      const body = readFileSync(path, "utf8").replace(/^---\n[\s\S]*?\n---\n/, "");
      if (basename(dirname(path)) === "improvement-loop" && (body.split(/\s+/).filter(Boolean).length > POINTER_WORDS || !body.includes("mainmind://docs/improvement-loop"))) {
        problems.push(`${relative(root, path)}: must stay a pointer of ${POINTER_WORDS} words to mainmind://docs/improvement-loop`);
      }
      for (const problem of validateSkillFrontmatter(readFileSync(path, "utf8"), basename(dirname(path)))) {
        problems.push(`${relative(root, path)}: ${problem}`);
      }
    }
  }
}
for (const path of SKILL_ROOTS) walk(join(root, path));
if (problems.length) {
  for (const problem of problems) console.error(`FAIL ${problem}`);
  process.exit(1);
}
console.log(`PASS metadata for ${checked} shipped skills across ${SKILL_ROOTS.length} roots`);
