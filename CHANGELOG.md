# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Session 1

**Done:**

- Created repo from template, branch `functional-components_Vesselredrex`
- Installed Node 24 + pnpm, checked lint / format / tests / husky: lint 0 errors, format OK, 1 smoke test passed; pre-commit runs verify:harness, lint and format

**Learned:**

- Why the project uses pnpm and Node 24: the project requires them (`engines: node >=24`, `.nvmrc`, `only-allow pnpm`), so every student and CI builds the project the same way
- What husky pre-commit does: it runs checks before every commit; if a check fails, the commit is blocked, so broken or unformatted code doesn't get into the repo
- What `verify:harness` does: checks that the AI instruction files and the `AI-COACH-RULES` blocks in the source code are present and not removed
