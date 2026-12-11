
import { expect } from '@playwright/test';

export default class YoutubePage {

    constructor(page) {
        this.page = page;

        this.youtubelink = page.getByRole("link", {
            name: "Youtube"
        });
    }

    async goto() {
        await this.page.goto(
            "https://testautomationpractice.blogspot.com/",
            { waitUntil: "domcontentloaded" }
        );
    }

    async YoutubelinkNavigationcheck() {

        // Verify the YouTube link
        await expect(this.youtubelink).toBeVisible();

        const target = await this.youtubelink.getAttribute("target");

        console.log("YouTube link target:", target);

        let youtubePage;

        if (target === "_blank") {

            // Handle new browser tab
            [youtubePage] = await Promise.all([
                this.page.waitForEvent("popup"),
                this.youtubelink.click()
            ]);

        } else {

            // Handle same-tab navigation
            await Promise.all([
                this.page.waitForURL(
                    /youtube\.com\/@sdetpavan\/videos/,
                    { waitUntil: "domcontentloaded" }
                ),
                this.youtubelink.click()
            ]);

            youtubePage = this.page;
        }

        // Wait for YouTube document to load
        await youtubePage.waitForLoadState("domcontentloaded");

        // Validate URL
        await expect(youtubePage).toHaveURL(
            /youtube\.com\/@sdetpavan\/videos/
        );

        console.log("PASS: YouTube URL navigation verified.");

        // Validate page title
        await expect(youtubePage).toHaveTitle(/SDET.*YouTube/i);

        console.log("PASS: YouTube page title verified.");
    }
}
