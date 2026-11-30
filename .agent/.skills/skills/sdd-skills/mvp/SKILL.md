---
name: mvp
description: >-
  Guides the agent through defining, implementing, reviewing, validating, and
  completing an MVP in a Spec-Driven Development (SDD) project. Use this skill
  whenever the user wants to define or build an MVP, ship a first working
  version, identify the minimum viable scope, or complete the project to a
  releasable state. Activate when the user mentions "MVP", "minimum viable
  product", "ship", "first release", "phiên bản MVP", "ra mắt bản đầu", or
  asks what needs to be done to have a working, releasable product. Do not use
  this skill for adding a single feature or phase — use feature-spec for that.
  Do not use this skill for changing project direction — use project-replanning
  for that.
---

# MVP Skill

A human-in-the-loop workflow for defining, implementing, reviewing, and
shipping an MVP in a Spec-Driven Development project.

**This skill guides the agent through the MVP process step by step — it does
not automatically execute the entire workflow without interaction.**

---

## Principles (always apply)

1. **Human-in-the-loop** — Scope, specification, implementation decisions, and
   all git operations require human approval before proceeding.
2. **Specification-first** — Clarify and get approval on requirements before
   writing code.
3. **Scope control** — Implement only what is necessary and approved for the
   MVP. Do not expand scope without approval.
4. **Incremental workflow** — Divide implementation into manageable task groups.
5. **Review-driven** — Review the actual product against the specification;
   do not treat the agent's own assessment as final.
6. **Focused validation** — Validate affected functionality and regression risks.
   Do not rebuild or retest the entire project unless the impact justifies it.
7. **Specification consistency** — Keep specifications and implementation in
   sync when approved changes occur.
8. **Git safety** — Use a dedicated branch; require explicit approval before
   merging or deleting branches.
9. **Reusable** — Do not hardcode project-specific features, technologies, or
   assumptions unless they are necessary for the general workflow.

---

## Step 1 — Identify MVP Scope and Create a Branch

### Read and understand the project

Read these documents before forming any opinion about scope:

- `specs/mission.md` — project purpose, vision, target audience, scope
- `specs/tech-stack.md` — technology constraints and conventions
- `specs/roadmap.md` — planned phases and their acceptance criteria
- All existing Feature Specification directories under `specs/` (each contains
  `plan.md`, `requirements.md`, `validation.md`)
- Current implementation — review the source code and project status when
  relevant to understand what is already built

### Identify the MVP scope

Analyze the project to determine which features and requirements are
*necessary* to deliver the project's core value to its intended audience.

The MVP scope should:
- Satisfy the core purpose from `mission.md`
- Be achievable with the tech stack from `tech-stack.md`
- Draw from existing roadmap phases and feature specs without assuming every
  phase must be implemented
- Reflect what is already built (avoid reimplementing completed work)

**Do not assume every roadmap phase is required for the MVP.** Identify the
minimum necessary set.

### Create the MVP branch

```
git checkout -b mvp
```

All MVP work happens on this branch. Do not work directly on `main`.

If the `mvp` branch already exists, switch to it and confirm with the user
before continuing.

---

## Step 2 — MVP Specification

### Interview the user

Before writing any specification file, use `AskUserQuestion` to clarify
unresolved questions. Base your questions on the gaps between what the
project documents say and what you still need to know.

**Do not ask questions that are already answered in the existing project
documents.** If the documents provide sufficient clarity, say so and proceed.

Group your questions into at most three categories and ask all of them in a
single call:

**A. Scope & requirements**
- Which features or phases are essential vs. optional for the MVP?
- Any features to deliberately exclude to keep scope manageable?
- Any requirements that differ from or extend what the specs currently say?

**B. Implementation priorities**
- Any sequencing or task-grouping preferences?
- Any constraints (deadline, known technical debt, risk areas) to account for?

**C. Validation**
- Beyond the existing spec acceptance criteria, how will you judge the MVP
  as "done and shippable"?
- Any specific scenarios, devices, or browsers to validate against?

Do **not** proceed to writing specification files until the user has responded.

### Create the MVP specification directory

Name the directory using today's date and an `mvp` slug:

```
specs/YYYY-MM-DD-mvp/
```

Create three files inside it:

#### `requirements.md`

```markdown
# Requirements: MVP

## Objective
<One-paragraph summary of what the MVP delivers and why.>

## MVP Scope
### In scope
- <Feature / capability — mapped to roadmap phase or spec>
- ...

### Out of scope
- <Deliberately excluded features and the reason>
- ...

## Key Decisions
- ...

## Context & References
- specs/mission.md — <relevant principle>
- specs/tech-stack.md — <relevant constraint>
- specs/<feature-spec-dir>/ — <what this MVP inherits or extends>

## Constraints & Risks
- ...
```

#### `plan.md`

```markdown
# Plan: MVP

## Task Group 1 — <Name>
### Objective
<What this group achieves>
### Tasks
- ...

## Task Group 2 — <Name>
### Objective
<What this group achieves>
### Tasks
- ...
```

Organize task groups around coherent chunks of work that can each be reviewed
independently. Where existing feature specs cover the work, reference them
rather than duplicating their content.

