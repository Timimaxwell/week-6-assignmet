"use client"

import React from "react"

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    console.error("[ErrorBoundary] Error caught by boundary:", error)
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error("[ErrorBoundary] Component stack:", errorInfo.componentStack)
  }

  resetError = () => {
    console.log("[ErrorBoundary] Resetting error state")
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container" style={{ marginTop: "20px" }}>
          <div className="error-boundary">
            <h3>⚠️ Something Went Wrong</h3>
            <p>{this.state.error?.message}</p>
            <details style={{ marginTop: "10px", color: "#721c24", fontSize: "0.9em" }}>
              <summary>Stack Trace</summary>
              <pre>{this.state.error?.stack}</pre>
            </details>
            <button
              onClick={this.resetError}
              className="button"
              style={{ marginTop: "15px", background: "#721c24" }}
            >
              Try Again
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
