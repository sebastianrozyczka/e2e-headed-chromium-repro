import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('the first user enters fullscreen while a second user is open', async ({ app, screen, launch }) => {
  await app.open();
  const second = await launch({ name: 'second' });
  await second.app.open();

  await screen.getByRole('button', 'go fullscreen').click();
  // Headed: observed text "rejected: not granted"
  await expect(screen.getByRole('status')).toHaveText('fullscreen');
});

// httpforever.com serves plain HTTP on port 80 and has no HTTPS.
test('a plain http:// site stays on http://', async ({ screen }) => {
  // Headed: ENGINE_FAILURE: navigation failed: net::ERR_BLOCKED_BY_CLIENT
  await screen.navigate('http://httpforever.com/');
  await expect(screen).toHaveURL('http://httpforever.com/');
});
