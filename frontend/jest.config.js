module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  collectCoverageFrom: ["src/**/*.js", "!src/index.js", "!src/__tests__/**"],
  testMatch: ["<rootDir>/src/**/__tests__/**/*.test.js"],
}
