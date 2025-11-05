import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import BugForm from "../components/BugForm"
import jest from "jest"

jest.mock("../utils/api", () => ({
  createBug: jest.fn((data) => Promise.resolve({ id: 1, ...data, status: "open", created_at: new Date() })),
}))

describe("BugForm Component", () => {
  const mockOnBugCreated = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test("renders form with all fields", () => {
    render(<BugForm onBugCreated={mockOnBugCreated} />)

    expect(screen.getByLabelText(/Bug Title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Description/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/Priority/i)).toBeInTheDocument()
    expect(screen.getByRole("button", { name: /Report Bug/i })).toBeInTheDocument()
  })

  test("updates form fields on input change", () => {
    render(<BugForm onBugCreated={mockOnBugCreated} />)

    const titleInput = screen.getByLabelText(/Bug Title/i)
    fireEvent.change(titleInput, { target: { value: "Test Bug" } })

    expect(titleInput.value).toBe("Test Bug")
  })

  test("shows error when title is empty", () => {
    render(<BugForm onBugCreated={mockOnBugCreated} />)

    const submitButton = screen.getByRole("button", { name: /Report Bug/i })
    fireEvent.click(submitButton)

    expect(screen.getByText(/Title is required/i)).toBeInTheDocument()
  })

  test("submits form with valid data", async () => {
    const api = require("../utils/api").default
    render(<BugForm onBugCreated={mockOnBugCreated} />)

    fireEvent.change(screen.getByLabelText(/Bug Title/i), { target: { value: "Login Bug" } })
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Cannot login" } })
    fireEvent.change(screen.getByLabelText(/Priority/i), { target: { value: "high" } })

    const submitButton = screen.getByRole("button", { name: /Report Bug/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(api.createBug).toHaveBeenCalledWith({
        title: "Login Bug",
        description: "Cannot login",
        priority: "high",
      })
    })
  })

  test("clears form after successful submission", async () => {
    render(<BugForm onBugCreated={mockOnBugCreated} />)

    const titleInput = screen.getByLabelText(/Bug Title/i)
    fireEvent.change(titleInput, { target: { value: "Test Bug" } })
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "Test" } })

    const submitButton = screen.getByRole("button", { name: /Report Bug/i })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(titleInput.value).toBe("")
    })
  })
})
