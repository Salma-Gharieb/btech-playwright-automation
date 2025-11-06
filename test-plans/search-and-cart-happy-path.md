# B.tech E-commerce - Search and Add to Cart Test Plan

## Test Scenario: Product Search and Cart Addition Happy Path
**Browser:** Chrome
**Environment:** Production
**URL:** https://btech.com/en

### Overview
This test plan covers the basic happy path scenario for searching a product (iPhone 16), selecting it from search results, and adding it to the cart on B.tech website.

### Test Steps

#### 1. Website Access
**Steps:**
1. Navigate to https://btech.com/en
**Expected Results:**
- Homepage loads successfully
- Search functionality is visible and accessible

#### 2. Product Search
**Steps:**
1. Locate the search input field
2. Click on the search input field
3. Type "iphone16"
4. Submit the search (press Enter or click search button)
**Expected Results:**
- Search results page loads
- Search results are displayed for "iphone16"
- Product listings are visible

#### 3. Product Selection and Verification
**Steps:**
1. Locate and clicking the first product that contains "iphone16" in its name
2. Verify the product name contains "iphone16"
2. Verify the product image is present
**Expected Results:**
- First product is clickable
- Product image is properly loaded and visible
- Product details are readable

#### 4. Add to Cart
**Steps:**
1. Click "Add to Cart" button for the selected product
**Expected Results:**
- Add to cart action is successful
- Visual confirmation of product being added to cart (notification or indicator)
- Cart counter updates to reflect the addition

#### 5. Cart Navigation
**Steps:**
1. Click on the cart icon or navigate to cart page
**Expected Results:**
- Cart page loads successfully
- Added product is visible in the cart
- Verify the cart quantity shows the correct number (1)
- Product details match the selected item

### Success Criteria
- All steps can be completed without errors
- Product successfully appears in cart
- Product image and details are correctly displayed throughout the process
