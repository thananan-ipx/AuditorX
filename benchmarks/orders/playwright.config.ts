import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3198";
export default defineConfig({
  testDir: "./tests",
  timeout: 15000,
  workers: 1,
  retries: 0,
  use: { baseURL },
  webServer: {
    command: "npm run start -- -p 3198",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60000,
  },
});
