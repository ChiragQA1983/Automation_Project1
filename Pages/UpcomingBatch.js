
import { expect } from '@playwright/test';

export default class UpcomingBatch {

    constructor(page) {
        this.page = page;

        this.onlinetrainings = page.getByRole("link", {
            name: "Online Trainings"
        });

        this.UpcomingBatchlink = page.getByRole("link", {
            name: "Upcoming Batches"
        }).first();

        // Upcoming Batches section
        this.batchSection = page.locator("#batches");

        // Section heading
        this.batchHeading = this.batchSection.getByRole("heading", {
            name: "Join Our Next Batch"
        });

        // Actual data rows, excluding the table header
        this.batchRows = this.batchSection.locator("table tbody tr");

        // Locate the specific batch row
        this.playwrightBatch = this.batchRows.filter({
            hasText: "AI Powered Playwright with JS/TS"
        });
    }

    async goto() {
        await this.page.goto(
            "https://testautomationpractice.blogspot.com/"
        );
    }

    async validateupcomingbatch() {

        // Step 1: Navigate to Pavan Online Trainings
        await Promise.all([
            this.page.waitForURL(
                /pavanonlinetrainings\.com/,
                { waitUntil: "domcontentloaded" }
            ),
            this.onlinetrainings.click()
        ]);

        // Step 2: Click Upcoming Batches
        await expect(this.UpcomingBatchlink).toBeVisible();
        await this.UpcomingBatchlink.click();

        // Step 3: Validate section heading
        await expect(this.batchHeading).toBeVisible();

        // Step 4: Validate total batch count
        await expect(this.batchRows).toHaveCount(1);

        const totalBatches = await this.batchRows.count();

        console.log("Total Upcoming Batches:", totalBatches);

        // Step 5: Validate the specific course row
        await expect(this.playwrightBatch).toHaveCount(1);

        await expect(this.playwrightBatch).toContainText(
            "AI Powered Playwright with JS/TS"
        );

        // Step 6: Validate batch details within the same row
        await expect(this.playwrightBatch).toContainText("TBA");
        await expect(this.playwrightBatch).toContainText("3 Months");
        await expect(this.playwrightBatch).toContainText("Pavan");

        // Step 7: Validate Enroll Now link
        const enrollButton = this.playwrightBatch.getByRole("link", {
            name: "Enroll Now"
        });

        await expect(enrollButton).toBeVisible();

        console.log("PASS: Upcoming Batches section is visible.");
        console.log("PASS: Total batch count validated.");
        console.log("PASS: Course details validated.");
        console.log("PASS: Enroll Now link is visible.");
    }
}
