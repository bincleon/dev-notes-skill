# Deno Runtime

Use this file for Deno runtime expectations and installation guidance for this skill.

## Why Deno

- The helper scripts are written in Deno TypeScript to avoid Python bytecode caches and to make file-system permissions explicit at execution time.
- Prefer `deno run --no-prompt` with narrow `--allow-read` and `--allow-write` flags.

## Runtime Check

- Before running any helper script, run `sh deno-scripts/check_deno.sh`.
- If browsing is available and the runtime is missing or needs an upgrade, verify the current stable release against the official Deno releases page and then run `sh deno-scripts/check_deno.sh --expected-version <latest-official-version>`.
- If browsing is not available, prefer the official install docs and `deno upgrade`, which fetches the latest release from the official GitHub releases.

## Official Sources

- Installation docs: `https://docs.deno.com/runtime/getting_started/installation/`
- Releases page: `https://github.com/denoland/deno/releases`
- Example verified on 2026-03-10: the official releases page showed `v2.7.4`. Re-check instead of hard-coding this long-term.

## Install and Upgrade Guidance

- On macOS/Linux, prefer the official shell installer from the install docs.
- To verify a successful installation, run `deno --version`.
- To upgrade an existing install, use `deno upgrade`.
- `bootstrap_dev_notes.ts` needs write access to `<repo-root>/dev-notes` and `<repo-root>/.gitignore`.
- `audit_dev_notes.ts` only needs read access to `<repo-root>/dev-notes` and `<repo-root>/.gitignore`.
- `create_adr_draft.ts` needs read access to `<repo-root>/dev-notes` and the skill directory, plus write access to `<repo-root>/dev-notes/adrds`.
- `get_current_timestamp.ts` does not read or write project files and returns the current UTC timestamp and UTC date for note workflows.
