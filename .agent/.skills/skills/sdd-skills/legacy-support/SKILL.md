---
name: legacy-support
description: >-
  Introduces Spec-Driven Development (SDD) into an existing codebase that has
  no specs yet. Use this skill when the user wants to bring SDD, structured
  documentation, or a formal development workflow to a project that is already
  partially or fully built. Activate when the user mentions "existing project",
  "legacy codebase", "add specs to this project", "dự án cũ", "introduce SDD",
  "document this codebase", "set up a roadmap for an existing project", or
  describes a project that already has code but no specs/ directory. Do not use
  this skill when specs/ already exists and SDD is already in place — use
  feature-spec, mvp, or project-replanning instead.
---

# Legacy Support Skill

A human-in-the-loop workflow for adopting Spec-Driven Development (SDD) in an
existing codebase: investigate, interview, write the Constitution, get it
approved, then continue with the normal SDD feature workflow.

**This skill is the entry point for SDD adoption, not a tool for executing
the full roadmap automatically.**

---

## Safety boundaries (always enforce)

These rules apply throughout the entire workflow. Never violate them:

- **Do not modify existing code** during Steps 1–4 (investigation and
  specification). Read and analyze only.
- **Do not create spec files** before the stakeholder interview (Step 2).
- **Do not invent requirements.** Distinguish confirmed decisions from
  assumptions and recommendations at all times.
- **Do not introduce architectural changes** that are not explicitly agreed
  upon with the stakeholder.
- **Do not automatically implement** every phase in the roadmap.
- **Do not start implementation** before the relevant specification is approved.
- **Do not remove or break** existing functionality without explicit approval.
- **Do not assume `TODO.md` exists.** Use whatever project documentation is
  available.
- **Do not perform irreversible git operations** (merge, delete branch, force
  push) without explicit user approval.

---

## Step 1 — Project Investigation

Understand the existing project thoroughly before forming any opinions or
making any changes.

### What to read and examine

Work through these in order, reading whatever is available:

1. `README.md` — project purpose, setup instructions, known status
2. `TODO.md` — if it exists; unfinished work and planned features
3. Any other project documentation (`CHANGELOG.md`, `CONTRIBUTING.md`,
   `docs/`, wiki, etc.)
4. `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, or equivalent
   dependency manifests — to understand tech stack and dependencies
5. Source code entry points and directory structure — to understand architecture
6. Configuration files — build tools, linters, environment variables, CI

### What to identify

By the end of Step 1, you should understand:

- **Current functionality** — what the project already does
- **Technology stack** — languages, frameworks, libraries, tools in use
- **Architecture** — how the codebase is structured; key modules, services,
  or components
- **Development status** — how complete is the project? What is working?
- **Unfinished work** — anything indicated by TODOs, comments, stubs, or
  incomplete features found in the code
- **Dependencies and constraints** — external services, platform requirements,
  known limitations
- **Potential development directions** — logical next steps implied by the
  existing code and documentation

### What not to do

Do not rewrite, refactor, or modify any existing code during this step.
Your role is to observe and understand.

---

## Step 2 — Stakeholder Interview

Before writing any specification file, use `AskUserQuestion` to clarify what
you could not determine from the existing project alone.

### How to prepare

Review what you learned in Step 1 and identify only the gaps — questions
whose answers cannot be reliably inferred from the existing code or
documentation. Do not ask questions that the project already answers.

### Topics to cover

Group your questions into at most three categories and ask all of them in a
single `AskUserQuestion` call:

**A. Mission & Goals**
- What is the core purpose and intended outcome of this project?
- Who is the primary target audience or user?
- Are there goals or priorities not reflected in the existing code or docs?

**B. Technology Stack**
- Are there technology choices you want to change, add, or lock in?
- Any constraints (browser support, deployment target, licensing, performance
  requirements) not documented?
- Are there dependencies or integrations you plan to add?

**C. Direction & Priorities**
- Which existing unfinished areas should be prioritized?
- Are there features or areas that should be preserved as-is?
- Any features or directions that are explicitly out of scope going forward?

**After the interview:**
- Confirm which answers represent **confirmed decisions** vs. **preferences
  to explore** vs. **the agent's inferences**.
- Do not proceed to Step 3 until the user has responded and unresolved
  questions are clarified.

---

## Step 3 — Create the Constitution

Create the `specs/` directory and write the three Constitution documents.
These documents define the shared source of truth for all future SDD work
on this project.

### `specs/mission.md`

Covers: project goals, purpose, target audience, scope, and constraints.

```markdown
# Mission: <Project Name>

## Vision
<What the project does and what it aims to achieve>

## Purpose
<Why it exists; the problem it solves>

## Target Audience
<Who uses it and their primary needs>

## Scope
### In scope
- ...
### Out of scope
- ...

## Constraints
- ...
```

Base this on the existing project documentation and confirmed interview
answers. Where you must make an inference, label it explicitly as
"assumed — pending confirmation."

### `specs/tech-stack.md`

Covers: existing technology choices, confirmed changes, constraints, and
approved additions.

```markdown
# Tech Stack: <Project Name>

## Current Stack
- <Language / Framework / Library> — <role in the project>
- ...

