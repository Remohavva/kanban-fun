# Design Document

## Overview

Kanban Lite is a full-stack MERN application with a clear separation between a RESTful Express backend and a React frontend. The backend handles authentication via JWT, manages MongoDB data models for users, boards, and tasks, and provides endpoints for CRUD operations and bulk task reordering. The frontend uses React Router for navigation, axios for API communication with token interceptors, react-beautiful-dnd for drag-and-drop functionality, and TailwindCSS for styling with a pastel/glass aesthetic.

The architecture prioritizes simplicity for a 2-day sprint while maintaining scalability through proper separation of concerns, middleware-based authentication, and optimistic UI updates for responsive user experience.

## Architecture

### System Architecture

```mermaid
graph TB
    subgraph Frontend
        A[React App] --> B[React Router]
        A --> C[Axios Client]
        A --> D[DnD Components]
        C --> E[Token Interceptor]
    end
    
    subgraph Backend
        F[Express Server] --> G[Auth Middleware]
        F --> H[Routes]
        H --> I[Auth Routes]
        H --> J[Board Routes]
        H --> K[Task Routes]
        G --> L[JWT Verify]
    end
    
    subgraph Database
        M[(MongoDB)]
        N[User Model]
        O[Board Model]
        P[Task Model]
    end
    
    C -->|HTTP + JWT| F
    I --> N
    J --> O
    K --> P
    N --> M
    O --> M
    P --> M
```

### Technology Stack

**Backend:**
- Node.js + Express: RESTful API server
- Mongoose: MongoDB ODM with schema validation
- bcrypt: Password hashing (10 rounds)
- jsonwebtoken: JWT generation and verification
- cors: Cross-origin resource sharing
- dotenv: Environment variable management

**Frontend:**
- React 18: UI library with hooks
- React Router v6: Client-side routing
- axios: HTTP client with interceptors
- react-beautiful-dnd: Drag-and-drop library
- TailwindCSS: Utility-first styling
- jwt-decode: Token payload extraction
- localStorage: Token persistence

**Database:**
- MongoDB Atlas: Cloud-hosted NoSQL database

**Deployment:**
- Frontend: Vercel (static hosting)
- Backend: Render/Heroku (Node.js hosting)

## Components and Interfaces

### Backend Components

#### 1. Database Connection (`config/db.js`)
```javascript
// Exports connectDB() function
// Uses mongoose.connect() with MONGO_URI
// Handles connection errors and logs success
```

#### 2. Models

**User Model (`models/User.js`)**
```javascript
{
  name: String (required),
  email: String (required, unique, lowercase),
  passwordHash: String (required),
  createdAt: Date (default: now)
}
```

**Board Model (`models/Board.js`)**
```javascript
{
  title: String (required),
  owner: ObjectId (ref: 'User', required),
  columns: [
    {
      id: String (required),
      title: String (required)
    }
  ],
  createdAt: Date (default: now)
}
```

**Task Model (`models/Task.js`)**
```javascript
{
  title: String (required),
  description: String,
  priority: String (enum: ['low', 'medium', 'high']),
  tags: [String],
  dueDate: Date,
  columnId: String (required),
  order: Number (required),
  board: ObjectId (ref: 'Board', required),
  createdBy: ObjectId (ref: 'User', required),
  createdAt: Date (default: now)
}
```

#### 3. Middleware

**Auth Middleware (`middleware/auth.js`)**
- Extracts token from `Authorization: Bearer <token>` header
- Verifies token using `jwt.verify()` with JWT_SECRET
- Attaches `req.userId` for downstream route handlers
- Returns 401 if token is missing or invalid

#### 4. Routes

**Auth Routes (`routes/auth.js`)**
- `POST /api/auth/signup`: Create user, hash password, return JWT
- `POST /api/auth/login`: Verify credentials, return JWT

**Board Routes (`routes/boards.js`)**
- `GET /api/boards`: List user's boards (requires auth)
- `POST /api/boards`: Create new board with default columns (requires auth)
- `GET /api/boards/:id`: Get board with all tasks sorted by order (requires auth)
- `PUT /api/boards/:id`: Update board title (requires auth)
- `DELETE /api/boards/:id`: Delete board and associated tasks (requires auth)

