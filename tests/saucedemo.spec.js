import {expect, test} from '@playwright/test'

//login
async function login(page,user,pass) {
    await page.goto("https://www.saucedemo.com/")
    await page.fill('#user-name',user)
    await page.fill('#password',pass)
    await page.click('#login-button')
}
 

//login,cart and checkout
async function checkout(page,first,last,zip) {
    await login(page,'standard_user','secret_sauce')
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('.shopping_cart_link');
    await page.click('#checkout');
    await page.fill('#first-name', first);
    await page.fill('#last-name', last);
    await page.fill('#postal-code', zip);
    await page.click('#continue');
}



test("Test case 1",async ({page}) => {
    await login(page,'standard_user','secret_sauce')
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test("Test case 2",async ({page}) => {
    await login(page,'standard_user','mnb')
    await expect(page.locator('[data-test="error"]')).toContainText("do not match")
})

test("Test case 3",async ({page}) => {
    await login(page,'','secret_sauce')
    await expect(page.locator('[data-test="error"]')).toContainText("Username is required")
})

test("Test case 4",async ({page}) => {
    await login(page,'standard_user','')
    await expect(page.locator('[data-test="error"]')).toContainText("Password is required")
})

test("Test case 5",async ({page}) => {
    await login(page,'locked_out_user','secret_sauce')
    await expect(page.locator('[data-test="error"]')).toContainText("locked out")
})

test("Test case 6",async ({page}) => {
    await login(page,'standard_user','secret_sauce')
    await page.locator(".product_sort_container").selectOption({index:2})
    await expect(page.locator(".inventory_item_price").first()).toHaveText("$7.99")
})

test("Test case 7",async ({page}) => {
    await login(page,'standard_user','secret_sauce')
    await page.locator(".product_sort_container").selectOption({index:1})
    await expect(page.locator(".inventory_item_name").first()).toContainText("Test.allTheThings")
})

test("Test case 8",async ({page}) => {
    await login(page,'standard_user','secret_sauce')
    await page.click('#add-to-cart-sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
})

test("Test case 9",async ({page}) => {
    await login(page,'standard_user','secret_sauce')
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('#add-to-cart-sauce-labs-bike-light');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
})

test("Test case 10",async ({page}) => {
    await login(page,'standard_user','secret_sauce')
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('#remove-sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_link'))
})

test("Test case 11",async ({page}) => {
    await checkout(page,'eren','y','9870')
    await page.click('#finish')
    await expect(page.locator('.complete-header')).toContainText("Thank you for your order!")
})

test("Test case 12",async ({page}) => {
    await checkout(page,'','y','9870')
    await expect(page.locator('[data-test="error"]')).toContainText("First Name is required")
})

test("Test case 13",async ({page}) => {
    await checkout(page,'eren','y','')
    await expect(page.locator('[data-test="error"]')).toContainText("Postal Code  is required")
})

test("Test case 14",async ({page}) => {
    await checkout(page,'eren','y','1234')
    await expect(page.locator('.summary_total_label')).toContainText('$32.39')
})

test('Test case 15', async ({ page }) => {
  await login(page, 'standard_user', 'secret_sauce');
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');
  await expect(page.locator('#login-button')).toBeVisible();
});
