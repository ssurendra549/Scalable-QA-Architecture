# E2E Tests (Cypress)

Includes a simple Page Object example and a sample spec that runs against `https://example.cypress.io`.

Run:

```
cd e2e-tests
npm ci
npx cypress run
```

### Allure reporting

After running Cypress, generate the Allure report:

```
# run tests (plugin writes results to allure-results)
npm ci
npx cypress run
# generate HTML report to reports/e2e-allure
npx allure generate allure-results -o reports/e2e-allure --clean
# view locally (optional)
npx allure open reports/e2e-allure
```