**Task Routes (`routes/tasks.js`)**
- `POST /api/tasks`: Create task (requires auth)
- `PUT /api/tasks/:id`: Update task (requires auth)
- `DELETE /api/tasks/:id`: Delete task (requires auth)
- `PUT /api/tasks/reorder`: Bulk update task positions (requires auth)

### Frontend Components

#### 1. API Client (`api/api.js`)
```javascript
// axios instance with baseURL from REACT_APP_API_URL
// Request interceptor: adds Authorization header from localStorage
// Response interceptor: handles 401 errors (redirect to login)
```

#### 2. Pages

**Login Page (`pages/Login.jsx`)**
- Form with email/password inputs
- Calls `POST /api/auth/login`
- Stores JWT in localStorage
- Redirects to boards list on success
- Link to signup page

**Signup Page (`pages/Signup.jsx`)**
- Form with name/email/password inputs
- Calls `POST /api/auth/signup`
- Stores JWT in localStorage
- Redirects to boards list on success
- Link to login page

**Board Page (`pages/BoardPage.jsx`)**
- Fetches board and tasks via `GET /api/boards/:id`
- Manages local state for tasks
- Passes data to Board component
- Handles task creation via modal/form
- Implements optimistic updates with rollback on API failure

#### 3. Components

**Board Component (`components/Board.jsx`)**
- Wraps DragDropContext from react-beautiful-dnd
- Handles onDragEnd callback
- Updates local state optimistically
- Calls reorder API endpoint
- Renders Column components for each board column

**Column Component (`components/Column.jsx`)**
- Droppable container from react-beautiful-dnd
- Displays column title
- Renders TaskCard components
- Shows task count
- Provides "Add Task" button

**TaskCard Component (`components/TaskCard.jsx`)**
- Draggable item from react-beautiful-dnd
- Displays task title, description, priority, tags, due date
- Click to edit task (opens modal)
- Delete button
- Priority color coding
- Glass morphism styling

## Data Models

### User
- Primary key: `_id` (MongoDB ObjectId)
- Unique constraint on `email`
- Password stored as bcrypt hash (never plain text)
- Related to Board via `owner` field
- Related to Task via `createdBy` field

### Board
- Primary key: `_id` (MongoDB ObjectId)
- Foreign key: `owner` references User._id
- Default columns: `[{id: 'todo', title: 'To Do'}, {id: 'doing', title: 'Doing'}, {id: 'done', title: 'Done'}]`
- Cascade delete: When board is deleted, all associated tasks are deleted

### Task
- Primary key: `_id` (MongoDB ObjectId)
- Foreign keys: `board` references Board._id, `createdBy` references User._id
- Compound index on `(board, columnId, order)` for efficient sorting
- Order field determines position within column (0-indexed)

### Data Flow for Drag-and-Drop

1. User drags task in UI
2. Frontend calculates new order values for affected tasks
3. Frontend updates local state immediately (optimistic)
4. Frontend sends bulk update to `PUT /api/tasks/reorder`
5. Backend validates ownership and board access
6. Backend performs `bulkWrite` with `updateOne` operations
7. On success: UI remains updated
8. On failure: Frontend rolls back to previous state

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Password hashing on signup
*For any* valid signup credentials, creating a user account should store a bcrypt hash (not the plain text password) in the passwordHash field.
**Validates: Requirements 1.1**

### Property 2: JWT token generation on authentication
*For any* successful authentication (signup or login), the system should return a valid JWT token that can be decoded and verified using the JWT_SECRET.
**Validates: Requirements 1.2, 2.2**

### Property 3: Duplicate email rejection
*For any* existing user email, attempting to sign up with that same email should be rejected with an error message.
**Validates: Requirements 1.3**

### Property 4: Input validation on signup
*For any* invalid email format or weak password, the signup request should be rejected with validation errors.
**Validates: Requirements 1.4**

### Property 5: Login credential verification
*For any* user account, logging in with the correct password should succeed, and logging in with an incorrect password should fail with an authentication error.
**Validates: Requirements 2.1, 2.3**

### Property 6: JWT authentication middleware
*For any* valid JWT token in the Authorization header, the auth middleware should decode the token and attach the correct userId to the request object.
**Validates: Requirements 2.4**

### Property 7: Default board columns
*For any* newly created board, the board should contain exactly three default columns with ids "todo", "doing", and "done".
**Validates: Requirements 3.1**

### Property 8: Board ownership
*For any* board creation, the board's owner field should match the authenticated user's ID, and only that user should see the board in their boards list.
**Validates: Requirements 3.2, 3.3**

