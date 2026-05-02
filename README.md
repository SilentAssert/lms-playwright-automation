# LMS Playwright Automation
---

End-to-end UI test suite for a LMS application using Playwright.

## Overview

This project was developed as part of a hands-on [automation workshop](https://testertestarudo.com/es/workshop-portfolio-builder) led by [Manuel Ledezma](https://github.com/manuelledezma687), where the objective was not only to implement tests, but to build a maintainable structure and explore real-world QA concerns such as test architecture, scalability, and data management.

The current implementation goes beyond the workshop scope by introducing:

- Project-based setup and teardown
- Session handling via storage state
- Expanded coverage of student user flows

The suite focuses on validating key user journeys from a student perspective:

- Account registration and email confirmation
- Authentication (valid and invalid scenarios)
- Dashboard and enrolled courses
- Course navigation and lesson progression
- Access control (restricted content, admin routes)
- Session handling (login/logout)
- Account deletion (teardown)

## Tech Stack

- Playwright Test
- TypeScript
- Page Object Model (POM)
- JSON-based test data
- Environment variables via dotenv

## Project Structure

```
tests/
  setup/        → account creation and session setup
  auth/         → login scenarios
  student/      → main student flows (courses, navigation, progress, access)
  e2e/          → end-to-end flow (partial)
  teardown/     → account cleanup

src/
  pages/        → page objects
  components/   → reusable UI components
  fixtures/     → extended test fixtures
  test-data/    → JSON test data (courses)
  utils/        → helpers (step decorator, etc.)
```

## Test Architecture

Tests are organized using Playwright projects:

- `setup` → creates a student account and stores session state
- `chromium` → executes the main test suite using the stored session
- `teardown` → deletes the account after execution

Execution is parallelized with project dependencies to ensure proper ordering.

Artifacts generated:

- Video (enabled)
- Screenshots (on failure)
- Trace (on retry)

## Test Data Strategy

Course-related data is centralized in:

```
src/test-data/courses.json
```

This includes:

- Course slugs
- Course titles
- Lesson identifiers

Tests consume this data directly, avoiding hardcoded values and improving maintainability.

## Covered Flows

- Registration → email confirmation → session persistence
- Login (valid / invalid / role-based)
- Dashboard → course access → classroom
- Lesson navigation (next + sidebar)
- Progress tracking
- Access control (non-enrolled user)
- Logout and session validation
- Account deletion

## Current Limitations

- End-to-end flow is currently partially implemented (course completion, quiz execution, and certification are not fully covered yet)
- Quiz coverage is tied to the free course used in the E2E flow, since the other free courses do not include quizzes
- Tests run only on Chromium
- Some selectors depend on UI text and may be fragile
- External email service introduces potential instability

## Planned Improvements

- Complete the full end-to-end course flow using the free course that includes a quiz
- Add quiz assertions as part of the E2E course journey
- Improve selector robustness using data-testid where possible
- Evaluate multi-browser execution

## How to Run

Install dependencies:

```
npm install
```

Run tests:

```
npx playwright test
```

View report:

```
npx ortoni-report show-report
```

## Environment Variables

Required variables:

- `APP_URL`
- `STUDENT_*`
- `ADMIN_*`
- `NOT_VALID_*`
- `MAIL_URL`

## Context

This project was developed as part of a Playwright automation workshop and later extended independently to:

- Improve test structure and reusability
- Introduce a more maintainable architecture
- Explore realistic QA scenarios and constraints

The goal is not full application coverage, but to demonstrate a solid testing approach and decision-making process.


## Reporting

Test results are generated using Playwright’s built-in reporters (list with step-level output).

The project also integrates Ortoni Report to enhance result visualization and enable historical comparison across test executions.

