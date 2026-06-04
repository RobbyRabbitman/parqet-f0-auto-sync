# ADR-001: Establish ADR governance and triage gate

**Status**: accepted
**Date**: 2026-06-04

## Context

This repository defines durable constraints for AI-agent work, including project scope boundaries, workflow conventions, and policy-level defaults. These decisions can appear during planning, discussion, review, or implementation and are easy to lose when they are only captured in chat or implicit code patterns. Without a mandatory triage step, architecture-level decisions are applied inconsistently and future sessions lack verifiable context for why boundaries exist.

## Decision

We will require ADR triage for all tasks that might introduce durable policies, boundaries, conventions, or architectural trade-offs.

The triage result must be explicit in each task:

- `ADR required` when the change is hard to reverse, surprising without context, and involves a real trade-off.
- `No ADR required` with a one-sentence reason when those criteria are not met.

When triage returns `ADR required`, the ADR must be created or updated in the same task and the relevant TOC must be updated.

Repository scope defaults to repo-wide ADRs under `docs/decisions/records/`. Package-scoped ADRs are allowed when the decision applies only to one package.

## Consequences

- Always run ADR triage before implementation when work may affect durable behavior or conventions.
- Do not ship architecture-significant changes without creating or updating ADR records.
- Store repo-wide decision history in `docs/decisions/` so future human and agent sessions can discover and enforce prior decisions.
