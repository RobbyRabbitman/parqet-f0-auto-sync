---
name: adr-governance
description: >
  Use this skill whenever work in this repository could imply an architecture
  decision record (ADR) need — during discussion, planning, reasoning, review,
  or implementation. Contains binding architecture decisions that all code,
  configuration, structure, and durable conventions must respect. Trigger this
  skill for both file changes and no-edit conversations that establish policies,
  boundaries, defaults, or long-lived rules.
---

This repository has binding architecture decisions (ADRs). Every change must be consistent with them.

## ADR triage gate (mandatory)

Before making edits, perform ADR triage and record one explicit outcome:

- `ADR required` -> create or update ADR(s) in same task.
- `No ADR required` -> include one-sentence reason.

Do not skip this gate for "small" changes if behavior, boundaries, or conventions move.

Use this triage test:

1. Hard to reverse later?
2. Surprising without context?
3. Real trade-off between alternatives?

If all three are true, ADR is required.
If unsure, default to creating a **proposed** ADR.

## Trigger catalog (when to assume ADR may be needed)

Run ADR triage whenever a change touches any of these:

- Dependency policy, package manager/toolchain policy, engine/runtime policy.
- Import boundaries, package export surfaces, public config API usage guidance.
- Build/lint/test/doc generation defaults, task names, CI/CD behavior, release workflow.
- Monorepo/workspace structure, package naming/location conventions, source layout conventions.
- Security/compliance/operational constraints not obvious from code.
- Documentation guidance that changes how consumer packages should be built or configured.

These triggers are scope-agnostic: apply for both repo-wide and package-level decisions.

## Conversation-stage triggers (before edits)

ADR triage is not limited to file changes. Run triage during discussion/planning when:

- User proposes a new repo/package convention or "rule of thumb".
- User asks "should we always/never" for tooling, structure, or package boundaries.
- A review comment introduces a durable policy, not a one-off fix.
- You identify a recurring pain point and propose a persistent default.

If conversation reveals an architectural decision but implementation is deferred,
create a **proposed** ADR immediately so decision context is not lost.

## Reasoning-stage triggers (internal)

Internal reasoning can also reveal ADR candidates.

- If your analysis infers a durable policy or boundary, run ADR triage immediately.
- Do not keep ADR conclusions only in internal reasoning; externalize them as:
  - ADR triage statement in response output, and
  - ADR file (or proposed ADR) when required.
- If uncertain whether inferred policy is architectural, prefer `ADR required` with `proposed` status.

Rationale: internal reasoning is not a durable project artifact; ADRs are.

## How to use

1. Read `docs/decisions/toc.md` to understand which repo-wide decisions exist.
2. If the change targets a specific package, also check for a package-level TOC at `<package>/docs/decisions/toc.md`. Package-level ADRs apply only within that package.
3. To discover **all** package-level ADRs across the repo, scan for `**/docs/decisions/toc.md`.
4. Read the full ADR at the listed path if you need detail on a specific decision.
5. Respect all decisions with status **accepted** — both repo-wide and package-level.
6. If a change conflicts with an accepted ADR, do not silently deviate — instead explain why the ADR should be revised and propose an update to it.

## Required output format

Before implementation, include a compact ADR triage statement:

- Scope: `repo-wide` or `<package>`.
- Result: `ADR required` or `No ADR required`.
- Reason: one sentence.

If `ADR required`, invoke `adr-authoring` and complete ADR + TOC updates in the same task.
