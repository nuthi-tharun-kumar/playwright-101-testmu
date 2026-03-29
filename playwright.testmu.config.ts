import { defineConfig } from '@playwright/test';

const firstDefined = (...values: Array<string | undefined>) =>
  values.find((value) => Boolean(value));

const username = firstDefined(
  process.env.LT_USERNAME,
  process.env.LAMBDATEST_USERNAME,
  process.env.TESTMU_USERNAME,
);

const accessKey = firstDefined(
  process.env.LT_ACCESS_KEY,
  process.env.LT_ACCESSKEY,
  process.env.LAMBDATEST_ACCESS_KEY,
  process.env.TESTMU_ACCESS_KEY,
);

if (!username || !accessKey) {
  throw new Error(
    [
      'Missing TestMu cloud credentials.',
      'Set one username variable: LT_USERNAME | LAMBDATEST_USERNAME | TESTMU_USERNAME',
      'Set one access key variable: LT_ACCESS_KEY | LT_ACCESSKEY | LAMBDATEST_ACCESS_KEY | TESTMU_ACCESS_KEY',
      'PowerShell example:',
      '$env:LT_USERNAME="your_username"',
      '$env:LT_ACCESS_KEY="your_access_key"',
    ].join('\n'),
  );
}

const buildName =
  process.env.TESTMU_BUILD_NAME ||
  `Playwright101 Build ${new Date().toISOString()}`;

const projectName =
  process.env.TESTMU_PROJECT_NAME || 'playwright101';

const wsEndpoint = (capabilities: Record<string, unknown>) =>
  `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
    JSON.stringify(capabilities)
  )}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  reporter: 'line',

  use: {
    trace: 'on',
    screenshot: 'on',
    // Keep Playwright video off on cloud workers; TestMu capability video is enabled below.
    video: 'off',
  },

  projects: [
    {
      name: 'win10-chromium',
      use: {
        connectOptions: {
          wsEndpoint: wsEndpoint({
            browserName: 'Chrome',
            browserVersion: 'latest',
            'LT:Options': {
              platform: 'Windows 10',
              build: buildName,
              name: 'Windows 10 Chromium Parallel Run',
              project: projectName,
              user: username,
              accessKey: accessKey,

              // ✅ Required capabilities
              network: true,   // 🌐 Network logs
              video: true,     // 🎥 Video recording
              console: true,   // 🖥 Console logs
              visual: true,
            },
          }),
        },
      },
    },
    {
      name: 'macos-catalina-firefox',
      use: {
        connectOptions: {
          wsEndpoint: wsEndpoint({
            browserName: 'pw-firefox',
            browserVersion: 'latest',
            'LT:Options': {
              platform: 'macOS Catalina',
              build: buildName,
              name: 'macOS Catalina Firefox Parallel Run',
              project: projectName,
              user: username,
              accessKey: accessKey,

              // Required capabilities
              network: true,
              video: true,
              console: true,
              visual: true,
            },
          }),
        },
      },
    },
  ],
});