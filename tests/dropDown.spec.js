import {test} from '@playwright/test';

test ('dropdown', async({page}) =>{

    await page.goto('https://www.testautomationcentral.com/demo/dropdown.html')
    await page.locator('//button[@data-target="simple-dropdown"]').click()
    await page.locator('.form-select').selectOption({value: 'option 1'})
})