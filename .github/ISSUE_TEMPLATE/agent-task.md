---
name: Agent task
about: Plan a bounded repository change for a coding agent.
title: "[Agent task] "
labels: agent-task
assignees: ""
---

<!-- This issue is public. Do not include private offers, receipts, offer IDs, secrets, or vulnerability details. -->

## Goal

<!-- What should change, and why? Which of Arrive / Leave / Carry does it serve? -->

## Context

<!-- Link relevant files, ADRs, and prior decisions. Start with AGENTS.md and CHARTER.md. -->

## Steps

<!-- Claude: list small, ordered implementation steps. Codex: follow the agreed scope on a branch. -->

## Done when

<!-- Observable acceptance criteria, including tests or documentation where appropriate. -->

## Out of scope

<!-- No merge (unless the maintainer authorizes that merge), deployment, Cloudflare or repository settings changes, or unapproved policy changes. -->

## Checks to run

- [ ] `npm ci` (Node.js 22)
- [ ] `./scripts/test`
- [ ] `./scripts/build`
- [ ] `npm audit --audit-level=high`
- [ ] `git diff --check` and inspect for private material or generated-file churn.
- [ ] Open a PR against `main` and report checks and any blockers; do not merge unless the maintainer authorizes that merge (AGENTS.md, Maintainer authorization).
