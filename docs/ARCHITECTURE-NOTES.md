# Architecture Notes

This demo repo is the public-safe separation point from the private working system that produced it.

Current scaffold architecture:

```text
static sanitized JSON fixtures
  -> plain browser demo shell
  -> local readout cards
  -> external-action lock copy
```

Future extraction path:

1. Keep fixture provider static.
2. Extract or rebuild UI components into this public-safe demo boundary.
3. Replace private/internal paths with repo-relative paths.
4. Add a smoke test for no execution controls.
5. Only after approval, create/push a public GitHub repo.

No backend/API, auth, database, payment, live refresh, or deployment is configured here.
