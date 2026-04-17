---
name: dev-notes
description: Manage a single repo-root dev-notes workspace that captures and maintains development byproducts with minimal user overhead. Trigger this skill when the user mentions dev-notes, dev note(s), public/private dev note(s), wip, wips, wip dir(s), thinkball(s), concepts, private concepts, or public concepts; then load only the relevant reference docs before acting. Use when Codex needs to bootstrap or maintain dev-notes/, persist planning documents, research summaries, developer notes or todos, brainstorming concepts, thinkballs, ADR draft candidates, or end-of-session work-in-progress notes, or when Codex should read existing dev-notes to recover project context across sessions. Use only for the canonical repo-root dev-notes directory and require explicit user confirmation before every file creation, modification, move, or deletion.
---

# Dev Notes

## Version

Installed skill version: `v1.0.0`

## Overview

Use this skill to keep repo-scoped development notes organized, lightweight, and recoverable across work sessions. Minimize the developer's note-management overhead while preserving a single source of truth under the repo-root `dev-notes/` directory.

## Core Rules

- Treat `dev-notes/` at repo root as the only valid managed workspace.
- Never create, modify, move, or delete a file without explicit user confirmation for that file.
- Never store secrets or sensitive information, even if the user asks.
- Never turn `dev-notes/` into a rigid task tracker. Preserve lightweight, organic notes.
- Treat `dev-notes/private/` as free-form beyond the canonical `private/concepts/` and `private/wip/` directories. Allow additional private files and subdirectories when the developer wants them.
- Treat `wip dir` and `wip dirs` in user language as referring to task-specific subdirectories under `dev-notes/private/wip/`.
- Treat `thinkball` and `thinkballs` as temporary ideation files with the canonical suffix `*.think.md`.
- When privacy is unclear, ask whether content should be public or private. If the scope is still blurry, prefer private.
- Read [references/deno-runtime.md](references/deno-runtime.md) before running helper scripts.
- Read [references/dev-notes-layout.md](references/dev-notes-layout.md) before bootstrapping the directory, choosing a destination, or checking whether the structure is valid.
- Read [references/persistence-workflows.md](references/persistence-workflows.md) before saving session notes, handling concepts, or doing maintenance and cleanup work.
- Read [references/thinkballs.md](references/thinkballs.md) before creating or updating a thinkball.
- Read [references/adr-workflow.md](references/adr-workflow.md) before drafting an ADR or deciding whether a decision merits one.

## Trigger Language

- Treat `dev-notes`, `dev note`, `dev notes`, `private dev note`, `private dev notes`, `public dev note`, and `public dev notes` as explicit triggers for this skill.
- Treat `wip`, `wips`, `wip dir`, and `wip dirs` as explicit triggers for the wip-dir workflow. Read `references/dev-notes-layout.md` and `references/persistence-workflows.md` before acting.
- Treat `thinkball` and `thinkballs` as explicit triggers for thinkball handling. Read `references/thinkballs.md` before acting.
- Treat `concept`, `concepts`, `private concepts`, and `public concepts` as explicit triggers for concept-placement decisions. Read `references/dev-notes-layout.md` and `references/persistence-workflows.md` before acting.
- When one of these trigger terms appears, do not make assumptions from generic language alone. Read the relevant reference doc or docs first, then act.
- If the request is still ambiguous after reading the relevant reference doc or docs, ask the developer instead of guessing.

## Operating Flow

### 1. Reuse Existing Context

- Inspect `dev-notes/` before recreating research, plans, concepts, or rationale that may already exist.
- Prefer continuing or updating existing notes over creating near-duplicate files.
- Surface relevant existing notes early when they can help the current development task.

### 2. Bootstrap Only When Needed

- Check the Deno runtime first with `sh deno-scripts/check_deno.sh`.
- If browsing is available, verify the latest official Deno release first and then run `sh deno-scripts/check_deno.sh --expected-version <latest-official-version>`.
- If Deno is missing or outdated, offer installation or upgrade only after checking the latest official Deno release and install guidance from the sources listed in `references/deno-runtime.md`.
- If `dev-notes/` does not exist, propose bootstrapping the canonical structure first.
- Preview bootstrap actions with `deno run --config deno-scripts/deno.json --no-prompt --allow-read=<repo-root> deno-scripts/bootstrap_dev_notes.ts --repo-root <repo-root>`.
- Apply bootstrap actions only after the user confirms the affected paths.
- Use `deno run --config deno-scripts/deno.json --no-prompt --allow-read=<repo-root> --allow-write=<repo-root>/dev-notes,<repo-root>/.gitignore deno-scripts/bootstrap_dev_notes.ts --repo-root <repo-root> --apply --allow <relative-path>` with one `--allow` per confirmed path.

