# Thinkballs

Use this file for thinkball-specific rules and expectations.

## Purpose

- A thinkball is a temporary, subject-scoped ideation file used during brainstorming, debate, clarification, and pre-planning.
- Thinkballs are for crash-safe iterative persistence of evolving ideas, questions, tensions, and partial answers.
- Thinkballs do not have to produce a plan or final document. The developer decides what happens after the ideation work.

## Naming

- Use the canonical suffix `*.think.md`.
- Prefer explicit, topic-oriented names such as `api-shape.think.md` or `migration-constraints.think.md`.
- Keep names lowercase and kebab-case before the `.think.md` suffix.

## Location

- Thinkballs are allowed anywhere under `dev-notes/`.
- The natural default location is the active task-specific wip dir when one exists and the subject is tied to current work.
- If there is no relevant wip dir, or the subject is more conceptual than task-specific, prefer `private/concepts/`.
- Use `concepts/` only when the developer clearly wants the thinkball to be public/shareable.
- If the developer wants a thinkball somewhere else in `dev-notes/`, follow that preference.

## When To Suggest One

- Suggest a thinkball when the developer dumps raw ideas or notes and wants help structuring them.
- Suggest a thinkball when the discussion is exploratory, ambiguous, or likely to involve multiple rounds of clarification.
- Suggest a thinkball for pre-planning and micro-planning work where open questions and unresolved issues need to stay visible.
- Do not push thinkballs for trivial one-shot tasks.

## Creation and Update Rules

- Create thinkballs from the developer's raw input.
- After creation, structure the file so it supports ongoing ideation without taking over the conversation.
- Update the thinkball regularly during the conversation so it stays relevant to the current state of the discussion.
- Prioritize persisting newly settled points, newly discovered questions, and deferred items before they are lost.
- Do not wait until the end of the conversation to catch up the file.
- If multiple subjects emerge, ask the developer whether to use one thinkball or many.

## Recommended Structure

- `summary`
- `raw input`
- `working interpretation`
- `open questions`
- `issues / tensions`
- `deferred items`
- `settled points`
- `next steps`

## Behavioral Guidance

- Use the thinkball as working memory for one subject, not as a final polished artifact.
- Keep unresolved issues explicit instead of hiding them in prose.
- Record deferred questions so the conversation can circle back later.
- Treat thinkballs as temporary working files that may remain in place, be revisited later, be moved, or be deleted only with developer approval.
