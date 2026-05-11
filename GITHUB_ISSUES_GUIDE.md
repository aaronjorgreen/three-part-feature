# GitHub Issues: Team Practices

This document defines how we use GitHub Issues in this repository. Everyone contributing should follow these practices so work stays traceable, reviewable, and easy to hand off.

---

## Mandatory use of issues and sub-issues

### Parent issues (tracking)

- **All non-trivial work** must be represented by a GitHub issue before implementation begins (or as soon as the scope is known). Trivial fixes (typos, one-line obvious fixes) may be optional only if the team agrees; when in doubt, open an issue.
- A **parent issue** describes the outcome, context, acceptance criteria, and links to related PRs or docs.
- Use parent issues to group related work under one goal (for example, a feature, migration, or incident follow-up).

### Sub-issues (breakdown)

- **Large or multi-step parent issues must be decomposed** using GitHub **sub-issues** (or clearly linked child issues if sub-issues are not available in your plan). Each sub-issue should be small enough to complete in a bounded slice of time and have its own acceptance criteria.
- Sub-issues must **link back to the parent** so the hierarchy is obvious from either direction.
- Do not track parallel streams of work only in comments or only in PR titles; **the issue tree is the source of truth** for what is planned and what remains.

### When to skip (rare)

- Emergency hotfixes may start with a minimal issue opened in parallel with the fix; the issue must still exist before merge when your process requires audit trails.

---

## Labels are required

- **Every issue must have at least one label** before it is considered “ready” for pickup (for example: `type:feature`, `type:bug`, `type:chore`, or your team’s agreed set).
- Use labels consistently for **priority**, **area** (component or subsystem), and **state hints** (for example `good first issue`, `blocked`) where your label taxonomy supports them.
- If no label fits, **add a label** (after team agreement) rather than leaving issues unlabeled. Unlabeled issues should be triaged in the next stand-up or triage slot.

---

## Hygiene: keep issues accurate and close them

### While work is in progress

- **Update the issue** when scope changes, when blockers appear, or when the approach shifts. A short comment with the new facts is enough.
- Link **PRs to issues** using closing keywords (`Fixes #123`) or explicit references (`Related to #123`) so history stays connected.
- Move checklist items or acceptance criteria in the issue body as they are satisfied, or mirror them in sub-issues and keep parents in sync.

### On completion

- **Close issues when the work is done** from the user’s perspective: merged, deployed, or verified as specified in the acceptance criteria—not only when code is written.
- Close **sub-issues first**, then the **parent issue** once all children are closed and the parent’s criteria are met.
- If work is **cancelled or superseded**, close the issue with a **brief comment** explaining why, and link to the replacement issue if one exists.

### Stale and blocked work

- Issues that are **blocked** should be labeled (for example `blocked`) and the blocker described in a comment with an owner or date to revisit.
- Periodically review **open issues** with no recent activity; either re-prioritize, close with rationale, or split into clearer sub-issues.

---

## Summary checklist

| Practice              | Requirement                                                               |
| --------------------- | ------------------------------------------------------------------------- |
| Track meaningful work | Parent issue exists                                                       |
| Break down large work | Sub-issues (or linked children) with clear scope                          |
| Labels                | At least one on every issue                                               |
| During work           | Comments and links when scope or status changes                           |
| When done             | Sub-issues closed, then parent; PRs linked; acceptance criteria satisfied |

Following this guide keeps the backlog honest, makes releases and retrospectives easier, and reduces “tribal knowledge” trapped only in chat or PR threads.
