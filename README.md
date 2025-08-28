# Ministry Scheduler

An Electron desktop app that helps church admins schedule nursery (and other ministry) volunteers using Planning Center data. Define rules like “A and B can’t serve together” or “Z ≤ 2x/year,” pull blockouts + history, generate fair schedules, and write assignments back to Planning Center Services.

## Features (v1)
- OAuth2 PKCE login to Planning Center
- Fetch eligible volunteers from **Services** (team/position) or **People** (list/tag)
- Constraint builder: pairwise exclusions, per-period caps, min gap between assignments
- Deterministic baseline scheduler + optional AI “refinement”
- Preview calendar grid, lock/swap, then “Apply” back to Services Plans/Times
- Local history to avoid over-scheduling

## Tech
- Electron + React + TypeScript
- Vite, npm, Turborepo (monorepo)
- SQLite (better-sqlite3) or IndexedDB for local cache
- Axios with rate-limit handling
- Keytar for secure token storage

## Quickstart
1. `npm i`
2. Create a Planning Center OAuth app (Authorization Code + PKCE). Put creds in `.env` (see `.env.example`).
3. `npm dev` to run Electron.
4. Connect your org, select a Services team/position, set a date range, add rules, and run the scheduler.

## Packages
- `packages/core`: Scheduling engine + shared types
- `packages/pco-sdk`: Thin JSON:API client for Planning Center (Services + People)
- `apps/desktop`: Electron app (main, preload, renderer)

## Contributing
See [CONTRIBUTING.md](./CONTRIBUTING.md) and [docs/CODING_STANDARDS.md](./docs/CODING_STANDARDS.md).

## Security
- Tokens stored with OS keychain via keytar
- Strict IPC and CSP; Node disabled in renderer
- See [docs/SECURITY.md](./docs/SECURITY.md)
