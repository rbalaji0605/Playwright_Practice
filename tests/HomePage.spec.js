import {test, expect } from '@playwright/test'

test('Home page login', async ({ page }) => {

    await page.goto('https://www.amazon.in');

    const title = await page.title();
    console.log(title);

});