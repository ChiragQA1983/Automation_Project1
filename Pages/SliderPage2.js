
import { expect } from '@playwright/test';

export default class SliderPage2 {

    constructor(page) {

        this.page = page;

        // Slider Handles
        this.sliderHandles = page.locator('.ui-slider-handle');

        // First Slider
        this.firstSlider = this.sliderHandles.nth(0);

        // Second Slider
        this.secondSlider = this.sliderHandles.nth(1);

        // Price Textbox
        this.priceText = page.locator('#amount');

    }

    async goto() {

        await this.page.goto(
            'https://testautomationpractice.blogspot.com/',
            {
                waitUntil: 'domcontentloaded'
            }
        );

        // Wait until both slider handles are initialized
        await expect(this.sliderHandles).toHaveCount(2, {
            timeout: 10000
        });

        await expect(this.firstSlider).toBeVisible();

        await expect(this.secondSlider).toBeVisible();

        console.log('PASS: Both Slider Handles Found');

    }


    // Move First Slider
    async moveFirstSliderTo169() {

        await expect(this.firstSlider).toBeVisible();

        // Increase slider value
        for(let i = 1; i <= 38; i++) {

            await this.firstSlider.press('ArrowRight');

        }

        const value = await this.priceText.inputValue();

        console.log('First Slider Updated Value:', value);

    }


    // Move Second Slider
    async moveSecondSliderTo419() {

        await expect(this.secondSlider).toBeVisible();

        // Decrease slider value
        for(let i = 1; i <= 16; i++) {

            await this.secondSlider.press('ArrowLeft');

        }

        const value = await this.priceText.inputValue();

        console.log('Second Slider Updated Value:', value);

    }

}
