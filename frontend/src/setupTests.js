import "@testing-library/jest-dom"
import jest from "jest"

global.console.log = jest.fn((...args) => {
  if (args[0]?.includes?.("[") || args[0]?.startsWith?.("[")) {
    // Allow debug logs through
    process.stderr.write(args.join(" ") + "\n")
  }
})
