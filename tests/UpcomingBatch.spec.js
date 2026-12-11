
import { test } from '@playwright/test';
import UpcomingBatch from '../Pages/UpcomingBatch';

test('Validate the Upcoming Batch Count and Details', async ({ page }) => {

    const upcomingbatch = new UpcomingBatch(page);

    await upcomingbatch.goto();

    await upcomingbatch.validateupcomingbatch();

});
