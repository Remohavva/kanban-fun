# Requirements Document

## Introduction

Kanban Lite is a minimal MERN stack Kanban board application designed for a 2-day sprint MVP. The system provides user authentication, drag-and-drop task management across columns, and a clean pastel/glass UI aesthetic. Users can create boards with customizable columns, manage tasks with rich metadata (priority, tags, due dates), and persist all changes including drag-and-drop reordering.

## Glossary

- **System**: The Kanban Lite application (frontend + backend)
- **User**: An authenticated person using the application
- **Board**: A workspace containing columns and tasks
- **Column**: A vertical section of a board (e.g., "todo", "doing", "done")
- **Task**: A work item with title, description, priority, tags, due date, and position
- **JWT**: JSON Web Token used for authentication
- **Order**: The numeric position of a task within its column
- **Drag-and-Drop**: User interaction to move tasks between columns or reorder within a column

## Requirements

### Requirement 1

**User Story:** As a new user, I want to sign up with my email and password, so that I can create and manage my own boards.

#### Acceptance Criteria

1. WHEN a user submits valid signup credentials (email, password, name), THEN the System SHALL create a new user account with a hashed password
2. WHEN a user submits signup credentials, THEN the System SHALL return a JWT token for immediate authentication
3. WHEN a user attempts to sign up with an existing email, THEN the System SHALL reject the request and return an error message
4. WHEN a user submits invalid email format or weak password, THEN the System SHALL reject the request with validation errors

### Requirement 2

**User Story:** As a registered user, I want to log in with my credentials, so that I can access my boards and tasks.

#### Acceptance Criteria

1. WHEN a user submits valid login credentials (email, password), THEN the System SHALL verify the password against the stored hash using bcrypt
2. WHEN credentials are valid, THEN the System SHALL return a JWT token signed with the JWT_SECRET
3. WHEN credentials are invalid, THEN the System SHALL reject the request and return an authentication error
4. WHEN a JWT token is provided in the Authorization header, THEN the System SHALL verify and decode the token to identify the user

### Requirement 3

**User Story:** As an authenticated user, I want to create boards with default columns, so that I can organize my tasks.

#### Acceptance Criteria

1. WHEN a user creates a new board, THEN the System SHALL create a board with default columns: "todo", "doing", "done"
2. WHEN a user creates a board, THEN the System SHALL associate the board with the authenticated user as the owner
3. WHEN a user requests their boards, THEN the System SHALL return only boards owned by that user
4. WHEN a user requests a specific board, THEN the System SHALL return the board data and all associated tasks sorted by order

### Requirement 4

**User Story:** As a user, I want to create tasks with detailed information, so that I can track work items effectively.

#### Acceptance Criteria

1. WHEN a user creates a task, THEN the System SHALL store the title, description, priority, tags, dueDate, columnId, and order
2. WHEN a task is created, THEN the System SHALL associate the task with the specified board and the authenticated user
3. WHEN a task is created without an order value, THEN the System SHALL assign the next available order position in the column
4. WHEN a user updates a task, THEN the System SHALL persist the changes and return the updated task
5. WHEN a user deletes a task, THEN the System SHALL remove the task from the database

### Requirement 5

**User Story:** As a user, I want to drag and drop tasks within and across columns, so that I can reorganize my work visually.

#### Acceptance Criteria

1. WHEN a user drags a task to a new position within the same column, THEN the System SHALL update the order values of affected tasks
2. WHEN a user drags a task to a different column, THEN the System SHALL update the task's columnId and order
3. WHEN drag-and-drop completes, THEN the System SHALL accept a bulk reorder payload containing task updates
4. WHEN the bulk reorder endpoint receives updates, THEN the System SHALL use bulkWrite operations to persist all changes atomically
5. WHEN the frontend performs a drag operation, THEN the System SHALL update local state optimistically before the API call completes

### Requirement 6

**User Story:** As a user, I want changes to persist across sessions, so that my work is never lost.

#### Acceptance Criteria

1. WHEN a user logs in, THEN the System SHALL store the JWT token in localStorage
2. WHEN the frontend makes API requests, THEN the System SHALL automatically include the JWT token in the Authorization header
3. WHEN a user refreshes the page, THEN the System SHALL retrieve the board and tasks in their current state from the database
4. WHEN the API reorder call fails, THEN the System SHALL rollback the optimistic UI changes to the previous state

### Requirement 7

**User Story:** As a user, I want a clean and responsive interface, so that I can use the application on any device.

#### Acceptance Criteria

1. WHEN the application loads, THEN the System SHALL render a pastel/glass aesthetic using TailwindCSS
2. WHEN viewed on different screen sizes, THEN the System SHALL adapt the layout responsively
3. WHEN a user interacts with UI elements, THEN the System SHALL provide visual feedback (hover states, transitions)
4. WHEN tasks are displayed, THEN the System SHALL show all task metadata (title, description, priority, tags, due date) in a readable format

### Requirement 8

**User Story:** As a developer, I want clear separation between frontend and backend, so that the system is maintainable and deployable.

#### Acceptance Criteria

1. WHEN the backend starts, THEN the System SHALL connect to MongoDB using the MONGO_URI from environment variables
2. WHEN the backend receives requests, THEN the System SHALL enable CORS to allow frontend requests
3. WHEN environment variables are missing, THEN the System SHALL fail to start and log appropriate error messages
4. WHEN the frontend is built, THEN the System SHALL use the REACT_APP_API_URL environment variable for API endpoint configuration
