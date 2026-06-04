---
name: adr-authoring
description: >
  Create, update, or supersede Architecture Decision Records (ADRs) in this
  repository. Use this skill when the user asks to document a new architecture
  decision, propose a change to an existing decision, or when a task reveals
  that a new decision needs to be recorded — even if the user doesn't explicitly
  say "ADR" or "architecture decision."
---

## ADR format

Every ADR in this repo follows the Nygard format. Read the template at `assets/adr-template.md` and use it as the basis for every new ADR.

## Procedure

### Determine scope

Before creating an ADR, decide whether it is **repo-wide** or **package-scoped**:

- **Repo-wide** (constrains multiple packages or repo structure) → `docs/decisions/records/`
- **Package-scoped** (constrains only one package's internals) → `<package>/docs/decisions/records/`

When in doubt, prefer the repo-wide location.

### Steps

1. **Determine the next number.** Read the relevant `toc.md` (`docs/decisions/toc.md` for repo-wide, `<package>/docs/decisions/toc.md` for package-scoped) and use the next sequential number. Package-level numbering is independent and starts at 001.

2. **Choose the filename.** Format: `adr-NNN-short-slug.md` (lowercase, hyphens, no special chars). Place in the appropriate `records/` directory.

3. **Write the ADR** following the template above.

4. **Update the TOC.** Add a row to the relevant `toc.md`:

   ```
   | [ADR-NNN](records/adr-NNN-short-slug.md) | Title | status | One-sentence summary |
   ```

5. **Set status.** Use `proposed` if the decision needs discussion, `accepted` if it's decided.

6. **Create the structure if needed.** If the package doesn't have `docs/decisions/` yet, create `toc.md` and `records/` following the same table format as the repo-wide TOC.

## Writing guidance

- **One decision per ADR.** Split only when decisions are independently reversible. If multiple choices would always change together, combine them into one ADR.
- **Context must explain why.** A reader should understand the problem without prior knowledge. What forces are in tension? What triggered this decision?
- **Decision must be unambiguous.** Another developer (or agent) should be able to verify compliance without interpretation.
- **Consequences are constraints.** Frame them as rules: "Do not use X", "All Y must go through Z." These are what the `adr-governance` skill enforces.
- **Lightweight is fine.** An ADR can be a single paragraph. The value is in recording _that_ a decision was made and _why_ — not in filling out sections. Only include Consequences when there are non-obvious downstream effects worth calling out.
- **Keep it short.** Aim for 1–2 pages. If the Decision section needs extensive code examples, consider linking to a reference file instead.

## Superseding an existing ADR

1. Update the old ADR's status to `superseded by [ADR-NNN](adr-NNN-slug.md)`.
2. Update the old ADR's row in `toc.md` to reflect the new status.
3. Create the new ADR with context explaining why the previous decision is being replaced.

## When to offer an ADR

All three of these must be true:

1. **Hard to reverse** — the cost of changing your mind later is meaningful.
2. **Surprising without context** — a future reader will look at the code and wonder "why on earth did they do it this way?"
3. **The result of a real trade-off** — there were genuine alternatives and you picked one for specific reasons.

If a decision is easy to reverse, skip it — you'll just reverse it. If it's not surprising, nobody will wonder why. If there was no real alternative, there's nothing to record.

### What qualifies

- **Architectural shape.** "We're using a monorepo." "The write model is event-sourced, the read model is projected into Postgres."
- **Integration patterns between contexts.** "Ordering and Billing communicate via domain events, not synchronous HTTP."
- **Technology choices that carry lock-in.** Database, message bus, auth provider, deployment target. Not every library — just the ones that would take a quarter to swap out.
- **Boundary and scope decisions.** "Customer data is owned by the Customer context; other contexts reference it by ID only."
- **Deliberate deviations from the obvious path.** "We're using manual SQL instead of an ORM because X." Anything where a reasonable reader would assume the opposite.
- **Constraints not visible in the code.** "We can't use AWS because of compliance requirements." "Response times must be under 200ms because of the partner API contract."
- **Rejected alternatives when the rejection is non-obvious.** If you considered GraphQL and picked REST for subtle reasons, record it — otherwise someone will suggest GraphQL again in six months.
