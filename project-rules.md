# project-rules.md — Group A

## Stack (approved)
React 19 (`createRoot`), TypeScript strict, Vite, Zod, Firebase v10+ modular SDK, pusher-js.

## Forbidden patterns
- `ReactDOM.render`, Firebase v8 namespaced API, Create React App, MUI v4 `makeStyles`
- The Node `form-data` package in browser code; manual `multipart` boundary headers
- Hardcoded secrets; any `*.herokuapp.com` URL; committed `.env` files
- `<center>`, clickable `<div>` instead of `<button>`, `console.log` inside JSX
- `any` type annotations

## Required practices
- All env values come from `import.meta.env.VITE_*`; `.env.example` is committed, `.env` is not.
- Every `.map()` over data uses a stable `key={item._id}`.
- Every subscription (Firebase, Pusher) is created once and cleaned up on unmount.
- Every form uses `onSubmit`, and every input has an associated `<label htmlFor>` (via `useId`).

## Verification before each push
1. `npm run typecheck` → 0 errors
2. `npm run lint` → 0 errors
3. Browser console → 0 warnings

## Commit convention
Atomic commits, Conventional Commits style: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`.