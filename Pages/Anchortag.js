
import { expect } from "@playwright/test";

export default class Anchortag {

    constructor(page) {

        this.page = page;

        // Locator for all anchor tags
        this.Anchortagcontainer = page.locator(
            "main.es-wrap a.card__yAY"
        );

        // Locator for Show all tips
        this.ShowAllTips = page.getByText(
            "Show all tips",
            { exact: true }
        );

        // Locator for Mobile Testing Pyramid
        this.MobileTestingPyramid = this.Anchortagcontainer.filter({
            hasText: "The Mobile Testing Pyramid"
        });

        // Locator for Safari Driver
        this.SafariDriverLink = this.Anchortagcontainer.filter({
            hasText: "Safari Driver"
        });

    }


    // Navigate to Elemental Selenium Tips page
    async goto() {

        await this.page.goto(
            "https://elementalselenium.com/tips"
        );

        await this.page.waitForLoadState("domcontentloaded");

    }


    // Validate and print anchor tags
    async Anchortagvalidation() {

        // Step 1: Click Show all tips
        await expect(this.ShowAllTips).toBeVisible();

        await this.ShowAllTips.click();

        console.log("Show all tips clicked successfully.");


        // Step 2: Count all anchor tags
        const totalcount = await this.Anchortagcontainer.count();

        console.log("Total Anchor Tags Count:", totalcount);

        expect(totalcount).toBe(80);


        // Step 3: Print all anchor tag texts
        for (let i = 0; i < totalcount; i++) {

            const totalanchortext =
                (await this.Anchortagcontainer.nth(i).innerText()).trim();

            console.log(
                `Anchor Text ${i + 1}: ${totalanchortext}`
            );

        }


        // Step 4: Verify Mobile Testing Pyramid
        await expect(this.MobileTestingPyramid).toHaveCount(1);

        await expect(this.MobileTestingPyramid).toBeVisible();

        console.log(
            "PASS: Mobile Testing Pyramid is available."
        );


        // Step 5: Verify Safari Driver link
        await expect(this.SafariDriverLink).toHaveCount(1);

        await expect(this.SafariDriverLink).toBeVisible();

        console.log(
            "PASS: Safari Driver link is available."
        );


        // Step 6: Click Safari Driver
        await this.SafariDriverLink.click();

        console.log("Safari Driver link clicked.");


        // Step 7: Verify SafariDriver page heading
        const heading = this.page.getByRole(
            "heading",
            { name: "SafariDriver" }
        );

        await expect(heading).toBeVisible();

        await expect(heading).toContainText(
            /SafariDriver/i
        );

        console.log(
            "PASS: SafariDriver page opened successfully."
        );

    }

}
