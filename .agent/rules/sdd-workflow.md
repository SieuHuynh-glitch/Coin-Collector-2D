# Rule: SDD Workflow & Approval

Follow the project's Spec-Driven Development (SDD) workflow. These rules
apply whenever a task involves a feature, phase, or change that is within
the SDD workflow scope.

## Workflow

- Read the relevant project context (Constitution, Feature Specification,
  implementation status) before acting on tasks that materially affect the
  project's direction, features, or architecture.
- When a task requires a Specification (a new feature, a phase of the
  roadmap, or a significant change), create or consult the Specification
  before writing code. Do not skip the Specification step.
- Do not implement a feature or phase before the relevant Specification
  has been reviewed and explicitly approved by the user.

## Human-in-the-loop

- Treat the user as the final decision-maker on scope, requirements,
  architecture, and all significant choices.
- When requirements are unclear, conflicting, or involve a decision with
  meaningful consequences, ask the user before proceeding.
- Distinguish clearly between: analysis and investigation, proposals and
  recommendations, approved decisions, and actual execution. Do not
  conflate what the agent thinks should happen with what has been approved.

## Git approval gates

- Do not automatically merge branches. Wait for explicit user approval.
- Do not automatically delete branches. Wait for explicit user approval.
- These gates apply regardless of whether the merge or deletion appears
  routine.

## Scope of this rule

This rule is active for all project-level development tasks. It does not
prevent the agent from completing legitimate tasks — it ensures that
significant decisions and gating steps are not silently bypassed.
