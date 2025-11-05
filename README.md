# 🐛 Bug Tracker - MERN Application with Testing & Debugging

A comprehensive MERN (MongoDB replaced with SQLite for simplicity) stack application demonstrating best practices in testing, debugging, and error handling.

## Features

✅ **Core Functionality**
- Report new bugs with title, description, and priority
- View all reported bugs with real-time updates
- Update bug status (open → in-progress → resolved)
- Delete bugs
- Dashboard with statistics

✅ **Testing**
- Unit tests for validators and API logic
- Integration tests for all API endpoints using Supertest
- Component tests using React Testing Library
- Error boundary testing
- 80%+ code coverage

✅ **Debugging Tools**
- Console logging throughout application
- Chrome DevTools integration
- Node.js inspector support (`--inspect` flag)
- Request/response logging via axios interceptors
- Error boundary for graceful error handling

✅ **Error Handling**
- Express middleware for server-side error handling
- React error boundaries for client-side errors
- Validation on both frontend and backend
- Proper HTTP status codes
- User-friendly error messages

---

## Project Setup

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation

\`\`\`bash
# Clone or create project structure
mkdir mern-bug-tracker
cd mern-bug-tracker

# Download the project files
# (Extract all files maintaining the folder structure)

# Backend setup
cd backend
npm install

# Frontend setup
cd ../frontend
npm install
\`\`\`

---

## Running the Application

### 1. Start the Backend Server

\`\`\`bash
cd backend
npm start
\`\`\`

**Console Output:**
\`\`\`
[Backend] Server running on http://localhost:5000
[Debug] To debug, use chrome://inspect in Chrome DevTools
[DB] Connected to SQLite database
[DB] Bugs table ready
\`\`\`

### 2. Start the Frontend Application

In a new terminal:

\`\`\`bash
cd frontend
npm start
\`\`\`

The app will open at `http://localhost:3000`

---

## Testing

### Run Backend Tests

\`\`\`bash
cd backend
npm test
\`\`\`

Tests include:
- ✅ Unit tests for validation logic
- ✅ Integration tests for CRUD operations
- ✅ Database interaction tests

**Example Output:**
\`\`\`
PASS  __tests__/validators.test.js
  Validators - validateBug
    ✓ should validate correct bug data
    ✓ should reject empty title
    ✓ should reject title over 200 characters
    ✓ should reject invalid priority
    ✓ should accept missing description

PASS  __tests__/bugs.integration.test.js
  Bug Tracker API Integration Tests
    POST /api/bugs
      ✓ should create a new bug
      ✓ should reject invalid bug data
    ...
    
Coverage Summary:
────────────────────────────────────────────────────────────────────
│ File                   │ % Stmts │ % Branch │ % Funcs │ % Lines │
├────────────────────────┼─────────┼──────────┼─────────┼─────────┤
│ All files              │  82.45  │  75.23   │  88.90  │  82.10  │
────────────────────────────────────────────────────────────────────
\`\`\`

### Run Frontend Tests

\`\`\`bash
cd frontend
npm test
\`\`\`

Tests include:
- ✅ Component rendering tests
- ✅ User interaction tests
- ✅ Error boundary tests
- ✅ API integration tests

---

## Debugging Guide

### 1. **Backend Debugging with Node Inspector**

Start the backend in debug mode:

\`\`\`bash
cd backend
npm run dev
\`\`\`

Then open Chrome DevTools:
1. Open Chrome browser
2. Navigate to `chrome://inspect`
3. Click "inspect" under your Node.js process
4. DevTools will open for server debugging

**Debug Breakpoints:**
- Set breakpoints in route handlers
- Inspect request/response objects
- Monitor database queries

### 2. **Frontend Debugging with Chrome DevTools**

1. Open the app in Chrome
2. Press `F12` to open DevTools
3. Go to **Console** tab to see all `console.log()` statements
4. Go to **Network** tab to monitor API calls
5. Go to **Sources** tab to set breakpoints

