import { defineConfig, devices } from '@playwright/test';
import { readBuiltSite } from './tests/built-site';

/**
 * Layout checks on the built site, served as GitHub Pages serves it on its own port. Each
 * viewport is a project: a failure names the width it happened at.
 */
const PORT = 4326;
const { base } = readBuiltSite();

const VIEWPORTS = [
  { name: 'phone-320', width: 320, height: 640, mobile: true },
  { name: 'phone-390', width: 390, height: 844, mobile: true },
  { name: 'tablet-768', width: 768, height: 1024, mobile: false },
  { name: 'laptop-1024', width: 1024, height: 768, mobile: false },
  { name: 'laptop-1280', width: 1280, height: 800, mobile: false },
  { name: 'desktop-1440', width: 1440, height: 900, mobile: false },
] as const;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    reducedMotion: 'reduce',
    // In the CI artifact: what the page looked like when a check failed.
    screenshot: 'only-on-failure',
  },
  projects: VIEWPORTS.map(({ name, width, height, mobile }) => ({
    name,
    use: {
      ...devices['Desktop Chrome'],
      viewport: { width, height },
      isMobile: mobile,
      hasTouch: mobile,
    },
  })),
  webServer: {
    command: `node tests/serve-dist.mjs ${PORT} ${base}`,
    url: `http://127.0.0.1:${PORT}${base}`,
    reuseExistingServer: !process.env.CI,
  },
});
