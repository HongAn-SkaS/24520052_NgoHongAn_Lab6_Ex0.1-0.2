# AI_AUDIT.md — Group A

Log every real case where AI-generated code was wrong, outdated, or insecure.

## Entry template
1. **Prompt issued:** (exact text you gave the AI)
2. **Faulty AI output:** (exact snippet or API that was wrong)
3. **Root cause:** (why the model got it wrong, e.g. outdated training data)
4. **Verified fix:** (what you changed, how you tested it, commit hash)

## Entries
### [2026-12-12] git add listed a file that does not exist in the scaffold
1. **Prompt issued:** Asked the AI to guide scaffolding and committing the Vite React 19 project step by step.
2. **Faulty AI output:** `git add package.json package-lock.json index.html vite.config.ts tsconfig*.json eslint.config.js public src .gitignore` → `fatal: pathspec 'eslint.config.js' did not match any files`.
3. **Root cause:** The AI assumed fixed template file names; Vite templates change names between versions.
4. **Verified fix:** Stage by exclusion instead of by name: `git add -- . ":!.env.example"`, then confirmed with `git status --short` that `.env` was not listed. Commit: <hash>.

### [2026-12-12] Commit plan contradicted itself
1. **Prompt issued:** Same session; followed the AI's two-commit plan.
2. **Faulty AI output:** Plan said the second commit would add the `typecheck` script, but the first `git add` already staged `package.json`, which holds that script.
3. **Root cause:** The plan did not track which commit would contain which file.
4. **Verified fix:** Reordered: first commit = scaffold plus script, second commit = `.env.example` only, message changed to `chore: add .env.example`. Commit: <hash>.