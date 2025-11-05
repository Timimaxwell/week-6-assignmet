module.exports = {
  testEnvironment: "node",
  coverageDirectory: "coverage",
  collectCoverageFrom: ["utils/**/*.js", "database/**/*.js", "routes/**/*.js", "!**/__tests__/**"],
  testMatch: ["**/__tests__/**/*.test.js"],
}
