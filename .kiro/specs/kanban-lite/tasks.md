# Implementation Plan

- [x] 1. Set up backend project structure and database connection

  - Create backend directory with package.json (express, mongoose, bcrypt, jsonwebtoken, cors, dotenv)
  - Create .env.example with MONGO_URI, JWT_SECRET, PORT
  - Implement config/db.js for MongoDB connection
  - Create src/index.js with Express app setup and CORS configuration
  - _Requirements: 8.1, 8.2, 8.3_


- [x] 2. Implement User model and authentication

- [ ] 2.1 Create User model with validation
  - Define User schema with name, email (unique, lowercase), passwordHash fields
  - Add timestamps and indexes
  - _Requirements: 1.1_

- [ ]* 2.2 Write property test for password hashing
  - **Property 1: Password hashing on signup**
  - **Validates: Requirements 1.1**


- [ ] 2.3 Implement auth routes for signup and login
  - POST /api/auth/signup: Hash password with bcrypt, create user, return JWT
  - POST /api/auth/login: Verify password, return JWT
  - Handle duplicate email errors and validation errors
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3_

- [ ]* 2.4 Write property tests for authentication
  - **Property 2: JWT token generation on authentication**
  - **Property 3: Duplicate email rejection**
  - **Property 4: Input validation on signup**
  - **Property 5: Login credential verification**

  - **Validates: Requirements 1.2, 1.3, 1.4, 2.1, 2.2, 2.3**

- [ ] 2.5 Create auth middleware
  - Extract and verify JWT from Authorization header
  - Attach userId to req object
  - Handle missing/invalid token errors
  - _Requirements: 2.4_


- [ ]* 2.6 Write property test for auth middleware
  - **Property 6: JWT authentication middleware**

  - **Validates: Requirements 2.4**

- [ ] 3. Implement Board model and routes
- [ ] 3.1 Create Board model
  - Define Board schema with title, owner, columns array
  - Set default columns: [{id: 'todo', title: 'To Do'}, {id: 'doing', title: 'Doing'}, {id: 'done', title: 'Done'}]
  - Add timestamps and indexes
  - _Requirements: 3.1, 3.2_

- [x]* 3.2 Write property tests for board creation

  - **Property 7: Default board columns**
  - **Property 8: Board ownership**
  - **Validates: Requirements 3.1, 3.2, 3.3**

- [ ] 3.3 Implement board routes
  - GET /api/boards: List user's boards (requires auth)
  - POST /api/boards: Create board with default columns (requires auth)
  - GET /api/boards/:id: Get board with tasks sorted by order (requires auth)
  - PUT /api/boards/:id: Update board title (requires auth)

  - DELETE /api/boards/:id: Delete board and cascade delete tasks (requires auth)
  - _Requirements: 3.2, 3.3, 3.4_


- [ ]* 3.4 Write property test for board task sorting
  - **Property 9: Board tasks sorted by order**
  - **Validates: Requirements 3.4**

- [ ] 4. Implement Task model and CRUD routes
- [ ] 4.1 Create Task model
  - Define Task schema with title, description, priority, tags, dueDate, columnId, order, board, createdBy
  - Add compound index on (board, columnId, order)
  - Add timestamps
  - _Requirements: 4.1, 4.2_


- [ ]* 4.2 Write property tests for task creation
  - **Property 10: Task field persistence**
  - **Property 11: Automatic order assignment**
  - **Validates: Requirements 4.1, 4.2, 4.3**

- [ ] 4.3 Implement task CRUD routes
  - POST /api/tasks: Create task with auto-order assignment (requires auth)

  - PUT /api/tasks/:id: Update task fields (requires auth)
  - DELETE /api/tasks/:id: Delete task (requires auth)
  - Verify board ownership before operations
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_


- [ ]* 4.4 Write property tests for task operations
  - **Property 12: Task update round-trip**
  - **Property 13: Task deletion**
  - **Validates: Requirements 4.4, 4.5**

- [ ] 5. Implement bulk reorder endpoint
- [ ] 5.1 Create PUT /api/tasks/reorder endpoint
  - Accept array of {id, columnId, order} updates
  - Verify all tasks belong to user's board
  - Use bulkWrite with updateOne operations for atomicity
  - Handle errors and rollback on failure
  - _Requirements: 5.1, 5.2, 5.3, 5.4_


- [ ]* 5.2 Write property tests for reorder operations
  - **Property 14: Reorder correctness**

  - **Property 15: Bulk reorder atomicity**
  - **Validates: Requirements 5.1, 5.2, 5.3, 5.4**

- [ ] 6. Checkpoint - Backend complete
  - Ensure all tests pass, ask the user if questions arise


- [ ] 7. Set up frontend project structure
  - Create React app with create-react-app
  - Install dependencies: axios, react-router-dom, react-beautiful-dnd, jwt-decode, tailwindcss
  - Configure Tailwind (tailwind.config.js, postcss.config.js, src/styles/index.css)
  - Create .env.example with REACT_APP_API_URL
  - _Requirements: 8.4_

