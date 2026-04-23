
/* 
page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.(value)
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
*/
import {test,expect, Locator,defineConfig} from '@playwright/test';

  test.setTimeout(100000);

test ("verify playwright locators", async ({page}) => {
    await page.goto("https://demo.nopcommerce.com/");
    
    //page.getByAltText() to locate an element, usually image, by its text alternative.

    await page.getByAltText('nopCommerce demo store');
   

    //page.getByText() to locate by text content.
    const text:Locator = page.getByText('Welcome to our store');
    await expect(text).toBeVisible();
    //await expect(page.getByText("Welcome to our store")).toBeVisible();

    // page.getByRole() to locate by explicit and implicit accessibility attributes(btn,checkbox,links,tables).
    await page.getByRole("link", {name: 'Register'}).click();
    // await register.click();
    //await expect(page.getByRole("heading", {name: 'Register'})).toBeVisible({timeout: 100000});
   // getbylabel to locate a form control by associated label's text.
   page.waitForTimeout(5000);
    await page.getByLabel(/'First name:'/).fill("John",{timeout: 100000});
    page.waitForTimeout(5000);
    await page.getByLabel(/'Last name:'/).fill("Doe",{timeout: 100000});
    page.waitForTimeout(5000);
    await page.getByLabel(/'Email:'/).fill("john.doe@example.com",{timeout: 100000});
    page.waitForTimeout(5000);
    
    //getbyplaceholder:Locator = page.getByPlaceholder('Search store');
    await page.getByPlaceholder(/'Search store'/).fill("Password123",{timeout: 100000});
})

