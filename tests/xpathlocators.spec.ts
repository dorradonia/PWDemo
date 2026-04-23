import  {test,expect,Locator,defineConfig} from '@playwright/test';


test ("XPath demo in playright", async ({page}) => {
  //  await page.goto('/');
    //await page.waitForTimeout(100000);
    const baseUrl = 'https://demowebshop.tricentis.com/';
await page.goto(baseUrl);
await page.waitForLoadState('networkidle');
//await page.pause();
// xpath ABS
 page.locator("xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
 expect(page.locator("xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]")).toBeVisible();
 // xpath RELATIVE
 page.locator("xpath=//img[@alt='Tricentis Demo Web Shop']");
 expect(page.locator("xpath=//img[@alt='Tricentis Demo Web Shop']")).toBeVisible();

 //Contains
  const products:Locator=page.locator("//h2/a[contains(@href,'computer')]");
  const count=await products.count();
  console.log("Total products: "+count);
  expect(count).toBeGreaterThan(0);
  //console.log (await products.textContent()); //strict mode violation
  console.log("first computer related product:" ,await products.first().textContent());
    console.log("Last computer related product:" ,await products.last().textContent());
      console.log("Nth computer related product:" ,await products.nth(2).textContent(1));
      //start-with
      //text() or normmalize-space

})