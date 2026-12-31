import { PlaywrightTestConfig } from '@playwright/test'

const config: PlaywrightTestConfig = {
  reporter: [['html', { open: 'always' }]],
  testMatch: ["e2e/**/*.spec.ts"],
  timeout: 90000,
  snapshotPathTemplate: '{testDir}/{testFilePath}-snapshots/{arg}{ext}',
  use: {
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'on-first-retry',
    screenshot: 'only-on-failure',
    deviceScaleFactor: 1,
    launchOptions: {
      slowMo: 1000,
      args: [
        '--use-fake-ui-for-media-stream',
        '--use-fake-video-for-tests',
      ]
    }
  },
  projects: [
    {
      name: 'docker',
      use: { headless: true }
    },
    {
      name: 'local',
      workers: 1,
      use: { headless: false }
    }
  ]
};

export default config;
