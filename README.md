# Sauce Demo Testing

Playwright tests for https://www.saucedemo.com using JavaScript.

- tests/saucedemo.spec.js : 15 automated tests
- tests/saucedemopom.spec.js : 9 tests using Page Object Model and JSON data
- Excel files : manual test cases

## Run
```bash
npm install
npx playwright install
npx playwright test --project=chromium
```
