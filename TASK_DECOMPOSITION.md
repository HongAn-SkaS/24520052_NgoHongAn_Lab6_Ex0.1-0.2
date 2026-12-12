# TASK_DECOMPOSITION.md — Group A (Ex 0.1 + Ex 0.2)

**Goal:** Modernize the legacy Lab 6 front end: React 19 `createRoot`, TS strict, Zod, Firebase v10+ modular auth, native `FormData`, stable keys, delta-synced Pusher feed.
**Out of scope:** backend, signed uploads (Group B), MCP/agents (Group C).

| ID | Task | Ex | Deliverable | Done when |
|----|------|----|-------------|-----------|
| T1 | Repo + docs skeleton | – | project-rules.md, TASK_DECOMPOSITION.md, AI_AUDIT.md | Docs committed |
| T2 | Scaffold Vite + React 19 + TS strict | 0.1 | `main.tsx` with `createRoot`; `.env.example`; `.gitignore` blocks `.env` | `npm run typecheck` = 0 errors |
| T3 | Zod schemas + types | 0.1 | `schemas/auth.ts`, `schemas/post.ts` | Types inferred from Zod only |
| T4 | Firebase v10 modular + `useAuth` | 0.1 | One `onAuthStateChanged` subscription, deps `[]` | No re-subscribe while typing |
| T5 | Accessible auth dialog | 0.1 | Native `<dialog>`, `useId` + `<label htmlFor>`, form `onSubmit`, no `<center>` | Keyboard + screen-reader usable |
| T6 | Feed UI hygiene | 0.2 | `PostCard` with `key={post._id}`, `<button>` actions, no `console.log` in JSX | Zero console warnings |
| T7 | Native `FormData` upload form | 0.2 | `EvidenceUploadForm` (no `form-data` package, no manual boundary header) | Request shows browser-set multipart boundary |
| T8 | Delta feed hook | 0.2 | `usePusherDelta`: dedupe by `_id`, `unbind_all()` + `disconnect()` on unmount | No duplicates, no leaked connections |
| T9 | Verification | both | typecheck, lint, grep for forbidden patterns | All checks pass |
| T10 | AI audit + release | both | ≥ 2 real entries in AI_AUDIT.md, README, tag `group-a-v1` | Repo pushed |