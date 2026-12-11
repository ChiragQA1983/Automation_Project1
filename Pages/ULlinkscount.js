
import { expect } from "@playwright/test";

export default class ULlinkscount {

    constructor(page) {

        this.page = page;

        // Locator for all links inside the homepage list
        this.ULLinkContainer = page.locator(
            "#content ul li a"
        );

    }


    // Navigate to website
    async goto() {

        await this.page.goto(
            "https://the-internet.herokuapp.com/",
            {
                waitUntil: "domcontentloaded",
                timeout: 60000
            }
        );

        console.log("Website navigation completed.");

    }


    // Validate UL links
    async validatetheullinks() {

        // Step 1: Verify total links count
        await expect(this.ULLinkContainer).toHaveCount(76)

        const total = await this.ULLinkContainer.count();

        console.log("Total Links Count Is:", total);


        // Step 2: Print all link texts
        let found = false;

        for (let i = 0; i < total; i++) {

            const totallinks =
                (await this.ULLinkContainer.nth(i).textContent())?.trim();

            console.log(
                `Link Text ${i + 1}: ${totallinks}`
            );


            // Step 3: Find Checkboxes link
            if (totallinks === "Checkboxes") {

                found = true;

                console.log("PASS: Checkbox Link is Found");

                break;

            }

        }


        // Step 4: Validate Checkboxes link
        expect(found).toBeTruthy();

        console.log("PASS: UL Links Validation Completed.");

    }

}
