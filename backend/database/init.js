const sqlite3 = require("sqlite3").verbose()
const path = require("path")

const dbPath = path.join(__dirname, "bugs.db")
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("[DB Error]", err.message)
  } else {
    console.log("[DB] Connected to SQLite database")
  }
})

const initializeDatabase = () => {
  db.serialize(() => {
    db.run(
      `
      CREATE TABLE IF NOT EXISTS bugs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT CHECK(status IN ('open', 'in-progress', 'resolved')) DEFAULT 'open',
        priority TEXT CHECK(priority IN ('low', 'medium', 'high')) DEFAULT 'medium',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `,
      (err) => {
        if (err) {
          console.error("[DB Error] Failed to create bugs table:", err)
        } else {
          console.log("[DB] Bugs table ready")
        }
      },
    )
  })
}

const getAllBugs = () => {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM bugs ORDER BY created_at DESC", (err, rows) => {
      if (err) reject(err)
      else resolve(rows || [])
    })
  })
}

const getBugById = (id) => {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM bugs WHERE id = ?", [id], (err, row) => {
      if (err) reject(err)
      else resolve(row)
    })
  })
}

const createBug = (title, description, priority = "medium") => {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO bugs (title, description, priority) VALUES (?, ?, ?)",
      [title, description, priority],
      function (err) {
        if (err) reject(err)
        else resolve(this.lastID)
      },
    )
  })
}

const updateBugStatus = (id, status) => {
  return new Promise((resolve, reject) => {
    db.run("UPDATE bugs SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?", [status, id], function (err) {
      if (err) reject(err)
      else resolve(this.changes)
    })
  })
}

const deleteBug = (id) => {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM bugs WHERE id = ?", [id], function (err) {
      if (err) reject(err)
      else resolve(this.changes)
    })
  })
}

module.exports = {
  db,
  initializeDatabase,
  getAllBugs,
  getBugById,
  createBug,
  updateBugStatus,
  deleteBug,
}
