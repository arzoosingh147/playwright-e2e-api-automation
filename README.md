# Playwright E2E & API Test Automation Suite

Automated end-to-end UI and REST API testing framework built with **Playwright**, **TypeScript**, **Page Object Model (POM)**, and **GitHub Actions CI**.

## Features & Architecture
- **Page Object Model (`pages/`):** Separates UI locators and page actions from test assertions for maintainability.
- **E2E UI Suite (`tests/e2e/`):** Covers authentication (valid & locked-out negative flows), cart state verification, and end-to-end checkout.
- **REST API Suite (`tests/api/`):** Validates HTTP status codes, JSON response schemas, and payload creation.
- **Anti-Flakiness Practices:** Uses Playwright web-first auto-waiting assertions instead of static sleeps, with automatic trace and screenshot capture on retry/failure.
- **CI/CD Integration (`.github/workflows/playwright.yml`):** Automatically executes the full suite on every push and pull request, uploading HTML test reports as build artifacts.

## Run Locally
```bash
npm install
npx playwright install --with-deps
npx playwright test
npx playwright show-report