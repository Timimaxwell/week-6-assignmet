"use client"

import { useState } from "react"
import api from "../utils/api"

function BugList({ bugs, loading, onBugUpdated, onBugDeleted }) {
  const [updatingId, setUpdatingId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const handleStatusChange = async (bugId, newStatus) => {
    console.log(`[BugList] Updating bug ${bugId} status to ${newStatus}`)
    setUpdatingId(bugId)
    try {
      const updatedBug = await api.updateBugStatus(bugId, newStatus)
      console.log("[BugList] Bug updated:", updatedBug)
      onBugUpdated(updatedBug)
    } catch (err) {
      console.error("[BugList] Error updating bug:", err)
      alert("Failed to update bug status")
    } finally {
      setUpdatingId(null)
    }
  }

  const handleDelete = async (bugId) => {
    if (window.confirm("Are you sure you want to delete this bug?")) {
      console.log(`[BugList] Deleting bug ${bugId}`)
      setDeletingId(bugId)
      try {
        await api.deleteBug(bugId)
        console.log("[BugList] Bug deleted successfully")
        onBugDeleted()
      } catch (err) {
        console.error("[BugList] Error deleting bug:", err)
        alert("Failed to delete bug")
      } finally {
        setDeletingId(null)
      }
    }
  }

  if (loading) {
    return <div className="loading">Loading bugs...</div>
  }

  if (bugs.length === 0) {
    return (
      <div>
        <h2>All Bugs</h2>
        <p style={{ color: "#999", textAlign: "center", padding: "40px 20px" }}>No bugs reported yet. Great job! 🎉</p>
      </div>
    )
  }

  return (
    <div>
      <h2>All Bugs ({bugs.length})</h2>
      <div className="bugs-list">
        {bugs.map((bug) => (
          <div key={bug.id} className="bug-item">
            <div className="bug-title">{bug.title}</div>
            {bug.description && <div className="bug-description">{bug.description}</div>}

            <div className="bug-meta">
              <span className={`bug-priority priority-${bug.priority}`}>{bug.priority.toUpperCase()}</span>
              <span className={`bug-status status-${bug.status}`}>{bug.status.replace("-", " ").toUpperCase()}</span>
              <span style={{ color: "#999" }}>{new Date(bug.created_at).toLocaleDateString()}</span>
            </div>

            <div className="bug-actions">
              <select
                onChange={(e) => handleStatusChange(bug.id, e.target.value)}
                value={bug.status}
                disabled={updatingId === bug.id}
                className="button button-secondary button-small"
                style={{ padding: "6px", cursor: "pointer" }}
              >
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>

              <button
                onClick={() => handleDelete(bug.id)}
                disabled={deletingId === bug.id}
                className="button button-danger button-small"
                style={{ padding: "6px" }}
              >
                {deletingId === bug.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BugList
