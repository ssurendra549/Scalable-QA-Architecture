# API Tests (Playwright)

This folder contains Playwright-based API tests. The tests are structured to be:
- Deterministic (use `test-data/` fixtures)
- Fast and isolated
- Reportable via Playwright HTML report

Run:

```
cd api-tests
npm ci
npx playwright test
```

### Allure reporting

Generate an Allure report after tests:

```
# run tests (writes allure results to allure-results)
npm ci
npx playwright test
# generate HTML report to reports/api-allure
npx allure generate allure-results -o reports/api-allure --clean
# view locally (optional)
npx allure open reports/api-allure
```

