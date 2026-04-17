# Dev Notes Layout

Use this file as the canonical directory contract for the repo-root `dev-notes/` workspace.

## Rules

- Manage exactly one `dev-notes/` directory per repository.
- Place it at repo root only.
- Treat `dev-notes/private/` as local-only and ensure the repo `.gitignore` contains `dev-notes/private`.
- Treat `dev-notes/private/` as free-form beyond the canonical subdirectories. Additional private files and nested directories are allowed.
- Never store secrets or sensitive information anywhere in `dev-notes/`, including under `private/`.
- Keep the system lightweight and free-form. The directories define intent, not rigid document templates.

## Canonical Structure

```text
dev-notes/
├── plans/
├── research/
├── adrds/
├── issues/
├── concepts/
└── private/
    ├── concepts/
    └── wip/
```

## Directory Purpose

### `plans/`

- Store implementation approaches, rollout ideas, migration outlines, and other cross-session planning artifacts.

### `research/`

- Store distilled findings, comparisons, summaries, and conclusions from repo-related investigation.

### `adrds/`

- Store draft architectural decision records before promotion into formal project documentation.

### `issues/`

- Store notes about repo-related blockers, recurring problems, local setup pain, strange behavior, and known pitfalls.

### `concepts/`

- Store public brainstorming material that is worth keeping visible to other contributors.
- Public thinkballs are also allowed here when the developer explicitly wants the ideation artifact to be shareable.

### `private/concepts/`

- Store brainstorming material that is still tentative, personal, or not yet ready to make public.
- Default fresh concepts here unless the developer explicitly wants them public.
- Default conceptual thinkballs here unless the developer explicitly wants them public or wants them somewhere else under `dev-notes/`.

### `private/wip/`

- Store private work-in-progress state that helps a developer resume work after leaving mid-session.
- Keep a `current.md` file with UTC `YYYY-MM-DD-HH-MM` timestamped high-level summaries of current focus.
- Store end-of-session snapshots as `eos-YYYY-MM-DD-HH-MM.md`.
- Allow task-specific wip dirs under `private/wip/YYYY-MM-DD-slug/` for multi-phase, complex, or crash-sensitive work.
- Thinkballs often fit naturally inside the active task-specific wip dir, but they are not restricted to it.
- For conceptual subjects not tied to the current task, `private/concepts/` is usually a better default than a wip dir.
- Treat `wip dir` and `wip dirs` in user language as referring to these task-specific subdirectories.
- Resolve the current time for wip dir workflows with `deno-scripts/get_current_timestamp.ts` and use its UTC output instead of model-inferred time.
- Reuse an obvious matching wip dir when possible instead of creating a duplicate.
- Create a new task-specific wip dir only after proposing the exact path and receiving explicit user confirmation.
- Treat old WIP files as cleanup candidates during maintenance, but only remove them after asking the user.

### Other `private/` content

- Allow any additional private files and subdirectories the developer wants.
- Use them for local-only scratch material that does not belong in the public structure.
- Do not require these extra private paths to follow a fixed schema.

## Privacy and Sharing

- Public directories should stay broadly shareable within the repo context.
- When public vs private scope is unclear, ask the user.
- If ambiguity remains after asking, prefer private.

## Naming

- Use lowercase-only kebab-case for filenames throughout `dev-notes/`.
- Make filenames explicit about the note topic instead of relying on vague names.
- Use UTC `YYYY-MM-DD-HH-MM` when a timestamp is part of a filename or note entry.
- Use `topic.think.md` for thinkballs anywhere under `dev-notes/`.
- Use `YYYY-MM-DD-slug` for task-specific wip dir names.
- Treat `current.md` and `eos-YYYY-MM-DD-HH-MM.md` as the canonical `private/wip/` filename exceptions.
- Use `NNNN-explicit-kebab-case-title-YYYY-MM-DD-HH-MM.md` for ADR drafts in `adrds/`.
