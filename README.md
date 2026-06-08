# Playwright CURA Healthcare E2E Automation

End-to-end test automation framework for CURA Healthcare using Playwright + TypeScript.

This project demonstrates a scalable Page Object Model (POM) architecture with fixtures, reusable test data, and maintainable test design patterns.

## How to run?
1. Install dependencies
```bash
npm install
```
2. Install Playwright browsers
```bash
npx playwright install
```

## Running Tests
Run all tests
```bash
npx playwright test
```
Run tests in headed mode
```bash
npx playwright test --headed
```
Run a specific test file
```bash
npx playwright test tests/appointment.spec.ts
```
Debug mode
```bash
npx playwright test --debug
```

## Reports
After execution, view the HTML report:
```bash
npx playwright show-report
```

## Example Test Flow
1. Login to CURA Healthcare
2. Book a medical appointment
3. Validate appointment confirmation summary

## Example Test
```typescript
test('book appointment successfully', async ({
  loginPage,
  appointmentPage,
  summaryPage
}) => {
  await loginPage.login('John Doe', 'password123');

  await appointmentPage.bookAppointment({
    facility: 'Tokyo CURA Healthcare Center',
    applyForHospitalReadmission: true,
    healthcareProgram: 'Medicare'
  });

  await summaryPage.verifyAppointmentDetails();
});
```

## Debugging
Pause execution in test
```typescript
await page.pause();
```
Run in debug mode
```bash
PWDEBUG=1 npx playwright test --headed
```

## Design Principles
- Tests contain only business logic
- Page Objects encapsulate all UI interactions
- Fixtures manage dependency injection
- Test data is externalized and reusable
- No direct selector usage inside test files

## Future Improvements
- Add CI/CD pipeline (GitHub Actions)
- Add test tagging (smoke / regression suites)
- Add parallel execution optimization
- Add API validation alongside UI tests
- Add reporting integrations (Allure / Slack notifications)

## Tech Stack
- Playwright
- TypeScript
- Node.js
- Playwright Test Runner

## Project Structure
tests/         → Test specs (no direct page object instantiation)

pages/         → Page Object Models (UI interactions)

fixtures/      → Custom Playwright fixtures for dependency injection

data/          → Test data and builders

utils/         → Helper utilities (date formatting, etc.)

This structure enforces separation of concerns:
- Tests remain readable and business-focused
- UI logic is encapsulated in Page Objects
- Fixtures handle dependency injection cleanly

## Architecture Overview

This framework is designed with maintainability and scalability in mind.

## Page Object Model (POM)

All UI interactions are encapsulated in page classes:
- LoginPage
- AppointmentPage
- SummaryPage

This ensures:
- Reduced duplication
- Centralized selector management
- Cleaner test logic

## Fixtures (Dependency Injection)

Custom Playwright fixtures are used to inject page objects directly into tests.

This eliminates manual instantiation and ensures consistency across test runs.

## Test Data Layer

All static and reusable test data is stored in /data, separating:
- test logic
- test inputs

This improves readability and makes test updates safer and faster.

## Utilities

Reusable helper functions (e.g., date formatting, transformations) are placed in /utils to avoid duplication across tests.