## Confirmed Changes or Additions
- ...

## Constraints
- ...

## Notes
- <Any inferences or items pending confirmation>
```

Do not list technologies you plan to introduce unless they were explicitly
approved in the interview.

### `specs/roadmap.md`

Covers: a phased development plan derived from the existing project state,
TODO, and agreed priorities.

```markdown
# Roadmap: <Project Name>

## Phase 1 — <Name>
- **What:** <What this phase builds or completes>
- **Why:** <What it enables>
- **Output:** <What exists when this phase is done>
- **Acceptance criteria:** <How to verify it is complete>

## Phase 2 — <Name>
...
```

Guidelines for the roadmap:
- Start from where the project is now — do not assume a blank slate.
- Phases should be small and independently shippable.
- Order phases by logical dependency and agreed priority.
- If significant work is already done, reflect that in Phase 1 or note it
  as "completed."
- Do not invent phases that were not implied by the investigation or the
  interview.

---

## Step 4 — Constitution Review

Present the Constitution to the stakeholder for review before any
implementation begins.

### What to present

For each of the three documents, summarize:
- The key decisions captured
- Any **assumptions** made in the absence of explicit instruction (label these
  clearly)
- Any **unresolved questions** or areas where the agent is uncertain
- Any **significant proposed changes** to the existing project structure or
  direction

### Approval gate

The stakeholder must:
1. Review `mission.md`, `tech-stack.md`, and `roadmap.md`
2. Confirm, correct, or reject each document or section
3. Explicitly approve the Constitution before implementation begins

Apply all requested revisions. If a revision introduces new questions, ask
them before proceeding.

**Do not proceed to Step 5 until the Constitution is explicitly approved.**

---

## Step 5 — Implementation Through SDD

After the Constitution is approved, follow the SDD feature workflow for
each roadmap phase.

### For each phase

1. **Create a Feature Specification** directory under `specs/`:
   ```
   specs/YYYY-MM-DD-<phase-name>/
   ├── requirements.md   — scope, decisions, context
   ├── plan.md           — task groups for implementation
   └── validation.md     — criteria for success and merge readiness
   ```
2. **Review the spec for consistency** with the Constitution before
   presenting it to the stakeholder.
3. **Get stakeholder approval** of the Feature Specification before writing
   any code.
4. **Implement** only the approved scope for that phase.
5. **Preserve existing functionality** unless a change is explicitly
   approved. Do not refactor, rename, or restructure existing code without
   a justified, approved reason.
6. If implementation reveals a missing, conflicting, or unclear requirement,
   **stop and report** it rather than making a unilateral decision.

### Boundaries

- Do not automatically implement every phase in the roadmap.
- Proceed through phases one at a time, with approval at each step.
- Do not expand scope beyond the approved spec without discussion.

---

## Step 6 — Review and Validation

After implementing each phase, conduct a structured review before asking
for final approval.

### Review checklist

- [ ] **Output review** — Does the actual functionality and behavior match
      the expectations in `requirements.md`?
- [ ] **Specification comparison** — Does the implementation satisfy every
      item in `validation.md`'s acceptance criteria?
- [ ] **Scope review** — Are all changes within the approved scope? Any
      unintended modifications to unrelated parts of the codebase?
- [ ] **Regression validation** — Does the previously existing functionality
      still work correctly? Pay particular attention to areas touched by the
      new implementation.
- [ ] **Preservation check** — Is anything that was explicitly marked for
      preservation still intact and working?

### Report and human review

Present a validation report to the stakeholder covering each checklist item.

If issues are found, fix them within the approved scope and revalidate the
affected areas before re-reporting.

**The agent's own assessment is not sufficient for final approval.** The
stakeholder must review and explicitly approve before git operations or
the next phase begins.

### Git workflow

Follow the project's existing git conventions. In the absence of a defined
convention, use a feature branch per phase:

```
git checkout -b phase/<phase-name>
```

After validation is approved:
- Commit changes with a clear, descriptive message.
- Ask for explicit approval before merging into `main`.
- Ask for explicit approval before deleting any branch.

---

## Workflow Summary

```
Step 1: Investigate existing project (read-only)
         ↓
Step 2: Interview stakeholder — clarify gaps only
         ↓  ← Stakeholder responses
Step 3: Write Constitution (specs/mission.md, tech-stack.md, roadmap.md)
         ↓
Step 4: Present Constitution for review
         ↓  ← Stakeholder approval of Constitution
Step 5: Per phase → write Feature Spec → approve → implement approved scope
         ↓  ← Stakeholder approval of each spec before implementation
Step 6: Per phase → review output, spec, scope, regression → report
         ↓  ← Stakeholder approval of review results → then git operations
```

Each `← Stakeholder approval` is a mandatory gate. The agent does not
proceed past a gate without explicit go-ahead.

---

## Reusability notes

This skill contains no assumptions about:
- Project language or framework (JS, Python, Rust, Go, etc.)
- Testing tools or CI/CD systems
- Deployment targets
- Folder structure beyond the `specs/` convention it introduces

It adapts to whatever it finds in Step 1 and uses only what is confirmed
in Step 2 and Step 4 to shape the Constitution and subsequent work.