- [x] 8. Implement API client and routing


- [ ] 8.1 Create axios client with interceptors
  - Set baseURL from REACT_APP_API_URL
  - Request interceptor: Add Authorization header from localStorage
  - Response interceptor: Handle 401 errors (redirect to login)
  - _Requirements: 6.1, 6.2_


- [ ]* 8.2 Write property test for token injection
  - **Property 17: Token persistence and injection**
  - **Validates: Requirements 6.1, 6.2**

- [ ] 8.3 Set up React Router
  - Create App.jsx with routes: /login, /signup, /boards/:id
  - Implement protected route wrapper for authenticated pages

  - _Requirements: 2.4_

- [ ] 9. Implement authentication pages
- [ ] 9.1 Create Login page
  - Form with email/password inputs
  - Call POST /api/auth/login
  - Store JWT in localStorage on success

  - Redirect to boards list
  - Display error messages
  - Link to signup page
  - _Requirements: 2.1, 2.2, 2.3, 6.1_

- [ ] 9.2 Create Signup page
  - Form with name/email/password inputs

  - Call POST /api/auth/signup
  - Store JWT in localStorage on success
  - Redirect to boards list
  - Display validation errors
  - Link to login page
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 6.1_

- [ ]* 9.3 Write unit tests for auth pages
  - Test form submission and error handling
  - Test localStorage token storage
  - Test navigation after successful auth


- [ ] 10. Implement Board page with drag-and-drop
- [ ] 10.1 Create BoardPage component
  - Fetch board and tasks via GET /api/boards/:id
  - Manage local state for tasks
  - Handle task creation via modal/form

  - Implement optimistic updates with rollback on API failure
  - _Requirements: 3.4, 5.5, 6.3, 6.4_

- [ ]* 10.2 Write property tests for optimistic updates
  - **Property 16: Optimistic UI updates**
  - **Property 18: Data persistence across sessions**
  - **Validates: Requirements 5.5, 6.3, 6.4**


- [ ] 10.3 Create Board component with DragDropContext
  - Wrap columns in DragDropContext from react-beautiful-dnd
  - Implement onDragEnd handler
  - Calculate new order values for affected tasks
  - Update local state optimistically
  - Call PUT /api/tasks/reorder
  - Rollback on API failure

  - _Requirements: 5.1, 5.2, 5.3, 5.5, 6.4_

- [ ]* 10.4 Write unit tests for drag-and-drop logic
  - Test order calculation for within-column moves
  - Test order calculation for cross-column moves
  - Test rollback on API failure

- [ ] 11. Implement Column and TaskCard components
- [ ] 11.1 Create Column component
  - Droppable container from react-beautiful-dnd
  - Display column title and task count
  - Render TaskCard components for each task
  - Add "Add Task" button
  - Apply glass morphism styling with Tailwind
  - _Requirements: 7.1, 7.4_

- [ ] 11.2 Create TaskCard component
  - Draggable item from react-beautiful-dnd


  - Display title, description, priority, tags, dueDate
  - Priority color coding (low: green, medium: yellow, high: red)
  - Click to edit task (open modal)
  - Delete button with confirmation
  - Glass morphism styling with pastel colors
  - _Requirements: 7.1, 7.3, 7.4_

- [ ]* 11.3 Write property test for task rendering
  - **Property 19: Task metadata rendering**

  - **Validates: Requirements 7.4**

- [x] 12. Implement task creation and editing





- [ ] 12.1 Create TaskModal component
  - Form with fields: title, description, priority, tags, dueDate
  - Support both create and edit modes
  - Call POST /api/tasks or PUT /api/tasks/:id
  - Update local state on success
  - Display validation errors
  - _Requirements: 4.1, 4.4_

- [ ]* 12.2 Write unit tests for task modal
  - Test form validation
  - Test create vs edit mode
  - Test API integration

- [ ] 13. Add responsive styling and polish
- [ ] 13.1 Implement responsive layout
  - Mobile: Single column view with horizontal scroll
  - Tablet: Two columns side by side
  - Desktop: Three columns with proper spacing
  - Add Tailwind responsive classes
  - _Requirements: 7.2_

- [ ] 13.2 Add pastel/glass UI styling
  - Define custom Tailwind colors (pastel palette)
  - Apply backdrop-blur and transparency for glass effect
  - Add smooth transitions and hover states
  - Implement consistent spacing and typography
  - _Requirements: 7.1, 7.3_

- [ ]* 13.3 Write visual regression tests
  - Snapshot tests for key components
  - Test responsive breakpoints

- [ ] 14. Final checkpoint - Full system test
  - Ensure all tests pass, ask the user if questions arise
  - Test complete user flow: signup → create board → add tasks → drag-and-drop → refresh
  - Verify data persistence across page refreshes
  - Test error handling and rollback scenarios