### Property 9: Board tasks sorted by order
*For any* board with tasks, fetching the board should return all associated tasks sorted by their order field in ascending order.
**Validates: Requirements 3.4**

### Property 10: Task field persistence
*For any* task with title, description, priority, tags, dueDate, columnId, and order, creating the task should store all fields correctly and associate it with the specified board and authenticated user.
**Validates: Requirements 4.1, 4.2**

### Property 11: Automatic order assignment
*For any* task created without an order value, the system should automatically assign the next available order position (max order + 1) in the specified column.
**Validates: Requirements 4.3**

### Property 12: Task update round-trip
*For any* existing task, updating any field and then fetching the task should return the updated values.
**Validates: Requirements 4.4**

### Property 13: Task deletion
*For any* task, deleting the task should remove it from the database such that subsequent fetch attempts return not found.
**Validates: Requirements 4.5**

### Property 14: Reorder correctness
*For any* drag-and-drop operation (within column or across columns), the bulk reorder endpoint should update all affected tasks' order and columnId values to match the new positions.
**Validates: Requirements 5.1, 5.2, 5.3**

### Property 15: Bulk reorder atomicity
*For any* bulk reorder payload, either all task updates should succeed or none should be applied (atomic operation).
**Validates: Requirements 5.4**

### Property 16: Optimistic UI updates
*For any* drag operation, the frontend should update the local task state immediately before the API call completes, then rollback to the previous state if the API call fails.
**Validates: Requirements 5.5, 6.4**

### Property 17: Token persistence and injection
*For any* successful login, the JWT token should be stored in localStorage and automatically included in the Authorization header of all subsequent API requests.
**Validates: Requirements 6.1, 6.2**

### Property 18: Data persistence across sessions
*For any* board state (tasks and their positions), refreshing the page should retrieve the same state from the database.
**Validates: Requirements 6.3**

### Property 19: Task metadata rendering
*For any* task, the rendered TaskCard should display all metadata fields: title, description, priority, tags, and dueDate.
**Validates: Requirements 7.4**

## Error Handling

### Backend Error Handling

**Authentication Errors:**
- 401 Unauthorized: Invalid or missing JWT token
- 403 Forbidden: Valid token but insufficient permissions
- 409 Conflict: Duplicate email on signup

**Validation Errors:**
- 400 Bad Request: Invalid input format, missing required fields
- Return structured error messages with field-specific details

**Database Errors:**
- 500 Internal Server Error: MongoDB connection failures, query errors
- Log detailed error information server-side
- Return generic error message to client

**Not Found Errors:**
- 404 Not Found: Board or task doesn't exist or user doesn't have access

### Frontend Error Handling

**API Request Failures:**
- Display user-friendly error messages via toast/notification
- Rollback optimistic updates on failure
- Redirect to login on 401 errors

**Form Validation:**
- Client-side validation before API calls
- Display inline error messages on form fields
- Prevent submission of invalid data

**Network Errors:**
- Detect offline state
- Queue operations for retry when connection restored
- Display connection status indicator

## Testing Strategy

### Unit Testing

**Backend Unit Tests:**
- Auth middleware: Token verification, error cases
- Password hashing: bcrypt integration
- Model validation: Required fields, data types
- Route handlers: Request/response handling
- Bulk reorder logic: Order calculation correctness

**Frontend Unit Tests:**
- API client: Interceptor behavior, token injection
- Form validation: Input sanitization, error display
- Drag-and-drop calculations: Order updates, column changes
- Component rendering: Props handling, conditional rendering

### Property-Based Testing

**Testing Framework:** 
- Backend: fast-check (JavaScript property-based testing library)
- Frontend: fast-check with React Testing Library

**Configuration:**
- Minimum 100 iterations per property test
- Each property test must reference its design document property using the format: `**Feature: kanban-lite, Property {number}: {property_text}**`

**Property Test Coverage:**

Each correctness property listed above should be implemented as a property-based test:

- **Properties 1-6**: Authentication and authorization properties
  - Generate random user credentials, tokens, and auth scenarios
  - Verify password hashing, token generation, validation, and middleware behavior

- **Properties 7-9**: Board management properties
  - Generate random board data and user contexts
  - Verify default columns, ownership, and task sorting

- **Properties 10-13**: Task CRUD properties
  - Generate random task data with various field combinations
  - Verify creation, updates, deletion, and field persistence

