
import { expect } from '@playwright/test';

export default class ULLinkPractice {

    constructor(page) {
        this.page = page;

        // Footer navigation list items
        this.coursecontainer = page.locator("footer nav li");

        // GitHub list item
        this.githublink = this.coursecontainer.filter({
            hasText: "GitHub"
        });
    }

    async goto() {
        await this.page.goto("https://elementalselenium.com/", {
            waitUntil: "domcontentloaded"
        });
    }

    async courseullinksvalidation() {

        // Validate total footer navigation links
        await expect(this.coursecontainer).toHaveCount(7);

        const totalcount = await this.coursecontainer.count();

        console.log("Total UL Links Count:", totalcount);

        // Print all footer navigation links
        for (let i = 0; i < totalcount; i++) {

            const linkText = (
                await this.coursecontainer.nth(i).innerText()
            ).trim();

            console.log(`LINK ${i + 1}: ${linkText}`);
        }

        // Validate GitHub link exists
        await expect(this.githublink).toHaveCount(1);

        console.log("PASS: GitHub link found.");
    }

    async newtaburlvalidation() {

        // Locate GitHub anchor
        const githubLink = this.githublink.getByRole("link", {
            name: "GitHub",
            exact: true
        });

        // Get href
        const href = await githubLink.getAttribute("href");

        console.log("GitHub href:", href);

        // Validate URL
        expect(href).toBe(
            "https://github.com/saucelabs/elemental-next"
        );

        console.log("PASS: GitHub href validation completed.");
    }
}
