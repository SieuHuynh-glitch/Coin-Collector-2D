---
name: project-replanning
description: >-
  Guides project-level replanning when the project's direction, mission, target
  audience, product vision, technical stack, roadmap, or previously implemented
  features need to change. Use this skill whenever the user wants to rethink,
  pivot, revise, or restructure the project at a strategic level — not just add
  the next feature. Activate it when the user mentions "replanning", "pivot",
  "change direction", "revise the mission", "update the roadmap", "rethink the
  tech stack", "đổi hướng dự án", "cập nhật roadmap", or any intent to revisit
  and change foundational project decisions or already-completed work. Do not
  use this skill for routine forward progress on the next roadmap phase — use
  the feature-spec skill for that instead.
---

# Project-Level Replanning

A human-in-the-loop workflow for evaluating and managing changes to a project's
foundational documents (mission, tech stack, roadmap) and their downstream
impact on completed and future work.

**This skill is about analysis, discussion, and controlled revision — not about
immediately implementing every proposed change.**

---

## Principles (always apply)

These principles govern every step below. When in doubt, refer back here.

1. **Manageable scopes** — Break changes into reviewable groups. Never attempt
   to update the entire project in one operation.
2. **Impact analysis first** — Only modify parts justified by the proposed
   change and identified through analysis.
3. **Specification before implementation** — Agree on updated requirements and
   scope before changing code.
4. **Scope-based review** — Review changes within their relevant scope rather
   than re-reviewing the entire project history.
5. **Focused validation** — Validate affected functionality and regression
   risks. Skip full-project validation unless the impact justifies it.
6. **Small commits** — Keep changes small, reviewable, and easy to revert.
7. **Human approval gates** — The human must explicitly approve before:
   moving from analysis to specification revision, moving from specification
   to implementation, merging, or performing any irreversible git operation.

---

## Step 1 — Replanning Branch

Create a dedicated branch for the replanning work before making any changes.

```
git checkout -b replanning/<short-description>
```

All replanning work happens on this branch. Do **not** modify the main branch
during the replanning process.

If a suitable replanning branch already exists, switch to it and confirm with
the user.

---

## Step 2 — Replanning Initiation

Understand **why** replanning is needed and **what** is changing.

Determine which areas the proposed change affects:

| Area                        | Example                                   |
|-----------------------------|-------------------------------------------|
| Project Purpose / Mission   | Shifting the core goal of the product     |
| Target Audience             | Broadening or narrowing who it's for      |
| Product Vision              | Changing what the product looks/feels like |
| Technical Stack             | Switching frameworks, languages, tools    |
| Roadmap                     | Reordering, adding, removing phases       |
| Completed features          | Reworking something already shipped        |
| Future features / phases    | Changing what hasn't been built yet        |

Use `AskUserQuestion` to clarify:

1. What specific change is being proposed?
2. What is the motivation — what problem does this solve or what opportunity
   does this capture?
3. Which of the areas above does the user believe are affected?
4. Are there any constraints (timeline, budget, technical debt) to keep in
   mind?

Do **not** proceed until the user has confirmed the change and its objectives.

---

## Step 3 — Constitution Update

The project's "Constitution" is the set of foundational documents that
everything else derives from. In this project's conventions they live under
`specs/`:

- `mission.md` — purpose, vision, audience, scope
- `tech-stack.md` — technology choices and constraints
- `roadmap.md` — phased development plan

### How to update

1. Read each Constitution document.
2. Identify which documents need revision based on the confirmed change from
   Step 2.
3. For each document that needs revision, use `AskUserQuestion` to present:
   - The current content (or relevant excerpt).
   - Your proposed changes and the reasoning behind them.
   - Any alternatives or trade-offs the user should consider.
4. Wait for the user to confirm, modify, or reject each proposed change.
5. Apply only the confirmed changes.

**Important boundaries:**
- Do not update a document just because the agent thinks it could be improved.
- Distinguish between *confirmed decisions* (the user said "yes, change this")
  and *recommendations* (the agent suggests something).
- If the user defers a decision, note it and move on. Do not block the
  workflow.

---

## Step 4 — Impact Analysis

Before implementing anything, perform a structured Impact Analysis.

### What to analyze

- **Completed phases**: Review each completed spec directory under `specs/`
  and its corresponding implementation. Identify what is affected vs.
  unaffected by the Constitution changes.
- **Future phases**: Review any upcoming phases in the roadmap. Identify
  specs, plans, or requirements that need revision.
- **Source code**: Identify files, modules, or components that may need
  changes.
- **Tests**: Identify test files or validation criteria that may become
  invalid.
