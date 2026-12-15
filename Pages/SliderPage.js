import { expect } from '@playwright/test';

export default class SliderPage {

    constructor(page) {

        this.page = page;

        // First slider handle
        this.slider1 = page.locator('.ui-slider-handle').first();

        // Price range text
        this.priceText = page.locator('#amount');

    }

    async goto() {

        await this.page.goto(
            'https://testautomationpractice.blogspot.com/',
            {
                waitUntil: 'domcontentloaded'
            }
        );

        // Diagnostic information
        console.log(
            'Slider Track Count:',
            await this.page.locator('.ui-slider').count()
        );

        console.log(
            'Slider Handle Count:',
            await this.page.locator('.ui-slider-handle').count()
        );

        // Wait for slider handle
        await expect(this.slider1).toBeVisible({
            timeout: 10000
        });

    }

    async moveFirstSliderTo169() {

        // Verify slider visible
        await expect(this.slider1).toBeVisible();

        // Get slider handle position
        const handleBox = await this.slider1.boundingBox();

        if (!handleBox) {
            throw new Error('Slider handle bounding box not found');
        }

        // Capture initial slider value
        const initialValue =
            await this.slider1.getAttribute('aria-valuenow');

        console.log('Initial Slider Value:', initialValue);

        // Move mouse to slider handle
        const startX =
            handleBox.x + handleBox.width / 2;

        const centerY =
            handleBox.y + handleBox.height / 2;

        await this.page.mouse.move(startX, centerY);

        // Hold slider
        await this.page.mouse.down();

        // Drag slider 100 pixels to the right
        await this.page.mouse.move(
            startX + 100,
            centerY,
            { steps: 10 }
        );

        // Release slider
        await this.page.mouse.up();

        // Capture updated slider value
        const sliderValue =
            await this.priceText.inputValue();

        console.log(
            'Updated Slider Value:',
            sliderValue
        );
    }
}