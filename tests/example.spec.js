import {test} from '@playwright/test';

test ('open amazon', async({page}) => {
await page.goto('https://www.amazon.in/');
const titleAmazon = await page.title();
const urlAmazon = await page.url();
console.log(urlAmazon);
console.log(titleAmazon);
await page.locator('#twotabsearchtextbox').fill('iphone 14 pro max')
await page.locator('#nav-search-submit-button').click();

await page.screenshot({path:'D:/kaja/PlayWright Class/screenshot/amazon.png'});


// await page.goto('https://www.instagram.com/');
// const titleInstagram = await page.title();
// const urlInstagram = await page.url();
// console.log(urlInstagram);
// console.log(titleInstagram);
// // await page.screenshot({path:'D:\kaja\PlayWright Class\screenshot\instagram.svg'});

// await page.goBack();
// const titleFlipcartBack = await page.title();
// console.log(titleFlipcartBack);

})



// test ('amazon', async({page}) => {
// await page.goto('https://www.amazon.in/');
// const urlAmazon = await page.url();
// console.log(urlAmazon);
// // await page.screenshot({path:'D:\\kaja\\PlayWright Class\\screenshot\\amazon.png'});


// await page.goto('https://www.makemytrip.com/');
// const titleMakeMyTrip = await page.title();
// console.log(titleMakeMyTrip);
// // await page.screenshot({path:'D:\\kaja\\PlayWright Class\\screenshot\\makemytrip.png'});


// await page.goto('https://www.facebook.com/');
// // await page.screenshot({path:'D:\\kaja\\PlayWright Class\\screenshot\\facebook.png'});

// await page.goBack();
// await page.goBack();
// })
