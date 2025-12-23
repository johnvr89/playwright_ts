import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/loginPage';
import { HomePage } from '../../pages/homePage';
const credentials   = require('../../data/example.json');
const products   = require('../../data/products.json');


let loginPage: LoginPage;
let homePage: HomePage;


//setup
test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  homePage = new HomePage(page);

  await loginPage.goto();
  await loginPage.login(credentials.username, credentials.password);
  await expect(homePage.title).toBeVisible();
});

//teardown
test.afterEach(async () => {
  await homePage.logout();
});

test('Login', async () => {
  expect(true).toBe(true);
});

test('Add to cart', async ({ page }) => {
  await homePage.selectProduct(products.product1);
  await page.locator('#add-to-cart').click();
  await page.locator('a[data-test="shopping-cart-link"]').click();
  await expect(
    page.locator('.inventory_item_name', { hasText: products.product1 })
  ).toBeVisible();
});


/*

test('To do list', async ({ page }) => {

  await page.goto('https://demo.playwright.dev/todomvc/');
  await page.locator('.new-todo').fill('Complete Playwright Challenge');
  await page.locator('.new-todo').press('Enter');
  await page.locator('.new-todo').fill('Submit the Challenge');
  await page.locator('.new-todo').press('Enter');

  await expect(page.locator('.todo-list li')).toHaveCount(2);

  await page.locator('.toggle').first().click();

  await expect(page.locator('li[data-testid="todo-item"]').first()).toContainClass('completed');

  await page.getByText('Completed').click();


});
*/
