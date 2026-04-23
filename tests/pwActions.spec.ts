import {test,expect,Locator} from "@playwright/test"

test (" Actions demo", async ({page}) => {
    //await page.waitForLoadState('networkidle');

    await page.goto("https://testautomationpractice.blogspot.com/");
    const textbox:Locator = page.locator('#name');
    expect(textbox).toBeVisible();
    await expect(textbox).toBeEnabled();
    const maxLength = await textbox.getAttribute("maxlength");
    console.log(maxLength);
    expect(maxLength).toBe("15");
   await page.waitForTimeout(5000);
    await textbox.fill("Dorra Nsir");
   //console.log("text content of First Name", await textbox.textContent()); // text content of First Name null
   const entredValue = await textbox.inputValue();
   console.log("Input Value of FisrtName:",entredValue); // Dorra Nsir
   expect(entredValue).toBe("Dorra Nsir");
      await page.waitForTimeout(5000);
      
      });
   
      //Actions Radio Button
         test ("Radio Button demo", async ({page}) => {
       await page.goto("https://testautomationpractice.blogspot.com/");
        const radioButton:Locator = page.locator('#male')
       await expect(radioButton).toBeVisible();
        await expect(radioButton).toBeEnabled();
        expect(await radioButton.isChecked()).toBe(false);
        await radioButton.check();
        expect(radioButton).toBeChecked();
        await page.waitForTimeout(5000);    

});
//Actions Check Box
         test.only ("Check Box demo", async ({page}) => {
       await page.goto("https://testautomationpractice.blogspot.com/");
        const checkBox:Locator = page.getByLabel('Sunday');
        await checkBox.check();
        expect(checkBox).toBeChecked();
        await page.waitForTimeout(5000); 
        //check each check box
        const days:Locator = page.locator("input[type='checkbox']");  
        const count = await checkBox.count();
        console.log("Number of check boxes:", count);
        await checkBox.check();
    await page.waitForTimeout(5000); 



    });



