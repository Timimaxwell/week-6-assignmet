const validateBug = (title, description, priority) => {
  console.log("[Validator] Validating bug:", { title, priority })

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    return { valid: false, error: "Title is required and must be a non-empty string" }
  }

  if (title.length > 200) {
    return { valid: false, error: "Title must not exceed 200 characters" }
  }

  if (description && typeof description !== "string") {
    return { valid: false, error: "Description must be a string" }
  }

  if (description && description.length > 1000) {
    return { valid: false, error: "Description must not exceed 1000 characters" }
  }

  if (!["low", "medium", "high"].includes(priority)) {
    return { valid: false, error: "Priority must be low, medium, or high" }
  }

  console.log("[Validator] Validation passed")
  return { valid: true }
}

module.exports = { validateBug }