### 3. Persist Byproducts Deliberately

- Persist planning output under `plans/`.
- Persist research findings, summaries, and investigation outcomes under `research/`.
- Persist draft ADR material under `adrds/` after architectural decisions are made or when a decision should be captured for later formalization.
- Persist recurring blockers, setup pain, strange repo behavior, and development pitfalls under `issues/`.
- Persist early-stage ideas under `concepts/` or `private/concepts/` depending on visibility.
- Persist iterative ideation and pre-planning work in `*.think.md` files, typically inside the active wip dir for task-specific work, or under `private/concepts/` for more conceptual subjects unless the developer wants another location under `dev-notes/`.
- Persist private session state under `private/wip/`.
- Allow other private notes and private subdirectories when the user wants a local-only place that does not fit the public structure.
- If the correct destination is ambiguous, ask before writing.

### 4. Handle Session Continuity

- Before inspecting, matching, or proposing any wip dir, call `deno run --config deno-scripts/deno.json --no-prompt deno-scripts/get_current_timestamp.ts` and use its UTC output as the only time reference.
- When work starts or a new focus emerges, decide whether a task-specific wip dir would materially help with multi-phase, complex, or crash-sensitive work. Do not push wip dir usage for trivial tasks.
- If a wip dir would help, inspect `dev-notes/private/wip/` for an obvious matching task directory before proposing a new one.
- If no obvious match exists, propose a new wip dir under `dev-notes/private/wip/YYYY-MM-DD-slug/`, where `YYYY-MM-DD` comes from the UTC timestamp helper and `slug` is a short kebab-case task description.
- If multiple existing wip dirs could match, ask the developer which one to use.
- Create a new wip dir only after proposing the exact path and receiving explicit confirmation for that directory.
- When a wip dir is active, treat phrases like `make a wip dir for this`, `put it in the wip dir`, or similar lowercase wording as referring to that task-specific directory.
- Continue using `dev-notes/private/wip/current.md` as the repo-level recovery pointer unless the developer asks for a different pattern.
- When work starts or a new focus emerges, propose updating `dev-notes/private/wip/current.md` with a UTC `YYYY-MM-DD-HH-MM` timestamp and a short summary of current work.
- When the user ends a work session, propose creating `dev-notes/private/wip/eos-YYYY-MM-DD-HH-MM.md` and updating `current.md` in the same pass.
- Treat `private/wip/` as the recovery point for unfinished work, not as a permanent archive.

### 5. Use Thinkballs Deliberately

- Suggest a thinkball when the developer is dumping raw ideas, brainstorming, iterating on open questions, or doing pre-planning that would benefit from crash-safe persistence.
- Create thinkballs from raw dumps, then immediately structure them without hijacking the conversation.
- Use the canonical filename suffix `*.think.md`.
- Allow thinkballs anywhere under `dev-notes/`.
- Prefer the active wip dir for task-specific thinkballs.
- If there is no relevant wip dir, or the subject is more conceptual than task-specific, prefer `private/concepts/` by default.
- Use `concepts/` only when the developer clearly wants the thinkball to be public/shareable.
- If the conversation touches multiple subjects and separate thinkballs may help, ask the developer whether to use one thinkball or many.
- Keep thinkballs relevant to the current conversation by updating them regularly during ideation. Do not wait until the end.
- Do not require a thinkball to produce a plan or final document. The developer decides what happens next.
- Treat thinkballs as temporary working files that may remain in place, be revisited later, be moved, or be deleted only after the developer confirms.

### 6. Draft ADRs Deliberately

