const { test, expect } = require('@playwright/test');

test.describe('Product Search and Cart Addition Test', () => {
  test('Search for iPhone16 and add to cart', async ({ page }) => {
    // Configure longer timeouts for stability
    test.slow();
    
    try {
      // Navigate to B.tech website
      await page.goto('https://btech.com/en', {
        waitUntil: 'domcontentloaded'
      });
      
      // Wait for and verify page loaded
      await expect(page).toHaveTitle(/B.TECH/);
      
      // Search for iPhone16
      const searchInput = page.getByRole('textbox', { name: 'What are you looking for?' });
      await expect(searchInput).toBeVisible({ timeout: 10000 });
      await expect(searchInput).toBeEnabled();
      await searchInput.fill('iphone16');
      
      // Press Enter with a small delay 
      await page.waitForTimeout(1000); 
      await page.keyboard.press('Enter');
      
      // Wait for search results and verify - using more specific selector for Teal variant
      const productLink = page.getByRole('link', {
        name: /iPhone 16.*128 GB.*Teal/i,
        exact: false
      }).first();
      
      // Wait for search results to load with longer timeout
      await expect(productLink).toBeVisible({ timeout: 15000 });
      await productLink.click();
      
      // Verify product page loaded correctly - using more specific selector
      const productHeading = page.getByRole('heading', { 
        name: /iPhone 16.*Teal/i
      });
      await expect(productHeading).toBeVisible({ timeout: 10000 });
      
      // Add product to cart with verification
      const addToCartButton = page.getByRole('button', { name: /add to cart/i });
      await expect(addToCartButton).toBeVisible();
      await expect(addToCartButton).toBeEnabled();
      await addToCartButton.click();
      
      // Wait for cart to update and verify
      const cartLink = page.getByRole('link', { name: /cart 1/i });
      await expect(cartLink).toBeVisible({ timeout: 10000 });
      await expect(cartLink).toBeEnabled();
      await cartLink.click();
      
      // Verify cart page loaded
      await expect(page).toHaveURL(/\/cart$/);
      await expect(page).toHaveTitle(/Cart/i);
      
      // Verify iPhone is in the cart - using more specific selector
      const cartItem = page.getByText(/iPhone 16.*Teal/i);
      await expect(cartItem).toBeVisible({ timeout: 10000 });
      
    } catch (error) {
      // Take screenshot on failure
      await page.screenshot({ path: './test-results/search-cart-error.png' });
      throw error; 
    }
  });
});