import {expect, test} from '@playwright/test'
import data from '../testData/data.json'
import {Login} from  "../pages/logins"

async function login(page,user=data.valid) {
    const lg=new Login(page)
    await page.goto(data.url)
    await lg.usn.fill(user.username)
    await lg.pwd.fill(user.password)
    await lg.btn.click()
}



// test('TC01 valid login',async({page}) => {
//     await login(page)
//     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
//   })

//   test('TC02 wrong password',async({page}) => {
//     await login(page, data.wrong)
//     await expect(page.locator('[data-test="error"]')).toContainText('do not match')
//   })

//   test('TC03 locked user',async({page}) => {
//     await login(page, data.locked)
//     await expect(page.locator('[data-test="error"]')).toContainText('locked out')
//   })

  test.beforeEach(async({page}) => {
    await login(page)
  })


  test('TC04 sort price low to high',async({page}) => {
    await page.locator('.product_sort_container').selectOption({index:2})
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$7.99')
  })

  test('TC05 add to cart',async({page}) => {
    await page.locator('#add-to-cart-sauce-labs-backpack').click()
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1')
  })

  test('TC06 remove from cart',async({page}) => {
    await page.locator('#add-to-cart-sauce-labs-backpack').click()
    await page.locator('#remove-sauce-labs-backpack').click()
    expect(page.locator('.shopping_cart_link'))
  })

//   test.beforeEach(async({page}) => {
//     await login(page)
//     await page.locator('#add-to-cart-sauce-labs-backpack').click()
//     await page.locator('.shopping_cart_link').click()
//     await page.locator('#checkout').click()
//   })

//   async function checkout(page, first, zip) {
//     await page.locator('#first-name').fill(first)
//     await page.locator('#last-name').fill(data.customer.last)
//     await page.locator('#postal-code').fill(zip)
//     await page.locator('#continue').click()
//   }

//   test('TC07 complete order',async({page}) => {
//     await checkout(page, data.customer.first, data.customer.zip)
//     await page.locator('#finish').click()
//     await expect(page.getByText('Thank you for your order!')).toBeVisible()
//   })

//   test('TC08 empty first name',async({page}) => {
//     await checkout(page, '', data.customer.zip)
//     await expect(page.locator('[data-test="error"]')).toContainText('First Name is required')
//   })

//   test('TC09 empty postal code',async({page}) => {
//     await checkout(page, data.customer.first, '')
//     await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required')
//   })




