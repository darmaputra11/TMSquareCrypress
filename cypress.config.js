/**
 * Created by Darma Putra
 * TMSquare Test Automation Project
 */

const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      const envName = config.env.ENV || "dev";
      const envFile = path.resolve(
        __dirname,
        `cypress/env/${envName}.env.json`
      );

      if (!fs.existsSync(envFile)) {
        throw new Error(`❌ Env file not found: ${envFile}`);
      }

      const envConfig = JSON.parse(fs.readFileSync(envFile, "utf-8"));

      // set baseUrl from env file
      config.baseUrl = envConfig.baseUrl;

      // merge env
      config.env = {
        ...config.env,
        ...envConfig
      };

      return config;
    }
  }
});
