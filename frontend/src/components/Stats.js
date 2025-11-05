function Stats({ bugs }) {
  const stats = {
    total: bugs.length,
    open: bugs.filter((b) => b.status === "open").length,
    inProgress: bugs.filter((b) => b.status === "in-progress").length,
    resolved: bugs.filter((b) => b.status === "resolved").length,
    highPriority: bugs.filter((b) => b.priority === "high").length,
  }

  console.log("[Stats] Calculated stats:", stats)

  return (
    <div>
      <h2>Dashboard Stats</h2>
      <div className="stats">
        <div className="stat-box">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total Bugs</div>
        </div>
        <div className="stat-box">
          <div className="stat-number">{stats.open}</div>
          <div className="stat-label">Open</div>
        </div>
        <div className="stat-box">
          <div className="stat-number">{stats.highPriority}</div>
          <div className="stat-label">High Priority</div>
        </div>
      </div>
    </div>
  )
}

export default Stats
