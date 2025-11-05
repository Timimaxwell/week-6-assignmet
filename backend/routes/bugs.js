const express = require("express")
const { validateBug } = require("../utils/validators")
const { getAllBugs, getBugById, createBug, updateBugStatus, deleteBug } = require("../database/init")

const router = express.Router()

// GET all bugs
router.get("/", async (req, res, next) => {
  try {
    console.log("[API] GET /api/bugs called")
    const bugs = await getAllBugs()
    res.json(bugs)
  } catch (error) {
    console.error("[API Error] Failed to fetch bugs:", error)
    next(error)
  }
})

// GET single bug by ID
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params
    console.log(`[API] GET /api/bugs/${id} called`)
    const bug = await getBugById(id)
    if (!bug) {
      return res.status(404).json({ error: "Bug not found" })
    }
    res.json(bug)
  } catch (error) {
    console.error("[API Error] Failed to fetch bug:", error)
    next(error)
  }
})

// POST create new bug
router.post("/", async (req, res, next) => {
  try {
    const { title, description, priority } = req.body
    console.log("[API] POST /api/bugs called with:", { title, priority })

    const validation = validateBug(title, description, priority)
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error })
    }

    const bugId = await createBug(title, description, priority)
    const newBug = await getBugById(bugId)
    res.status(201).json(newBug)
  } catch (error) {
    console.error("[API Error] Failed to create bug:", error)
    next(error)
  }
})

// PUT update bug status
router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params
    const { status } = req.body
    console.log(`[API] PUT /api/bugs/${id} called with status: ${status}`)

    if (!["open", "in-progress", "resolved"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" })
    }

    const changes = await updateBugStatus(id, status)
    if (changes === 0) {
      return res.status(404).json({ error: "Bug not found" })
    }

    const updatedBug = await getBugById(id)
    res.json(updatedBug)
  } catch (error) {
    console.error("[API Error] Failed to update bug:", error)
    next(error)
  }
})

// DELETE bug
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params
    console.log(`[API] DELETE /api/bugs/${id} called`)

    const changes = await deleteBug(id)
    if (changes === 0) {
      return res.status(404).json({ error: "Bug not found" })
    }

    res.json({ message: "Bug deleted successfully" })
  } catch (error) {
    console.error("[API Error] Failed to delete bug:", error)
    next(error)
  }
})

module.exports = router
