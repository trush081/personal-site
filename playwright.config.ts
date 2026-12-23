import { defineConfig, devices } from '@playwright/test';

// Two projects, each against its own production build (see .github/workflows/node.js.yml):
// - signed-out: `npm run build` first, with Supabase pointed at a closed local port, so the
//   site exercises its fallback content and treats everyone as signed out.
// - signed-in: started by e2e/signed-in.sh, which runs a local Supabase and builds against it.
const PORT = 3100;

const chromium = {
  ...devices['Desktop Chrome'],
  // Cloud sessions ship a Chromium that may not match this Playwright version.
  launchOptions: process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
};

export default defineConfig({
  testDir: 'e2e',
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'off',
  },
  projects: [
    { name: 'signed-out', testMatch: 'smoke.spec.ts', use: chromium },
    { name: 'signed-in', testMatch: 'signed-in.spec.ts', use: chromium },
  ],
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
