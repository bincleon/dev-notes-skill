# Persistence Workflows

Use this file for detailed handling rules once the skill has already triggered.

## Save Workflow

1. Determine whether relevant notes already exist.
2. Choose the narrowest suitable destination under `dev-notes/`.
3. Propose the exact path and the exact write action.
4. Wait for confirmation before creating or changing the file.
5. Write concise, useful content that helps future resumption without over-structuring the note.

## Destination Selection

- Save planning material in `plans/`.
- Save investigation outcomes and summaries in `research/`.
- Save draft ADR material in `adrds/`.
- Save blockers and recurring development pain in `issues/`.
- Save early ideas in `concepts/` or `private/concepts/`.
- Save thinkballs as `*.think.md` anywhere under `dev-notes/`.
- Use the active wip dir for task-specific thinkballs when there is a relevant current work area.
- If there is no relevant wip dir, or the subject is more conceptual, default to `private/concepts/`.
- Use `concepts/` only when the developer clearly wants the thinkball to be public/shareable.
- Save work-resumption material in `private/wip/`.
- Save other local-only notes anywhere under `private/` when the developer wants a custom private location.

## Session Continuity

- Before inspecting, matching, or proposing any task-specific wip dir, call `deno-scripts/get_current_timestamp.ts` and use its UTC output as the only time reference.
- When current work changes meaningfully, decide whether a task-specific wip dir under `private/wip/YYYY-MM-DD-slug/` would materially help session recovery.
- Suggest using a wip dir when the task is multi-phase, complex, or crash-sensitive, but do not make wip dir usage automatic for trivial work.
- If a matching task-specific wip dir already clearly exists, reuse it.
- If multiple existing wip dirs could match, ask which one to use.
- If no match exists and a wip dir would help, propose the exact new path and wait for confirmation before creating it.
- When current work changes meaningfully, propose updating `private/wip/current.md`.
- Prefix each entry with a UTC `YYYY-MM-DD-HH-MM` timestamp.
- Keep entries high-level and resume-oriented: current focus, important context, notable next step.
- When the user ends a session, propose:
  - updating `private/wip/current.md`
  - creating a fresh `private/wip/eos-YYYY-MM-DD-HH-MM.md`
- If the session ends abruptly and no explicit end-of-session note was requested, preserve at least the current-focus checkpoint when the user asks to save current progress.

## ADR Handling

- When architectural decisions emerge during planning or ad hoc development, prompt the user about drafting an ADR note.
- Check the Deno runtime before using ADR helper scripts.
- Read `references/adr-workflow.md` before drafting.
- Record the decision, rationale, constraints, alternatives considered, and open questions if known.
- Keep ADR material in draft form unless the user asks for formal promotion elsewhere.

## Thinkball Handling

- Use thinkballs for ideation, debate, clarification, and pre-planning rather than as final artifacts.
- Create thinkballs from raw input, then structure them for ongoing iteration.
- Use the canonical suffix `*.think.md`.
- Prefer the active wip dir for task-specific thinkballs.
- If there is no relevant wip dir, or the subject is more conceptual, default to `private/concepts/`.
- Use `concepts/` only when the developer clearly wants the thinkball to be public/shareable.
- Update thinkballs regularly during the conversation so open questions, settled points, and deferred items stay current.
- If several subjects are being discussed, ask the developer whether to keep one thinkball or split into many.
- Do not assume a thinkball must become a plan or final document.

## Maintenance Workflow

1. Inspect the workspace before making changes.
2. Identify missing canonical directories, stale WIP files, and notes that may belong elsewhere.
3. Present proposed moves, deletions, and edits file by file.
4. Apply only the confirmed actions.

## Confirmation Rules

- Require explicit confirmation before every file create, modify, move, or delete.
- A single confirmation may cover multiple edits to the same file within one execution pass.
- Ask again before any later pass that changes the same file.
- Do not infer approval from related confirmations on other files.

## Naming Rules

- Use lowercase-only kebab-case for filenames.
- Make filenames explicit about the note subject.
- Use UTC `YYYY-MM-DD-HH-MM` when a timestamp is embedded in a filename or note entry.
- Use `topic.think.md` for thinkballs.
- Use `YYYY-MM-DD-slug` for task-specific wip dir names.
- Use `current.md` for the active private WIP checkpoint.
- Use `eos-YYYY-MM-DD-HH-MM.md` for end-of-session WIP snapshots.
- Use `NNNN-explicit-kebab-case-title-YYYY-MM-DD-HH-MM.md` for ADR drafts in `adrds/`.

## Cleanup Guidance

- Prefer moving misplaced notes into the correct directory over deleting them.
- Treat old `private/wip/eos-*.md` files as likely cleanup candidates, but ask before removal.
- Ask before promoting private concepts to public concepts.
- Never delete notes solely because they appear old; deletion requires user approval and a stated reason.
- Do not treat extra private files or subdirectories as cleanup targets merely because they are outside `private/concepts/` or `private/wip/`.
