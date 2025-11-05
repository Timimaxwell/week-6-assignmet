const logRequests = (req, res, next) => {
  const start = Date.now()
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)

  res.on("finish", () => {
    const duration = Date.now() - start
    console.log(`[Response] ${res.statusCode} - ${duration}ms`)
  })

  next()
}

const errorHandler = (err, req, res, next) => {
  console.error("[Error Handler] Exception caught:", {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
  })

  const statusCode = err.statusCode || 500
  res.status(statusCode).json({
    error: err.message || "Internal server error",
    timestamp: new Date().toISOString(),
  })
}

module.exports = { logRequests, errorHandler }