- **Properties 14-16**: Drag-and-drop properties
  - Generate random board states and drag operations
  - Verify reorder correctness, atomicity, and optimistic updates

- **Properties 17-19**: Persistence and rendering properties
  - Generate random application states
  - Verify token handling, data persistence, and UI rendering

**Test Data Generators:**
- User generator: Random names, emails, passwords
- Board generator: Random titles, column configurations
- Task generator: Random titles, descriptions, priorities, tags, dates
- Drag operation generator: Random source/destination positions

**Integration Testing:**
- End-to-end flows: Signup → Create board → Add tasks → Drag-and-drop → Refresh
- API integration: Full request/response cycles with real database
- Authentication flow: Token generation, storage, and usage across requests

### Manual Testing Checklist

1. Signup with new credentials → verify JWT returned
2. Login with existing credentials → verify JWT returned
3. Create board → verify default columns appear
4. Create task in "todo" column → verify task appears
5. Drag task within column → verify order changes persist
6. Drag task to "doing" column → verify column change persists
7. Refresh page → verify all changes persisted
8. Logout and login → verify boards and tasks still present
9. Test on mobile viewport → verify responsive layout
10. Test with slow network → verify optimistic updates work

## Deployment Architecture

### Environment Configuration

**Backend Environment Variables:**
```
MONGO_URI=mongodb+srv://...
JWT_SECRET=<long-random-string>
PORT=5000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend.vercel.app
```

**Frontend Environment Variables:**
```
REACT_APP_API_URL=https://your-backend.render.com/api
```

### Deployment Steps

**Backend (Render/Heroku):**
1. Connect GitHub repository
2. Set environment variables in dashboard
3. Configure build command: `npm install`
4. Configure start command: `npm start`
5. Set port from `process.env.PORT`

**Frontend (Vercel):**
1. Connect GitHub repository
2. Set framework preset: Create React App
3. Set environment variable: `REACT_APP_API_URL`
4. Configure build command: `npm run build`
5. Deploy from main branch

### Database Setup

**MongoDB Atlas:**
1. Create free tier cluster
2. Configure network access (allow all IPs for development)
3. Create database user with read/write permissions
4. Copy connection string to MONGO_URI
5. Create database: `kanban-lite`
6. Collections will be auto-created by Mongoose

### Security Considerations

- JWT_SECRET must be a long random string (minimum 32 characters)
- CORS_ORIGIN should be set to specific frontend URL in production
- MongoDB connection string should never be committed to version control
- Password minimum length: 6 characters (configurable)
- bcrypt rounds: 10 (balance between security and performance)
- JWT expiration: 7 days (configurable)

## Development Workflow

### Local Development Setup

1. Clone repository
2. Backend setup:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with MongoDB URI and JWT secret
   npm run dev
   ```
3. Frontend setup:
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Edit .env with backend URL
   npm start
   ```
4. Access application at `http://localhost:3000`

### Code Organization

**Backend Structure:**
```
backend/
├── src/
│   ├── index.js          # Express app setup
│   ├── config/
│   │   └── db.js         # MongoDB connection
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express routes
│   └── middleware/       # Auth middleware
├── package.json
└── .env.example
```

**Frontend Structure:**
```
frontend/
├── src/
│   ├── index.js          # React entry point
│   ├── App.jsx           # Router setup
│   ├── api/
│   │   └── api.js        # Axios client
│   ├── pages/            # Route components
│   ├── components/       # Reusable components
│   └── styles/
│       └── index.css     # Tailwind + custom styles
├── package.json
└── .env.example
```

### Git Workflow

- Main branch: Production-ready code
- Feature branches: `feature/task-creation`, `feature/drag-drop`
- Commit messages: Conventional commits format
- Pull requests: Required for main branch
- CI/CD: Auto-deploy on merge to main

## Future Enhancements

**Phase 2 (Post-MVP):**
- Multiple boards per user
- Board sharing and collaboration
- Task comments and attachments
- Real-time updates via WebSockets
- Task filtering and search
- Custom column creation
- Task archiving
- Email notifications

**Phase 3 (Advanced):**
- Team workspaces
- Role-based permissions
- Activity logs and audit trail
- Analytics and reporting
- Mobile native apps
- Offline mode with sync
- Third-party integrations (Slack, GitHub)
- Custom themes and branding
