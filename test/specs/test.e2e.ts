describe('My Login application', () => {
    it('TestGIT', async () => {

        await browser.url('https://github.com/');

        const logclick = await $('=Sign in');
        await logclick.waitForClickable();
        await logclick.click();
        await browser.pause(2000);

        let nameinput = await $("#login_field");
        await nameinput.addValue("Admin");
         await browser.pause(2000);

        let passinput = await $("#password");
         await passinput.addValue("qwerty")
         await browser.pause(2000);
         console.log("Username and password entered successfully");

         let clickreg = await $('input.btn.btn-primary.btn-block');
         await clickreg.click();
         await browser.pause(2000);
         console.log("Login button clicked successfully");

        await browser.saveScreenshot('linkScreenshot.png');        
        await browser.pause(2000);
        console.log("Screenshot taken successfully");
    })
})
