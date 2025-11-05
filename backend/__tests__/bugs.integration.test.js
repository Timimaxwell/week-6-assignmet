const request = require("supertest")
const app = require("../index")

describe("Bug Tracker API Integration Tests", () => {
  let bugId

  describe("POST /api/bugs", () => {
    test("should create a new bug", async () => {
      const response = await request(app).post("/api/bugs").send({
        title: "Login button not working",
        description: "Users cannot click the login button on mobile",
        priority: "high",
      })

      expect(response.status).toBe(201)
      expect(response.body).toHaveProperty("id")
      expect(response.body.title).toBe("Login button not working")
      expect(response.body.status).toBe("open")
      bugId = response.body.id
    })

    test("should reject invalid bug data", async () => {
      const response = await request(app).post("/api/bugs").send({ title: "", priority: "invalid" })

      expect(response.status).toBe(400)
      expect(response.body).toHaveProperty("error")
    })
  })

  describe("GET /api/bugs", () => {
    test("should retrieve all bugs", async () => {
      const response = await request(app).get("/api/bugs")

      expect(response.status).toBe(200)
      expect(Array.isArray(response.body)).toBe(true)
      expect(response.body.length).toBeGreaterThan(0)
    })
  })

  describe("GET /api/bugs/:id", () => {
    test("should retrieve a specific bug", async () => {
      const response = await request(app).get(`/api/bugs/${bugId}`)

      expect(response.status).toBe(200)
      expect(response.body.id).toBe(bugId)
    })

    test("should return 404 for non-existent bug", async () => {
      const response = await request(app).get("/api/bugs/99999")

      expect(response.status).toBe(404)
    })
  })

  describe("PUT /api/bugs/:id", () => {
    test("should update bug status", async () => {
      const response = await request(app).put(`/api/bugs/${bugId}`).send({ status: "in-progress" })

      expect(response.status).toBe(200)
      expect(response.body.status).toBe("in-progress")
    })

    test("should reject invalid status", async () => {
      const response = await request(app).put(`/api/bugs/${bugId}`).send({ status: "invalid-status" })

      expect(response.status).toBe(400)
    })
  })

  describe("DELETE /api/bugs/:id", () => {
    test("should delete a bug", async () => {
      const deleteResponse = await request(app).delete(`/api/bugs/${bugId}`)

      expect(deleteResponse.status).toBe(200)

      const getResponse = await request(app).get(`/api/bugs/${bugId}`)
      expect(getResponse.status).toBe(404)
    })
  })
})
