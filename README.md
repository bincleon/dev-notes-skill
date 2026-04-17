# dev-notes-skill

A portable AI agent skill for managing a lightweight repo-root `dev-notes/` workspace with explicit persistence workflows for dev notes, `wip dirs`, `thinkballs`, concepts, ADR drafts, and session recovery.

## What’s in this repo

- `dev-notes-skill/` — the skill (entrypoint: `dev-notes-skill/SKILL.md`, plus references, templates, Deno helpers, and UI metadata)
- `dev-notes/` — this repo’s own working `dev-notes/` directory, used while developing the skill itself
- `readme-sample.md` — local sample used as a style/reference input while writing this README

## What the skill does

- Manages exactly one canonical repo-root `dev-notes/` directory
- Bootstraps and audits the `dev-notes/` layout with Deno helper scripts
- Persists plans, research, issues, concepts, ADR drafts, private WIP state, and `*.think.md` thinkballs
- Supports task-specific `wip dirs` under `dev-notes/private/wip/YYYY-MM-DD-slug/`
- Uses UTC timestamps for WIP and note workflows via a helper script
- Requires explicit user confirmation before any file create, modify, move, or delete

## Trigger language

The skill is intended to trigger when the user mentions terms like:

- `dev-notes`, `dev note`, `dev notes`
- `wip`, `wips`, `wip dir`, `wip dirs`
- `thinkball`, `thinkballs`
- `concept`, `concepts`, `private concepts`, `public concepts`
- `private dev note`, `private dev notes`, `public dev note`, `public dev notes`

When these appear, the skill is designed to load only the relevant reference docs before acting rather than guessing from generic language alone.

## Key workflows

- `wip dirs`: For multi-phase or crash-sensitive task work, the skill can reuse or propose task-specific WIP directories under `dev-notes/private/wip/`.
- `thinkballs`: Temporary `*.think.md` ideation files used for brainstorming, pre-planning, clarification, and crash-safe iterative persistence. They are typically stored in the active `wip dir` for task work, or in `private/concepts/` for more conceptual subjects.
- `concepts`: Public concepts live under `dev-notes/concepts/`; tentative or local-only concepts default to `dev-notes/private/concepts/`.
- `ADR drafts`: Draft ADRs live under `dev-notes/adrds/` and can be previewed/created with the helper script.
- `session recovery`: `dev-notes/private/wip/current.md` and `eos-YYYY-MM-DD-HH-MM.md` snapshots preserve resumable work state.

## How to use

Make `dev-notes-skill/` available to your agent as a skill directory.
Use it when you want the agent to bootstrap or manage `dev-notes/` in a repo, persist development byproducts with lightweight structure, and recover context across sessions.

## Helper scripts

The skill includes Deno helpers for:

- bootstrapping the canonical `dev-notes/` layout
- auditing an existing `dev-notes/` workspace
- generating UTC timestamps for WIP workflows
- previewing and creating ADR drafts

## Reuse in other repos (git subtree)

`git subtree` can only pull from a repo root, so this repo publishes a split branch named `dev-notes-skill` (repo root = the `dev-notes-skill/` directory content).

Requires `git subtree` (check with `git subtree --help`).

Vendor the skill into another repo:

```sh
# Recommended convention: agent-skills/<skill-name>
# <PATH_IN_TARGET_REPO> example: agent-skills/dev-notes
git remote add dev-notes-skill <REPO_URL>
git fetch dev-notes-skill dev-notes-skill
git subtree add --prefix=<PATH_IN_TARGET_REPO> dev-notes-skill dev-notes-skill --squash

# later updates:
git subtree pull --prefix=<PATH_IN_TARGET_REPO> dev-notes-skill dev-notes-skill --squash
```

## Devcontainers tip (mount once, expose many)

To accommodate any agentic tools, mount the skill in your project's repo under `agent-skills/<skill-name>/` and mount it read-only into whatever paths your agentic tools scan inside the container.

Path examples (tool defaults):

- Claude: `.claude/skills/<skill-name>/`
- Codex: `.agents/skills/<skill-name>/`

Example `devcontainer.json` snippet:

```json
{
  "mounts": [
    "source=${localWorkspaceFolder}/agent-skills/dev-notes,target=${containerWorkspaceFolder}/.claude/skills/dev-notes,type=bind,readonly",
    "source=${localWorkspaceFolder}/agent-skills/dev-notes,target=${containerWorkspaceFolder}/.agents/skills/dev-notes,type=bind,readonly"
  ]
}
```

Example `docker-compose.yml` snippet:

```yaml
services:
  app:
    volumes:
      # <CONTAINER_WORKSPACE> example: /workspaces/my-repo
      - ./agent-skills/dev-notes:<CONTAINER_WORKSPACE>/.claude/skills/dev-notes:ro
      - ./agent-skills/dev-notes:<CONTAINER_WORKSPACE>/.agents/skills/dev-notes:ro
```

## License

Apache-2.0. See `LICENSE`.
