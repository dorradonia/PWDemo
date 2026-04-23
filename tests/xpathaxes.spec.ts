import {test ,expect,Locator} from "@playwright/test"


    test ("Xpath Axes demo", async ({page}) => {
    //await page.waitForLoadState('networkidle');

    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    //self axis select td element
    const germanyCell: Locator=page.locator("//td[text()='Germany']/self::td");
    await expect(germanyCell).toHaveText('Germany');
    // Parent Axes get parent tr germany cell
    const germanyRow: Locator = page.locator("//td[text()='Germany']/parent::tr");
    //await expect(germanyRow).toBeVisible();
    console.log(await germanyRow.textContent());

// Child axis get all td elements in germany row
    const germanyRowCells: Locator = page.locator("//td[text()='Germany']/parent::tr/child::td");
    console.log(await germanyRowCells.allTextContents()); 
})