- When planning or implementation surfaces a non-trivial architectural decision, ask the developer whether it warrants a draft ADR.
- Do not create ADR drafts automatically. The developer decides whether to record them.
- Use `deno run --config deno-scripts/deno.json --no-prompt --allow-read=<repo-root>,<skill-root> deno-scripts/create_adr_draft.ts --repo-root <repo-root> --title <title>` to preview the proposed ADR filename and template content.
- After the developer confirms the exact file, create it with `deno run --config deno-scripts/deno.json --no-prompt --allow-read=<repo-root>,<skill-root> --allow-write=<repo-root>/dev-notes/adrds deno-scripts/create_adr_draft.ts --repo-root <repo-root> --title <title> --apply --allow dev-notes/adrds/<filename>`.
- Keep ADR drafts in `dev-notes/adrds/` with the filename pattern `NNNN-explicit-kebab-case-title-YYYY-MM-DD-HH-MM.md`.

### 7. Maintain the Workspace

- Audit the structure before cleanup or reorganization work with `deno run --config deno-scripts/deno.json --no-prompt --allow-read=<repo-root> deno-scripts/audit_dev_notes.ts --repo-root <repo-root>`.
- Propose moves, deletions, renames, and consolidations before making them.
- Require explicit confirmation for every file that will be changed, moved, created, or deleted.
- During maintenance, consider whether old `private/wip/eos-*.md` files should be removed after the user confirms they are no longer useful.
- During maintenance, consider whether private concepts should be removed, retained, or promoted to public concepts only after asking the user.
- Do not treat extra files or subdirectories under `private/` as structural violations just because they are outside the canonical private subdirectories.

## Confirmation Protocol

- Before any write, show the exact target path and the intended action.
- For content edits, one confirmation may cover multiple changes to the same file within the same pass.
- If the file will be changed again later, ask again.
- For maintenance work, separate analysis from execution: inspect first, then ask, then act.
- If the user rejects a proposed write, do not create a fallback file without asking.

## Naming and Scope Guidance

- Use lowercase-only kebab-case for filenames.
- Use explicit filenames that make the note's topic obvious.
- When a timestamp is part of a filename or note entry, use UTC `YYYY-MM-DD-HH-MM`.
- Reserve `current.md` for the current private WIP checkpoint and `eos-YYYY-MM-DD-HH-MM.md` for end-of-session WIP snapshots.
- Use `topic.think.md` for thinkballs.
- Use `YYYY-MM-DD-slug/` for task-specific wip dirs under `dev-notes/private/wip/`.
- Use `NNNN-explicit-kebab-case-title-YYYY-MM-DD-HH-MM.md` for ADR drafts in `adrds/`.
- Prefer stable notes that accumulate useful context over disposable one-off dumps, except in `private/wip/` where short-lived WIP files are expected.
- Avoid inventing heavy templates unless the user asks for stricter structure.
- Keep public notes shareable and non-sensitive.

## Resources

- `deno-scripts/check_deno.sh`: Check whether Deno is installed and optionally compare it to the currently verified official release.
- `deno-scripts/bootstrap_dev_notes.ts`: Preview or apply canonical repo-root `dev-notes/` bootstrap actions with explicit Deno permissions and per-path allow lists.
- `deno-scripts/audit_dev_notes.ts`: Inspect an existing `dev-notes/` workspace and report missing structure, suspicious paths, and naming issues without modifying anything.
- `deno-scripts/create_adr_draft.ts`: Preview or create ADR drafts with sequential numbering, explicit kebab-case titles, and timestamped filenames.
- `deno-scripts/get_current_timestamp.ts`: Return the current UTC timestamp and UTC date for reliable wip dir and note timestamping workflows.
- `references/deno-runtime.md`: Deno runtime requirements, official install sources, and permission expectations for the helper scripts.
- `references/dev-notes-layout.md`: Canonical directory contract, privacy rules, and `private/wip/` conventions.
- `references/persistence-workflows.md`: Practical save, maintenance, and session-continuity rules.
- `references/thinkballs.md`: Thinkball purpose, naming, lifecycle, and recommended structure.
- `references/adr-workflow.md`: Skill-specific ADR rules for prompting, naming, and draft creation.
- `references/adr-template.md`: Draft ADR template used by the helper script.

## Troubleshooting

- If `dev-notes/` appears in multiple locations, manage only the repo-root copy and tell the user about the mismatch.
- If bootstrap or maintenance would touch many files, break the work into reviewable chunks and confirm each affected file before changing it.
- If a note belongs to both public and private scopes, ask the user which version should exist rather than splitting it automatically.
