# brc-playwright-poc

This project contains playwright demo/poc initiatives

- Simple sanity tests for brc website (navigate all pages, validate footer, test chatbot)
- Testing of Parallel Execution (Chrome, Safari)
- Testing of playwrights browser context functionality - https://playwright.dev/docs/api/class-browsercontext

#### Installation

    npm init playwright@latest

#### To Run Tests Standard

    npx playwright test

#### To Run Tests Headed

    npx playwright test --headed

#### To Run Tests in UI mode

    npx playwright test --ui
