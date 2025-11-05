const express = require("express")
const cors = require("cors")
const bodyParser = require("body-parser")
const db = require("./database/init")
const bugsRouter = require("./routes/bugs")
const { errorHandler, logRequests } = require("./middleware/error")

const app = express()

// Middleware
app.use(logRequests)
app.use(cors())
app.use(bodyParser.json())

// Initialize database
db.initializeDatabase()

// Routes
app.use("/api/bugs", bugsRouter)

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

// Error handling middleware
app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`[Backend] Server running on http://localhost:${PORT}`)
  console.log(`[Debug] To debug, use chrome://inspect in Chrome DevTools`)
})

module.exports = app
