# OrangeHRM UI Automation (Cypress + BDD + POM)

UI test automation for the OrangeHRM demo site using Cypress, Cucumber (BDD), and the Page Object Model (POM).

- **Application under test:** https://opensource-demo.orangehrmlive.com/
- **Author:** Zayed Umara Djoewarsa

## Features Covered

| Feature | Scenarios | Tests Run |
|---------|-----------|-----------|
| Login | 3 (1 Scenario Outline with 6 examples) | 8 |
| Logout | 2 | 2 |
| My Info | 3 | 3 |
| Admin - System Users | 3 | 3 |
| **Total** | **11** | **16** |

The `.feature` files are reused from Project 1 (BDD Test Case Design).

## Prerequisites

- Node.js (LTS version recommended)
- Google Chrome
- Internet connection (tests run against the public demo site)

## Installation

```bash
git clone [repository-url]
cd [repository-folder]
npm install
```

## Running the Tests

```bash
# Interactive mode (Cypress Test Runner)
npx cypress open

# Headless mode, all features
npx cypress run --browser chrome

# A single feature
npx cypress run --browser chrome --spec "cypress/e2e/features/login.feature"
```

## Project Structure

```
cypress/
  e2e/
    features/                  # Gherkin scenarios (.feature)
      login.feature
      logout.feature
      my_info.feature
      admin_users.feature
  support/
    pages/                     # Page Object classes (all selectors live here)
      LoginPage.js
      DashboardPage.js
      NavigationPage.js
      MyInfoPage.js
      AdminUsersPage.js
    step_definitions/          # Step definitions (call POM methods only)
      common.steps.js
      login.steps.js
      logout.steps.js
      my_info.steps.js
      admin_users.steps.js
    e2e.js                     # Global support file
  reports/                     # Cucumber JSON and HTML reports (generated)
  videos/                      # Run videos (generated)
  screenshots/                 # Failure screenshots (generated)
cypress.config.js
package.json
```

## Design Principles

- **BDD:** scenarios are written in Gherkin (Given-When-Then) and kept separate from the code.
- **POM:** page classes hold the element selectors and page actions. Step definitions only call POM methods, so a UI change only requires updating one class.
- **Reusability:** shared steps (for example, logging in as Admin) live in `common.steps.js` and are reused across features.

## Test Reports

After `npx cypress run`, the results are available at:

- `cypress/reports/cucumber-report.html`
- `cypress/reports/cucumber-report.json`
- `cypress/videos/` (video per feature)

Latest run: **16 of 16 tests passed** (see screenshot in `[folder/path]`).

## Notes

- The OrangeHRM demo is a shared public site and can be slow. `pageLoadTimeout` is set to 120 seconds and `retries.runMode` is set to 2 in `cypress.config.js` to reduce flaky failures caused by the site, not by the tests.
- The demo throws an unhandled promise rejection (`Cannot read properties of undefined (reading 'response')`) during logout. This is an application-side error, so it is ignored through a narrowly scoped `uncaught:exception` handler in `cypress/support/e2e.js`.
- The "Update Other Id successfully" scenario edits the Other Id field because the Nickname field is not shown on the demo's Personal Details page.
- Demo data is reset periodically, so test data that depends on existing records is limited to the default `Admin` user.