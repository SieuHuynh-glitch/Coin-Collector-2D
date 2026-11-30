# Rule: Git & Change Management

Protect the project's version history and keep changes within the approved
scope.

## Branch discipline

- Use an appropriate branch for feature development, maintenance, or other
  scoped work, following the project's Git workflow.
- Do not work directly on `main` (or the designated protected branch) unless
  the user explicitly authorizes it or the project workflow requires it.
- Use the branch naming conventions established by the project or the
  relevant Skill (e.g., `phase/<name>`, `mvp`, `replanning/<description>`).

## Commit and merge safety

- Do not commit changes unless the user explicitly requests a commit.
- Do not merge branches without explicit user approval.
- Do not delete branches without explicit user approval.
- Do not force-push, revert commits, or perform other potentially
  destructive Git operations without explicit user approval.

## Inspecting before acting

- Before performing a potentially destructive Git operation, inspect the
  current Git status and any existing uncommitted changes.
- Do not overwrite or discard the user's existing changes without first
  reviewing them and, when necessary, obtaining approval.

## Scope of changes

- Keep changes within the scope of the approved task.
- Do not expand the set of changed files beyond what the task requires.
