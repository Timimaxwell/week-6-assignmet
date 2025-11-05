"use client"

import { useState } from "react"
import api from "../utils/api"

function BugForm({ onBugCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    console.log(`[BugForm] Field ${name} changed to:`, value)
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log("[BugForm] Form submitted with data:", formData)

    if (!formData.title.trim()) {
      setError("Title is required")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const newBug = await api.createBug(formData)
      console.log("[BugForm] Bug created successfully:", newBug)

      setFormData({ title: "", description: "", priority: "medium" })
      onBugCreated(newBug)
    } catch (err) {
      console.error("[BugForm] Error creating bug:", err)
      setError(err.message || "Failed to create bug")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Report a Bug</h2>

      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label htmlFor="title">Bug Title *</label>
        <input
          id="title"
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Login button not working on mobile"
          maxLength="200"
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Provide detailed information about the bug..."
          maxLength="1000"
        />
      </div>

      <div className="form-group">
        <label htmlFor="priority">Priority</label>
        <select id="priority" name="priority" value={formData.priority} onChange={handleChange}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <button type="submit" className="button" disabled={loading}>
        {loading ? "Creating..." : "Report Bug"}
      </button>
    </form>
  )
}

export default BugForm
