"use client"

import { useState, useEffect } from "react"
import BugForm from "./components/BugForm"
import BugList from "./components/BugList"
import Stats from "./components/Stats"
import ErrorBoundary from "./components/ErrorBoundary"
import api from "./utils/api"

function App() {
  const [bugs, setBugs] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    console.log("[App] Component mounted, fetching bugs")
    fetchBugs()
  }, [])

  const fetchBugs = async () => {
    setLoading(true)
    setError(null)
    console.log("[App] Fetching bugs from API")
    try {
      const data = await api.getBugs()
      console.log("[App] Bugs fetched successfully:", data)
      setBugs(data)
    } catch (err) {
      console.error("[App] Error fetching bugs:", err)
      setError("Failed to fetch bugs. Ensure backend is running on http://localhost:5000")
    } finally {
      setLoading(false)
    }
  }

  const handleBugCreated = async (newBug) => {
    console.log("[App] New bug created:", newBug)
    setSuccess("Bug reported successfully!")
    await fetchBugs()
    setTimeout(() => setSuccess(null), 3000)
  }

  const handleBugUpdated = async (updatedBug) => {
    console.log("[App] Bug updated:", updatedBug)
    setSuccess("Bug status updated!")
    await fetchBugs()
    setTimeout(() => setSuccess(null), 3000)
  }

  const handleBugDeleted = async () => {
    console.log("[App] Bug deleted")
    setSuccess("Bug deleted successfully!")
    await fetchBugs()
    setTimeout(() => setSuccess(null), 3000)
  }

  return (
    <ErrorBoundary>
      <div className="container">
        <div className="header">
          <h1>🐛 Bug Tracker</h1>
          <p>Report, track, and manage bugs with comprehensive testing and debugging</p>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="main-content">
          <div className="card">
            <BugForm onBugCreated={handleBugCreated} />
          </div>

          <div className="card">
            <Stats bugs={bugs} />
          </div>
        </div>

        <div style={{ marginTop: "30px" }}>
          <div className="card">
            <BugList bugs={bugs} loading={loading} onBugUpdated={handleBugUpdated} onBugDeleted={handleBugDeleted} />
          </div>
        </div>
      </div>
    </ErrorBoundary>
  )
}

export default App
