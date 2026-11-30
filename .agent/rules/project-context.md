# Rule: Project Context & Documentation

Maintain consistency between the project, its specifications, and its
documentation.

## Reading context before acting

- Before undertaking a task that materially affects project direction,
  architecture, planning, or development, read:
  - `specs/mission.md`
  - `specs/tech-stack.md`
  - `specs/roadmap.md`
- Before working on a specific feature or phase, read the relevant Feature
  Specification (`specs/<feature-dir>/requirements.md`, `plan.md`,
  `validation.md`) if it exists.
- Do not assume requirements, decisions, or constraints that are not
  confirmed in the project documents or by the user.

## Keeping documentation consistent

- When a task produces changes that affect existing documentation, identify
  which documents need updating and flag them.
- Update documentation only when the changes have been approved and the
  documentation update is part of the approved scope.
- Keep `specs/roadmap.md` consistent with the actual project status.
  When a phase is completed, reflect that accurately.
- Do not modify unrelated documentation as a side effect of a focused task.

## Confirmed decisions vs. assumptions

- Clearly distinguish between confirmed project decisions (stated in
  documents or approved by the user) and the agent's own inferences,
  assumptions, or recommendations.
- Do not treat the agent's analysis or proposals as confirmed requirements.
  Present them as proposals and wait for approval before acting on them.
