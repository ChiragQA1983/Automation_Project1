
import { expect } from "@playwright/test";

export default class ULLinksValidation {

    constructor(page) {

        this.page = page;

        // All anchor tags inside footer
        this.UIAnchorElements = page.locator("footer a");

    }


    async goto() {

        await this.page.goto("https://elementalselenium.com/");

        await this.page.waitForLoadState("domcontentloaded");

    }


    async AnchorLinksValidation() {

        // Step 1: Count footer anchor tags
        const totalcount = await this.UIAnchorElements.count();

        console.log("Total Footer Anchor Links:", totalcount);


        // Step 2: Print all anchor tag texts
        for (let i = 0; i < totalcount; i++) {

            const linkText =
                (await this.UIAnchorElements.nth(i).innerText()).trim();

            const linkHref =
                await this.UIAnchorElements.nth(i).getAttribute("href");

            console.log(
                `Anchor ${i + 1}: ${linkText} | URL: ${linkHref}`
            );

        }


        // Step 3: Verify GitHub link
        const GitHubLink = this.UIAnchorElements.filter({
            hasText: "GitHub"
        });

        await expect(GitHubLink).toHaveCount(1);

        console.log("PASS: GitHub link found.");

    }

}