- **Dependencies**: Identify cascading effects (e.g., changing tech stack
  may affect build tooling, deployment, and every source file).
- **Regression risks**: Identify functionality that could break as a side
  effect.

### What to produce

Present an **Impact Analysis Report** to the user structured like this:

```markdown
# Impact Analysis: <Change Description>

## Constitution Changes (confirmed)
- ...

## Affected Completed Phases
- Phase N — <what needs to change and why>

## Affected Future Phases
- Phase N — <what needs to change and why>

## Unaffected Areas
- <List explicitly so the user knows what is safe>

## Affected Source Code
- <file/module> — <what and why>

## Affected Tests / Validation
- ...

## Dependencies & Cascading Effects
- ...

## Regression Risks
- ...

## Proposed Implementation Scope
### Necessary changes (must do)
- ...
### Optional changes (nice to have)
- ...

## Proposed Sequence of Work
1. ...
2. ...
```

### Approval gate

The user must review and discuss the Impact Analysis before proceeding.

Do **not** automatically implement every recommendation. The user decides which
changes to approve, defer, or reject.

---

## Step 4.5 — Specification Revision & Implementation

After the Impact Analysis has been reviewed and the scope agreed upon:

### Specification revision

1. Revise only the Feature Specifications (plan.md, requirements.md,
   validation.md) that are within the approved scope.
2. Ensure consistency with the updated Constitution documents.
3. Present revised specifications to the user for review.

**Approval gate:** The user must approve the revised specifications before
any implementation begins.

### Implementation

4. Implement only the changes within the approved scope.
5. Work in manageable groups — do not attempt all changes at once.
6. If new issues or scope questions arise during implementation, pause and
   discuss with the user rather than making unilateral decisions.

**Keep specification revision separate from implementation.** Agree on *what*
changes before *making* them.

---

## Step 5 — Validation & Human Review

After implementation, validate the results.

### Validation checklist

- [ ] **Output review** — Does the actual behavior match expectations?
- [ ] **Specification comparison** — Do results align with revised specs?
- [ ] **Code review** — Are changes within the approved scope? Any
      unintended modifications?
- [ ] **Consistency check** — Are Constitution, Roadmap, Feature Specs,
      implementation, and tests all consistent with each other?
- [ ] **Regression validation** — Does previously-working functionality
      still work in the affected areas?
- [ ] **Completeness** — Is any approved work incomplete? Are there
      unintended changes or new inconsistencies?

### Report findings

Present a validation summary to the user covering each checklist item.

If validation reveals specification gaps, unexpected impacts, or new issues,
discuss them with the user and revise the relevant documents or
implementation as needed. Do not silently fix or ignore problems.

**Approval gate:** The user must approve the validation results before
proceeding to Git integration.

---

## Step 6 — Commit & Merge

After validation and human review are complete and approved:

1. **Prepare changes** — Stage the approved changes for commit.
2. **Small commits** — Keep each commit focused on a coherent, reviewable
   group of changes. Do not bundle the entire replanning into one giant
   commit.
3. **Summarize** — Provide a clear commit message summarizing what changed
   and why.
4. **Commit** — Commit the approved changes on the replanning branch.
5. **Merge** — Merge the replanning branch into the main branch **only after
   explicit human approval**.
6. **No irreversible operations** — Do not delete branches, force-push, or
   perform other destructive git operations without explicit approval.
7. **Synchronize** — After merge, confirm the project is in a consistent
   state.

---

## Fresh Context (optional)

The replanning workflow may span multiple chat sessions. If a new context is
needed (for example, after a long Impact Analysis), provide the new context
with:

- The approved Impact Analysis report
- The relevant Constitution documents (current versions)
- The agreed scope of changes
- The updated Feature Specifications
- Any outstanding decisions or deferred items

This ensures continuity without losing essential context. Fresh context is
optional — use it when the conversation has grown long, not as a mandatory
step.

---

## Workflow Summary

```
Step 1: Create replanning branch
         ↓
Step 2: Clarify why replanning is needed, confirm objectives
         ↓
Step 3: Review & revise Constitution (mission, tech-stack, roadmap)
         ↓  ← Human approval
Step 4: Impact Analysis — identify what's affected
         ↓  ← Human review & scope agreement
Step 4.5: Revise affected specs → approve → implement approved scope
         ↓  ← Human approval at each gate
Step 5: Validate results, check for regressions
         ↓  ← Human approval
Step 6: Small commits → merge with approval
```

Each arrow marked "← Human approval" is a mandatory gate. The agent does not
proceed past a gate without the user's explicit go-ahead.
