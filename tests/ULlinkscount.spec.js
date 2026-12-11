
import { test } from "@playwright/test";

import ULlinkscount from "../Pages/ULlinkscount";


test("Validate the ULlinkscounts", async ({ page }) => {

    const links = new ULlinkscount(page);

    await links.goto();

    await links.validatetheullinks();

});
