import { test, expect } from "@playwright/test";

test("Validate mandatory fields using for...of loop", async ({ page }) =>
{
    // =====================================
    // Step 1: Capture browser errors
    // =====================================

    page.on('pageerror', error =>
    {
        console.log("JAVASCRIPT ERROR:", error.message);
    });

    page.on('console', message =>
    {
        if(message.type() === 'error')
        {
            console.log("BROWSER CONSOLE ERROR:", message.text());
        }
    });

    page.on('requestfailed', request =>
    {
        console.log("FAILED REQUEST:", request.url());
        console.log("REASON:", request.failure()?.errorText);
    });

    page.on('framenavigated', frame =>
    {
        if(frame === page.mainFrame())
        {
            console.log("MAIN FRAME NAVIGATED:", frame.url());
        }
    });

    // =====================================
    // Step 2: Open application
    // =====================================

    await page.goto(
        "https://demoqa.com/automation-practice-form",
        {
            waitUntil: "domcontentloaded",
            timeout: 30000
        }
    );

    console.log("PASS: Application opened");

    // =====================================
    // Step 3: Locate Submit button
    // =====================================

    const submitButton = page.locator("#submit");

    // Explicitly wait for visibility
    await expect(submitButton).toBeVisible({
        timeout: 10000
    });

    // Explicitly wait for enabled state
    await expect(submitButton).toBeEnabled({
        timeout: 10000
    });

    console.log("PASS: Submit button is ready");

    // =====================================
    // Step 4: Click Submit
    // =====================================

    await submitButton.click({
        timeout: 10000,

        // Diagnostic: do not wait for navigation
        // initiated by this click.
        noWaitAfter: true
    });

    console.log("PASS: Submit button clicked");

    // =====================================
    // Step 5: Store mandatory field details
    // =====================================

    const mandatoryFields =
    [
        {
            name: "First Name",
            locator: "#firstName"
        },
        {
            name: "Last Name",
            locator: "#lastName"
        },
        {
            name: "Male Radio Button",
            locator: "#gender-radio-1"
        },
        {
            name: "Female Radio Button",
            locator: "#gender-radio-2"
        },
        {
            name: "Other Radio Button",
            locator: "#gender-radio-3"
        }
    ];

    // =====================================
    // Step 6: Validate using for...of loop
    // =====================================

    for(const field of mandatoryFields)
    {
        const textbox = page.locator(field.locator);

        const validationResult = await textbox.evaluate(element =>
        {
            return {
                isInvalid: !element.checkValidity(),
                validationMessage: element.validationMessage
            };
        });

        console.log(
            `${field.name} Invalid: ${validationResult.isInvalid}`
        );

        console.log(
            `Validation Message: ${validationResult.validationMessage}`
        );

        expect(validationResult.isInvalid).toBeTruthy();
    }

    console.log(
        "PASS: All Mandatory Fields Validation Passed"
    );
});