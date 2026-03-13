# ADR Workflow

Use this file for the skill's ADR drafting rules and official-reference pointers.

## Purpose

- Capture architecturally relevant decisions while the reasoning is still fresh.
- Keep ADR drafting lightweight and integrated into normal planning and development flow.
- Store draft ADRs in `dev-notes/adrds/`.

## Trigger Guidance

- During planning, notice non-trivial design or architectural decisions and ask the developer whether the decision warrants a draft ADR.
- During ad hoc implementation work, do the same when a meaningful architectural choice emerges outside a formal planning step.
- The developer decides whether to record the ADR. Do not create one automatically.

## What Merits a Draft ADR

- Technology choices with significant impact.
- Architectural style or structure decisions.
- Security approach decisions.
- Decisions that were controversial or debated.
- Decisions that might be revisited later.

## What Usually Does Not Merit a Draft ADR

- Obvious low-impact choices.
- Decisions forced entirely by external constraints.
- Standard framework usage with no meaningful trade-off.

## Required Content

- Context: why the decision came up.
- Decision: what was chosen.
- Alternatives considered: what else was on the table and why it was ruled out.
- Consequences: trade-offs, gains, losses, follow-on effects.

Focus on the rationale and trade-offs, not just the final choice.

## Official Reference

- For the official ARC42 Section 9 guidance, read: `https://docs.arc42.org/section-9/`
- For the arc42 FAQ on licensing generated architecture docs, read: `https://faq.arc42.org/questions/A-11/`

Use the official source for exact wording and current guidance instead of relying on this repository as a mirror.

## Template

- Use `references/adr-template.md` as the draft template.

## File Naming

- Use the pattern `NNNN-explicit-kebab-case-title-YYYY-MM-DD-HH-MM.md`.
- Use lowercase-only kebab-case for the title segment.
- Make the title explicit about the decision.
- Determine the next `NNNN` value by checking the highest existing number in `dev-notes/adrds/`.

## Status Handling

- Default new ADRs to `Draft`.
- Treat ADRs as living documents: supersede later instead of deleting history.

## Creation Workflow

1. Confirm with the developer that a draft ADR should be created.
2. Inspect `dev-notes/adrds/` for the next sequence number.
3. Propose the exact target filename.
4. Use `deno run --config deno-scripts/deno.json --no-prompt --allow-read=<repo-root>,<skill-root> deno-scripts/create_adr_draft.ts --repo-root <repo-root> --title <title>` to preview the file path and content.
5. After the developer confirms the target file, apply the creation with `deno run --config deno-scripts/deno.json --no-prompt --allow-read=<repo-root>,<skill-root> --allow-write=<repo-root>/dev-notes/adrds deno-scripts/create_adr_draft.ts --repo-root <repo-root> --title <title> --apply --allow dev-notes/adrds/<filename>`.

## Confirmation Rule

- Creating an ADR draft is still a file creation and requires explicit confirmation for that file before writing it.
