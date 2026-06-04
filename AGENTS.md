# Parqet fzero auto sync

## ADR Awareness (Always-On)

Treat ADR triage as immediate, not post-hoc.

- Load and apply `.agents/skills/adr-governance/SKILL.md` for any task that could imply a durable policy, boundary, convention, or architectural trade-off.
- This includes discussion/planning/reasoning/review tasks, even when no files are edited.
- If triage indicates an ADR is needed, invoke `.agents/skills/adr-authoring/SKILL.md` and create/update ADR + TOC in the same task.

## Project Vision

This project exists to close a specific gap: Parqet does not yet offer official Autosync support for finanzen.net zero.

This repository provides a community automation solution for the current manual workflow users perform with finanzen.net zero documents in Parqet.

Important scope clarification:

- Parqet already supports handling finanzen.net zero documents (import/parsing).
- This project does not re-implement document parsing or broker-side sync protocols.
- The focus is automation and orchestration that reduces repetitive manual user work.

Scope and intent:

- Broker scope is intentionally narrow: finanzen.net zero only.
- Goal is practical and dependable workflow automation, not a generic multi-broker framework.
- Changes should prioritize correctness, reproducibility, and safe reconciliation of portfolio state.
- Any assumptions about official Parqet support should be treated as time-sensitive and verified before release.

Automation target workflow (based on Parqet's finanzen.net zero import flow):

- User downloads finanzen.net zero activity PDFs from the broker inbox/postbox.
- User imports those PDFs into Parqet (drag-and-drop) to create/update activities.
- Supported activity documents include buy, sell, and dividend/payout statements.
- Current pain is repeated manual collection and upload of these PDFs over time.
- This project should automate orchestration around that loop, while leaving Parqet parsing logic unchanged.

## Parqet

- Parqet is a portfolio tracking platform where users analyze holdings, performance, and cash flows.
- Official positioning: "Your wealth always in sight" with portfolio dashboards, allocation views, and performance analysis.
- Public onboarding flow emphasizes low-friction setup (for example drag PDF import and quick portfolio setup).
- Public trust signal on homepage: 350,000+ users.
- Portfolio quality in Parqet depends on complete and correct broker activity data (for example buys, sells, dividends, fees, taxes).
- Not every broker has official Parqet Autosync support at all times.
- Website: https://parqet.com/en/

## finanzen.net zero

- f0 = finanzen.net zero (broker shorthand used in this repository).
- finanzen.net zero is the broker targeted by this project.
- Users can already import finanzen.net zero documents in Parqet, but the process is still manual.
- Broker website: https://www.finanzen.net/zero/
- Import reference: https://parqet.com/de/blog/finanzen-net-zero

<!--VITE PLUS START-->

## Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

<!--VITE PLUS END-->
