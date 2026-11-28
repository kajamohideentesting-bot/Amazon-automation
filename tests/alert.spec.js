// // import {test} from '@playwright/test'
// // test ('handing alert', async({page})=>{
// //     await page.goto("")

// //     page.on('dialog', async (Dialog)=> {
// //        console.log( Dialog.message());
// //         console.log(Dialog.type());
// //         await page.waitForTimeout(3000);
// //         await Dialog.accept();
// //     })
// // }



// // )

// //demoqa.com/alerts

// import {test} from '@playwright/test'

// test ('Handling Alert', async({page})=>{
//     await page.goto("https://demoqa.com/alerts")

//     page.on('Dialog', async(Dialog)=>{
//        console.log( Dialog.message());
//         console.log(Dialog.type());
//         await page.waitForTimeout(3000);
//          await Dialog.accept();

//     })
// //*[@id="alertButton"]
//     await page.locator('//button[@id="alertButton"]').click();
//     // await page.waitForTimeout(3000);
//     await page.locator('//button[@id="timerAlertButton"]').click();




// })