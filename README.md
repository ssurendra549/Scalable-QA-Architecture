# Scalable-QA-Architecture
**A professional QA architecture sample repository for a QA engineering portfolio.**

---

## Overview

This repository demonstrates a Scalable QA Architecture with a strong emphasis on: **deterministic test data**, **modular test design**, and **CI/CD integration**.

It contains sample API, E2E, mobile, and performance tests along with CI workflows and documentation placeholders.

---

## Architecture Layers

- **API & Contract**: Fast, reliable API tests exercising business logic and contracts
- **E2E**: Browser-based flows to validate user journeys and integrations
- **Mobile**: App tests (Appium / Maestro) for native & hybrid apps
- **Performance**: Load/stress tests using K6
- **CI/CD**: Orchestrated pipeline that runs tests sequentially and produces reports

---

## Tech Stack

- Playwright (API & E2E)
- Cypress (E2E)
- WebdriverIO / Appium / Maestro (Mobile)
- K6 (Performance)
- Docker (Test environments & reproducibility)

---

## How to run locally

> Requirements: Node.js (16+), npm/yarn, Docker (optional), Appium (for mobile), k6 (for performance)

API tests (Playwright):

```bash
cd api-tests
npm ci
npx playwright test
```

E2E tests (Cypress):

```bash
cd e2e-tests
npm ci
npx cypress run
```

Mobile tests (Appium):

```bash
# start Appium server on localhost:4723; then:
cd mobile-tests
npm ci
node tests/sample-appium.js
```

Performance (k6):

```bash
cd performance-tests
k6 run sample-load-test.js
```

---

## CI/CD

A GitHub Actions workflow is included at `.github/workflows/qa-pipeline.yml` (also mirrored in `ci-cd/qa-pipeline.yml`). It runs tests sequentially: **API → E2E → Mobile → Performance** and generates a placeholder report artifact.

### Allure reports

The workflow now generates Allure HTML reports for **API** and **E2E** suites and uploads them as artifacts. Artifact names:

- `api-allure-report` — HTML report from `api-tests`
- `e2e-allure-report` — HTML report from `e2e-tests`

You can download and view these artifacts from the workflow run in the Actions UI.

---

## Best Practices Demonstrated

- Deterministic test data in `/test-data`
- Modular tests and page objects
- Clearly separated test types and sample CI integration

---

## Sample Snippets

### API (Playwright)

```js
// api-tests/tests/api/sample-api.spec.js
const { test, expect } = require('@playwright/test');
const users = require('../../test-data/users.json');

test('sample API health and user check', async ({ request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/users/1');
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body).toHaveProperty('id', 1);
});
```

### E2E (Cypress - Page Object)

```js
// e2e-tests/cypress/e2e/sample-e2e.spec.js
const LoginPage = require('../support/pages/loginPage');

describe('Login flow', () => {
  it('logs in successfully', () => {
    const login = new LoginPage();
    login.visit();
    login.login('user@example.com', 'password');
    cy.contains('Welcome').should('be.visible');
  });
});
```

### Mobile (Appium - WebDriver client)

```js
// mobile-tests/tests/sample-appium.js
// Connects to Appium server at http://localhost:4723
// Demonstrates deterministic caps and a simple interaction
```

### Performance (k6)

```js
// performance-tests/sample-load-test.js
import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = { stages: [{ duration: '30s', target: 20 }] };

export default function () {
  const res = http.get('https://test-api.k6.io/public/crocodiles/1/');
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}
```

---

## Reports / Screenshots

Placeholders for reports/screenshots are in `docs/` and test folders. Replace the placeholder images with real screenshots from your CI runs or local execution.

---

## License

MIT