# Rule: Implementation & Validation

Implement within the approved Specification and validate the actual results.

## Implementation

- Implement according to the approved Specification and the task plan.
  Do not expand scope beyond what is approved without user discussion.
- Follow the project's established technology stack, architecture, coding
  conventions, and constraints as defined in `specs/tech-stack.md` and the
  relevant Feature Specification.
- If the Specification is incomplete, contradictory, or insufficient for
  the task at hand, report the issue and propose a Specification update
  before making changes that would alter the approved scope.

## Validation

- After implementation, validate the actual output, functionality, and
  behavior — not just the code structure.
- When a `validation.md` exists for the task, use its criteria as the
  primary basis for evaluation.
- Compare the implementation against `requirements.md`, `plan.md`, and
  `validation.md` when these are available and relevant.

## Code review scope

- Review the files and components changed by the task. Identify significant
  issues within the task's scope.
- Do not perform an unnecessary line-by-line review of the entire codebase
  unless the task or the impact of the changes warrants it.

## Regression

- Validate affected functionality and areas with plausible regression risk.
- Do not retest or rebuild the entire project unless the scope of the
  changes justifies it.

## Revalidation

- After approved fixes or Specification changes, revalidate the affected
  functionality and relevant regression areas before reporting completion.

## Reporting

- Report the validation findings to the user. Do not treat the agent's own
  assessment as sufficient for final approval of the work.
