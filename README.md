# B.tech E-commerce Test Automation

Simple automated test for B.tech e-commerce website using Playwright.

## What the test does

1. Opens B.tech website
2. Searches for iPhone16
3. Adds product to cart
4. Verifies cart content

## How to run

1. Install dependencies:
```bash
npm install
npx playwright install

## Run The Test
# Run in headless mode
npx playwright test BtechScenario.spec.ts

# Run in browser (headed mode)
npx playwright test BtechScenario.spec.ts --headed

# Screenshots
Failed test screenshots are saved in test-results folder