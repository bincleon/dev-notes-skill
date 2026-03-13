# dev-notes-skill

A portable AI agent skill for managing a lightweight `dev-notes/` workspace inside a repo.

## What’s in this repo

- `dev-notes-skill/` — the skill (entrypoint: `dev-notes-skill/SKILL.md`, plus references, templates, Deno helpers, and UI metadata)
- `dev-notes/` — this repo’s own working `dev-notes/` directory, used while developing the skill itself
- `readme-sample.md` — local sample used as a style/reference input while writing this README

## How to use

Make `dev-notes-skill/` available to your agent as a skill directory.
Use it when you want the agent to bootstrap or manage `dev-notes/` in a repo.
Use it to save plans, research, concepts, issues, ADR drafts, and private WIP state under the repo-root `dev-notes/` directory.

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
