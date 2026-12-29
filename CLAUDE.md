# 인하공업전문대학 AI컴퓨터학과 홈페이지

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `gimtaemin/ai-computers-engineering` (via the `gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

### UI and calendar

- Before changing any UI, including 학과 일정, read [DESIGN.md](DESIGN.md). For the choice of React, TypeScript, Vite and SEED Design or the calendar integration, see [ADR-0001](docs/adr/0001-adopt-seed-design-react.md).
- Edit school and department schedules directly in [events.ts](calendar-widget/events.ts). Use `YYYY-MM-DD` for `start` and optional `end`. When rolling over the academic year, update both `FIRST_MONTH` and `LAST_MONTH`. The homepage renders these arrays directly.

## Local development

Use Node.js 24. Run `npm ci`, then `npm run dev` and open the URL printed by Vite.

## Docker preview

Run `docker compose up --build --wait` and check [the homepage](http://127.0.0.1:8080). Node.js 24 checks and builds the app, then Nginx serves the static files on the host's loopback interface.

For another port, run `PORT=8081 docker compose up --build --wait` and use that port for the preview and tests. Stop the stack with `docker compose down`.

## Verification

- Run `npm run build`. Design rules and type checks must pass and Vite must produce `dist/`.
- Run `npm test` for Playwright and axe. Chrome in the default macOS location is detected automatically. Otherwise install Chromium with `npx playwright install chromium` or use installed Chrome with `CHROME_CHANNEL=chrome npm test`.
- To test the running Docker build, run `TEST_URL=http://127.0.0.1:8080 npm test`. Confirm all tests pass against the selected target.
