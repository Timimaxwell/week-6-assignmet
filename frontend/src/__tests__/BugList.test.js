import { render, screen } from "@testing-library/react"
import BugList from "../components/BugList"
import jest from "jest"

jest.mock("../utils/api", () => ({
  updateBugStatus: jest.fn((id, status) => Promise.resolve({ id, status, title: "Test" })),
  deleteBug: jest.fn(() => Promise.resolve()),
}))

describe("BugList Component", () => {
  const mockBugs = [
    { id: 1, title: "Bug 1", description: "Desc 1", status: "open", priority: "high", created_at: "2024-01-01" },
    { id: 2, title: "Bug 2", description: "Desc 2", status: "in-progress", priority: "low", created_at: "2024-01-02" },
  ]

  const mockHandlers = {
    onBugUpdated: jest.fn(),
    onBugDeleted: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  test("renders bug list with all bugs", () => {
    render(<BugList bugs={mockBugs} loading={false} {...mockHandlers} />)

    expect(screen.getByText("Bug 1")).toBeInTheDocument()
    expect(screen.getByText("Bug 2")).toBeInTheDocument()
  })

  test("displays empty state when no bugs", () => {
    render(<BugList bugs={[]} loading={false} {...mockHandlers} />)

    expect(screen.getByText(/No bugs reported yet/i)).toBeInTheDocument()
  })

  test("shows loading state", () => {
    render(<BugList bugs={[]} loading={true} {...mockHandlers} />)

    expect(screen.getByText(/Loading bugs/i)).toBeInTheDocument()
  })

  test("displays priority and status badges", () => {
    render(<BugList bugs={mockBugs} loading={false} {...mockHandlers} />)

    expect(screen.getByText(/HIGH/)).toBeInTheDocument()
    expect(screen.getByText(/OPEN/)).toBeInTheDocument()
  })
})
