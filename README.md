# Hybrid Testing Boilerplate: **Jest (Unit)** + **Playwright (E2E)**

A production-ready starter that combines **Jest** for unit tests and **Playwright** (with POM) for end-to-end browser tests — all in **TypeScript**.

## ✅ Prerequisites
- Node.js 18+

## 🚀 Setup
```bash
npm install
npm run install:browsers
# optional: set base url for E2E
export BASE_URL="http://localhost:3000"
```

## ▶️ Run
```bash
# run unit tests
npm run test:unit

# run e2e tests
npm run test:e2e

# UI mode for E2E
npm run test:ui

# show last Playwright report
npm run report
```

## 📁 Structure
- `src/` — Sample app code (units for Jest)
- `tests/unit/` — Jest unit tests
- `pages/` — Playwright Page Objects
- `tests/e2e/` — Playwright E2E specs
- `fixtures/` — Shared JSONs
- `utils/` — Helpers shared by tests
- `reports/` — Playwright HTML report & artifacts

## 🧩 Why this stack?
- **Jest** is fast and ergonomic for pure logic and component-level tests.
- **Playwright** is robust for realistic browser flows across Chromium/Firefox/WebKit.
- Keep feedback loops tight: run units frequently, run E2E for confidence.

---

### CI Tips
- Run `npm run test:unit` on every push.
- Run `npm run test:e2e` on PRs or nightly.
- Cache `~/.cache/ms-playwright` between CI runs.

## Author

[BABOR-AIQA](https://github.com/BABOR-AIQA)
