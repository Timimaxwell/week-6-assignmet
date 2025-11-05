const { validateBug } = require("../utils/validators")

describe("Validators - validateBug", () => {
  test("should validate correct bug data", () => {
    const result = validateBug("Test Bug", "Description", "high")
    expect(result.valid).toBe(true)
  })

  test("should reject empty title", () => {
    const result = validateBug("", "Description", "medium")
    expect(result.valid).toBe(false)
    expect(result.error).toContain("Title is required")
  })

  test("should reject title over 200 characters", () => {
    const longTitle = "a".repeat(201)
    const result = validateBug(longTitle, "Description", "low")
    expect(result.valid).toBe(false)
    expect(result.error).toContain("must not exceed 200 characters")
  })

  test("should reject invalid priority", () => {
    const result = validateBug("Test Bug", "Description", "critical")
    expect(result.valid).toBe(false)
    expect(result.error).toContain("Priority must be")
  })

  test("should accept missing description", () => {
    const result = validateBug("Test Bug", undefined, "medium")
    expect(result.valid).toBe(true)
  })
})