#### `validation.md`

```markdown
# Validation: MVP

## Acceptance Criteria
- [ ] <Restate core criteria from mission.md, roadmap, and feature specs>
- [ ] ...

## Additional Checks
- [ ] <From user's answers — specific scenarios, devices, browsers>
- [ ] ...

## Merge Readiness
- [ ] All acceptance criteria above pass
- [ ] No console errors or critical runtime issues
- [ ] Code changes reviewed
- [ ] Specification consistency confirmed
```

### Consistency check and approval gate

Before moving to implementation:
1. Review the three specification files for internal consistency and
   consistency with the existing project documents.
2. Present a summary of the MVP scope and specification to the user.
3. Wait for explicit approval before proceeding.

**Do not begin implementation until the user approves the specification.**

---

## Step 3 — MVP Implementation

### Follow the plan

Implement the task groups in `plan.md` in order, unless the user specifies
otherwise.

For each task group:
1. State which task group you are starting.
2. Implement the tasks within the approved scope.
3. Stay within the boundaries defined in `requirements.md`.

### Boundaries

- Do not rebuild, refactor, or modify features unrelated to the approved MVP
  scope.
- If existing work from completed phases already satisfies a requirement,
  verify it and move on — do not re-implement it.
- If implementation reveals a requirement that is **missing, conflicting, or
  unclear**, stop and report it to the user before making decisions that
  significantly affect the approved scope. Do not silently expand scope.

---

## Step 4 — Review and Validation

After completing implementation, conduct a structured review before asking
the user for final approval.

### Review checklist

- [ ] **Output review** — Does the actual product, UI, functionality, and
      behavior match expectations from `requirements.md`?
- [ ] **Specification comparison** — Does the implementation satisfy every
      item in `validation.md`'s Acceptance Criteria?
- [ ] **High-level code review** — Are the changed files within the approved
      scope? Any significant issues, unnecessary changes, or risks?
- [ ] **Regression validation** — Does previously working functionality
      (from completed phases) still work correctly in areas affected by the
      MVP changes?

### Report and human review

Present a validation report to the user covering each checklist item,
including any issues found and their severity.

If issues are found, fix them within the approved scope, then revalidate the
affected areas before re-reporting.

**The agent's own validation is not sufficient for final approval.** The
user must review the report and explicitly approve before proceeding to Step 5.

---

## Step 5 — Clarify Specification

After implementation and review, assess what the MVP process revealed about
the existing specifications.

Ask yourself: *"Based on the MVP, did I find anything that needs
clarification in the specs?"*

Look for:
- Requirements that turned out to be ambiguous or incomplete
- Decisions made during implementation that are not captured in any spec
- Inconsistencies between specs and what was actually built
- Validation criteria that were too vague to verify

### Report findings

Present findings to the user, referencing specific files and sections:

```markdown
## Specification Clarification Findings

### <specs/YYYY-MM-DD-feature/requirements.md>
- Issue: ...
- Suggested update: ...

### <specs/YYYY-MM-DD-mvp/validation.md>
- Issue: ...
- Suggested update: ...
```

**Do not automatically update any specification file.** Wait for explicit
approval for each change.

### If changes are approved

1. Update only the approved files and sections.
2. Ensure consistency between updated specs and the implementation.
3. If spec clarifications require implementation changes, implement only the
   explicitly approved changes.
4. Revalidate the affected functionality and relevant regression areas.

---

## Step 6 — Commit and Merge

Once Steps 1–5 are complete and approved by the user:

### Summarize and commit

1. Summarize the completed MVP work:
   - What was implemented
   - Which files were changed
   - Which specification files were created or updated
2. Present the summary to the user for review.
3. Commit the approved changes with a clear message, e.g.:

   ```
   feat: MVP implementation

   - <brief description of what was implemented>
   - Adds specs/YYYY-MM-DD-mvp/ specification
   - Implements task groups 1–N from plan.md
   ```

   Keep commits small and focused where possible.

### Merge

4. Ask for explicit approval before merging:

   > "The MVP work is committed. Ready to merge the `mvp` branch into `main`.
   > Please approve to proceed."

5. Merge only after approval:

   ```
   git checkout main
   git merge --no-ff mvp
   ```

6. After a successful merge, ask for approval before deleting the branch:

   > "Merge complete. Can I delete the `mvp` branch?"

7. Delete only after approval:

   ```
   git branch -d mvp
   ```

**Never automatically merge or delete branches.** Both operations require
explicit human approval.

---

## Workflow Summary

```
Step 1: Read project docs → identify MVP scope → create mvp branch
         ↓
Step 2: Interview user → write spec (requirements, plan, validation)
         ↓  ← Human approval of specification
Step 3: Implement task groups → stay within approved scope
         ↓
Step 4: Review output, spec, code, regression → report findings
         ↓  ← Human approval of review results
Step 5: Identify spec gaps → propose clarifications → update if approved
         ↓  ← Human approval of spec changes
Step 6: Summarize → commit → merge with approval → delete branch with approval
         ↓  ← Human approval at each git operation
```

Each `← Human approval` is a mandatory gate. The agent does not proceed
past a gate without the user's explicit go-ahead.
