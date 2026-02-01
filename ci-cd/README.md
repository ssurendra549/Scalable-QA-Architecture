# CI/CD

The `ci-cd/qa-pipeline.yml` contains a GitHub Actions workflow that executes the full QA suite sequentially:

1. API tests (Playwright)
2. E2E tests (Cypress)
3. Mobile tests (Appium placeholder)
4. Performance tests (k6)

The workflow produces a placeholder report at `reports/QA-report.txt` and uploads it as an artifact. In addition, the workflow generates Allure HTML reports for the API and E2E suites and uploads them as `api-allure-report` and `e2e-allure-report` artifacts.

For mobile tests, prefer using self-hosted runners with device access or cloud device farms.