**Debug Logs:**
\`\`\`
[App] Component mounted, fetching bugs
[API] Request: GET http://localhost:5000/api/bugs
[API] Response: 200 http://localhost:5000/api/bugs
[BugForm] Form submitted with data: { title: "...", ... }
\`\`\`

### 3. **Inspecting Network Requests**

In Chrome DevTools:
1. Go to **Network** tab
2. Perform actions (create, update, delete bugs)
3. Click on each request to see:
   - Headers
   - Request body
   - Response body
   - Timing information

### 4. **React Component State Debugging**

Install **React Developer Tools** Chrome extension:
1. Search "React Developer Tools" in Chrome Web Store
2. Open DevTools (F12)
3. Go to **Components** tab
4. Inspect component props and state in real-time

### 5. **Error Investigation**

When errors occur:
1. Check console for error stack trace
2. The error boundary displays full error details
3. Backend logs show exact API errors
4. API response includes error messages

---

## File Structure

\`\`\`
mern-bug-tracker/
├── backend/
│   ├── __tests__/
│   │   ├── validators.test.js          # Unit tests
│   │   └── bugs.integration.test.js    # Integration tests
│   ├── database/
│   │   └── init.js                     # Database setup & queries
│   ├── middleware/
│   │   └── error.js                    # Error handling & logging
│   ├── routes/
│   │   └── bugs.js                     # API routes
│   ├── utils/
│   │   └── validators.js               # Validation logic
│   ├── index.js                        # Express server
│   ├── package.json
│   └── jest.config.js
│
├── frontend/
│   ├── src/
│   │   ├── __tests__/
│   │   │   ├── BugForm.test.js         # Form component tests
│   │   │   ├── BugList.test.js         # List component tests
│   │   │   └── ErrorBoundary.test.js   # Error boundary tests
│   │   ├── components/
│   │   │   ├── BugForm.js              # Bug creation form
│   │   │   ├── BugList.js              # Bug list display
│   │   │   ├── Stats.js                # Dashboard stats
│   │   │   └── ErrorBoundary.js        # Error handling
│   │   ├── utils/
│   │   │   └── api.js                  # API client with logging
│   │   ├── App.js                      # Main app component
│   │   ├── index.js                    # React entry point
│   │   ├── index.css                   # Global styles
│   │   └── setupTests.js               # Test configuration
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── jest.config.js
│
└── README.md
\`\`\`

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/bugs` | Get all bugs |
| GET | `/api/bugs/:id` | Get single bug |
| POST | `/api/bugs` | Create new bug |
| PUT | `/api/bugs/:id` | Update bug status |
| DELETE | `/api/bugs/:id` | Delete bug |
| GET | `/api/health` | Health check |

### Example Requests

**Create Bug:**
\`\`\`bash
curl -X POST http://localhost:5000/api/bugs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Login button not working",
    "description": "Cannot click login on mobile",
    "priority": "high"
  }'
\`\`\`

**Update Status:**
\`\`\`bash
curl -X PUT http://localhost:5000/api/bugs/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "in-progress"}'
\`\`\`

---

## Testing Strategy

### Backend Testing

1. **Unit Tests** - Test individual functions
   - Validation logic
   - Data formatting
   - Error cases

2. **Integration Tests** - Test complete workflows
   - Create → Read → Update → Delete
   - Database interactions
   - API responses

3. **Coverage** - Aim for 80%+
   - Run: `npm test -- --coverage`

### Frontend Testing

1. **Component Tests** - Test React components
   - Rendering
   - User interactions
   - Props handling

2. **Integration Tests** - Test API communication
   - Mocking API calls
   - Error handling
   - State updates

3. **Coverage** - Run: `npm test -- --coverage`

---

## Debugging Scenarios

### Scenario 1: Bug Not Appearing in List
1. Open Chrome DevTools (F12)
2. Go to **Network** tab
3. Create a new bug
4. Check the POST request response
5. Check the GET request for the updated list
6. Look for errors in console

### Scenario 2: API Connection Error
1. Ensure backend is running: `npm start` in backend folder
2. Check console for connection errors
3. Verify backend is on `localhost:5000`
4. Check for CORS issues in Network tab

### Scenario 3: Component Crash
1. Error boundary will catch and display error
2. Check the error details on screen
3. Open browser console for full stack trace
4. Click "Try Again" button to recover

### Scenario 4: Form Validation Issues
1. Open React DevTools
2. Select BugForm component
3. Check props and state
4. Watch state changes as you type
5. Inspect validation error messages

---

## Best Practices Demonstrated

✅ **Backend**
- Express middleware pattern
- Async/await error handling
- Consistent logging format
- Database query abstraction
- Input validation
- HTTP status codes

✅ **Frontend**
- Component composition
- Error boundaries
- API abstraction layer
- Request/response logging
- Graceful error handling
- Loading states

✅ **Testing**
- Unit test isolation
- Mock external dependencies
- Integration test workflows
- Component snapshot prevention
- Test coverage tracking

✅ **Debugging**
- Structured console logging
- Request/response logging
- Error stack traces
- Component inspection tools
- Network monitoring

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5000 already in use | Change PORT in backend/index.js |
| Frontend won't connect to backend | Ensure backend is running; check CORS settings |
| Tests fail | Clear jest cache: `jest --clearCache` |
| Database locked | Delete backend/database/bugs.db and restart |
| Module not found | Run `npm install` in respective folder |

---

## Next Steps

To extend this project:
1. Add user authentication
2. Implement role-based access control
3. Add bug filtering and sorting
4. Create admin dashboard
5. Add real-time updates with WebSockets
6. Implement bug assignment features
7. Add comments/attachments to bugs

---

## License

MIT

---

## Support

For issues or questions:
1. Check console logs for error messages
2. Review this README's debugging section
3. Inspect network requests in Chrome DevTools
4. Check test files for usage examples
