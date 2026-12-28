import { defineConfig } from '@playwright/test';

const PORT = 4329;

// Fake values: enough to initialize Firebase, no network access or secret needed
const firebaseConfig = {
  apiKey: 'fake-api-key',
  authDomain: 'demo-quiztown.firebaseapp.com',
  projectId: 'demo-quiztown',
  databaseURL: 'https://demo-quiztown.europe-west1.firebasedatabase.app',
};

export default defineConfig({
  testDir: './e2e',
  testMatch: 'smoke.spec.ts',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    browserName: 'chromium',
  },
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --ignore-lock`,
    url: `http://localhost:${PORT}`,
    env: { PUBLIC_FIREBASE_CONFIG: JSON.stringify(firebaseConfig) },
    timeout: 120_000,
  },
});
