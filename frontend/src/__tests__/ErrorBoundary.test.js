import { render, screen } from "@testing-library/react"
import ErrorBoundary from "../components/ErrorBoundary"
import jest from "jest" // Import jest to fix the undeclared variable error

// Suppress console.error for cleaner test output
const originalError = console.error
beforeAll(() => {
  console.error = jest.fn()
})

afterAll(() => {
  console.error = originalError
})

const ThrowError = () => {
  throw new Error("Test error message")
}

describe("ErrorBoundary Component", () => {
  test("renders children when there is no error", () => {
    render(
      <ErrorBoundary>
        <div>Test Child</div>
      </ErrorBoundary>,
    )

    expect(screen.getByText(/Test Child/i)).toBeInTheDocument()
  })

  test("displays error message when error occurs", () => {
    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    )

    expect(screen.getByText(/Something Went Wrong/i)).toBeInTheDocument()
    expect(screen.getByText(/Test error message/i)).toBeInTheDocument()
  })

  test("shows try again button to reset error", () => {
    render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    )

    expect(screen.getByRole("button", { name: /Try Again/i })).toBeInTheDocument()
  })
})
