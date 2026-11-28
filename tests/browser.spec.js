import {test, chromium} from '@playwright/test';

test ('open google', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext({
            recordVideo: {dir:'./videos/'}

    });
    const page = await context.newPage();

    await page.goto('https://demoqa.com/text-box');
    await page.locator('#userName').fill('kaja mohideen');
    await page.locator('#userEmail').fill('kajamohideen@gmail.com');
    await page.locator('#currentAddress').fill('test curent address');
    await page.locator('#permanentAddress').fill('test permanent address');
    await page.locator('#submit').click();
    await page.waitForTimeout(5000);




})