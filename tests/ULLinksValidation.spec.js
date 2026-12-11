
import { test } from "@playwright/test";

import ULLinksValidation from "../Pages/ULLinksValidation";

test("Validation of Anchor Tag Count and Print Texts", async ({ page }) => {

    const links = new ULLinksValidation(page);

    await links.goto();

    await links.AnchorLinksValidation();

});
