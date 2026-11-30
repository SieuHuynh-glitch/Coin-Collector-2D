---
name: feature-spec
description: >-
  Kicks off a new feature phase for this project by reading specs/roadmap.md,
  identifying the next unstarted phase, creating a git branch, and scaffolding
  the full spec folder (plan.md, requirements.md, validation.md). Use this skill
  whenever the user says "start the next feature", "new phase", "feature spec",
  "set up the next phase", "bắt đầu phase mới", or anything about starting work
  on the next roadmap item. Always activate this skill before creating any spec
  documents or branches.
---

# Feature Spec Skill

Automates the ritual of starting a new feature phase: read the roadmap, find
what's next, ask clarifying questions, create a git branch, and scaffold the
spec folder — all before writing a single byte to disk.

---

## Step 1 — Find the next phase

Read `specs/roadmap.md`. Identify the **first phase** that does NOT yet have a
corresponding directory under `specs/` (directories are named
`YYYY-MM-DD-<feature-name>`). That is the phase to work on.

Also read:
- `specs/mission.md` — project purpose and design principles
- `specs/tech-stack.md` — technology constraints and conventions

---

## Step 2 — Ask before writing (mandatory)

Before creating any file or branch, use `AskUserQuestion` to collect the
answers to **all three groups at once** in a single call. Do not split into
multiple question rounds.

Group the questions like this:

**A. Scope & decisions**
1. Any part of this phase you want to change, skip, or expand?
2. Any key technical decisions already made (architecture, libraries, approach)?
3. Any constraints or risks to call out upfront?

**B. Plan breakdown**
4. Any specific task groupings or sequencing preferences?
5. Estimated effort or deadline you want captured?

**C. Validation**
6. How will you know the implementation succeeded (beyond the roadmap's
   existing acceptance criteria)?
7. Any manual test steps, automated checks, or demo scenarios to include?

Do **not** proceed to Step 3 until the user has answered.

---

## Step 3 — Determine the folder name

Build the directory name using today's date and a slugified version of the
phase name from the roadmap:

```
YYYY-MM-DD-<phase-slug>
```

Example: `2026-11-30-stress-target-system`

---

## Step 4 — Create the git branch

Create and switch to a new branch named after the phase slug:

```bash
git checkout -b phase/<phase-slug>
```

If the branch already exists, switch to it and note this to the user.

---

## Step 5 — Scaffold the spec folder

Create `specs/<YYYY-MM-DD-phase-slug>/` and write three files:

### `plan.md`
Numbered task groups (not individual micro-tasks). Each group should represent
a coherent chunk of work that can be reviewed together.

```markdown
# Plan: <Phase Name>

## Task Group 1 — <Name>
- ...

## Task Group 2 — <Name>
- ...
```

Derive the groups from the roadmap phase description plus the user's answers
from Step 2 (group B).

### `requirements.md`
Scope, decisions, and context for the implementer.

```markdown
# Requirements: <Phase Name>

## Objective
<One-paragraph summary of what this phase builds and why.>

## Scope
### In scope
- ...

### Out of scope
- ...

## Key Decisions
- ...

## Context & References
- See specs/mission.md — <relevant principle>
- See specs/tech-stack.md — <relevant constraint>

## Constraints & Risks
- ...
```

Fill this from the roadmap phase description + user answers (group A) +
relevant content from `mission.md` and `tech-stack.md`.

### `validation.md`
How to verify the implementation succeeded and the phase is ready to merge.

```markdown
# Validation: <Phase Name>

## Acceptance Criteria
<Restate the roadmap's "Kiểm tra output" items as checkboxes.>
- [ ] ...

## Additional Checks
<From the user's answers (group C) — manual steps, automated tests, demos.>
- [ ] ...

## Merge Readiness
- [ ] All acceptance criteria above pass
- [ ] No console errors
- [ ] Code reviewed
```

---

## Step 6 — Confirm and summarise

After writing the files, tell the user:
- The branch name created
- The spec folder path
- A one-line summary of each file written
- Suggested next action (e.g., "Start with Task Group 1 in plan.md")

Do **not** start implementing the feature — your job ends with the spec.
