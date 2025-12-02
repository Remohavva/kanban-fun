# Project Structure

## Overview
```
kanban-lite/
├── backend/              # Express API server
├── frontend/             # React application
├── .kiro/specs/         # Feature specifications
└── docs/                # Documentation
```

## Backend Structure

```
backend/
├── src/
│   ├── index.js                 # Express app entry point
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── models/
│   │   ├── User.js             # User schema (email, passwordHash, name)
│   │   ├── Board.js            # Board schema (title, owner, columns)
│   │   └── Task.js             # Task schema (title, desc, priority, etc.)
│   ├── routes/
│   │   ├── auth.js             # POST /signup, /login
│   │   ├── boards.js           # CRUD for boards
│   │   └── tasks.js            # CRUD + PUT /reorder
│   └── middleware/
│       └── auth.js             # JWT verification middleware
├── package.json
└── .env                        # Environment variables (not in git)
```

### Key Backend Files

**`src/index.js`**
- Express server setup
- CORS configuration
- Route mounting
- MongoDB connection

**`src/middleware/auth.js`**
- Extracts JWT from Authorization header
- Verifies token with JWT_SECRET
- Attaches `req.userId` for downstream use

**`src/routes/tasks.js`**
- `/reorder` endpoint uses `bulkWrite` for atomic updates
- Auto-assigns order if not provided
- Verifies board ownership before operations

## Frontend Structure

```
frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── index.js                # React entry point
│   ├── App.jsx                 # Router setup
│   ├── api/
│   │   └── api.js              # Axios client with interceptors
│   ├── pages/
│   │   ├── Login.jsx           # Login form
│   │   ├── Signup.jsx          # Signup form
│   │   ├── BoardsListPage.jsx  # List all boards
│   │   └── BoardPage.jsx       # Board with drag-and-drop
│   ├── components/
│   │   ├── Board.jsx           # DragDropContext wrapper
│   │   ├── Column.jsx          # Droppable column
│   │   ├── TaskCard.jsx        # Draggable task card
│   │   └── TaskModal.jsx       # Create/edit task modal
│   └── styles/
│       └── index.css           # Tailwind + custom styles
├── tailwind.config.js          # Tailwind configuration
├── package.json
└── .env                        # Environment variables (not in git)
```

### Key Frontend Files

**`src/App.jsx`**
- React Router setup
- Protected routes
- Authentication check

**`src/api/api.js`**
- Axios instance with baseURL
- Request interceptor: adds JWT token
- Response interceptor: handles 401 errors

**`src/pages/BoardPage.jsx`**
- Fetches board and tasks
- Manages drag-and-drop state
- Implements optimistic updates with rollback
- Integrates TaskModal

**`src/components/Board.jsx`**
- DragDropContext from react-beautiful-dnd
- Calculates new order values on drag
- Calls reorder API endpoint

**`src/styles/index.css`**
- Tailwind directives
- Glass morphism utilities
- Pastel color palette

## Data Flow

### Authentication Flow
```
1. User submits credentials
2. Frontend → POST /api/auth/login
3. Backend verifies password with bcrypt
4. Backend generates JWT with jsonwebtoken
5. Frontend stores JWT in localStorage
6. Axios interceptor adds JWT to all requests
```

### Drag-and-Drop Flow
```
1. User drags task in UI
2. Frontend calculates new order values
3. Frontend updates local state (optimistic)
4. Frontend → PUT /api/tasks/reorder
5. Backend validates and performs bulkWrite
6. On success: UI stays updated
7. On failure: Frontend rolls back state
```

### Task Creation Flow
```
1. User clicks "+ Add Task"
2. TaskModal opens with columnId
3. User fills form and submits
4. Frontend → POST /api/tasks
5. Backend auto-assigns order if needed
6. Backend saves task to MongoDB
7. Frontend adds task to local state
8. UI updates immediately
```

## Environment Variables

### Backend (.env)
```env
MONGO_URI=mongodb+srv://...
JWT_SECRET=long-random-string
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## API Endpoints

### Auth
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login

### Boards (requires auth)
- `GET /api/boards` - List user's boards
- `POST /api/boards` - Create board
- `GET /api/boards/:id` - Get board with tasks
- `PUT /api/boards/:id` - Update board
- `DELETE /api/boards/:id` - Delete board

### Tasks (requires auth)
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PUT /api/tasks/reorder` - Bulk reorder

## Database Schema

### User
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, lowercase),
  passwordHash: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Board
```javascript
{
  _id: ObjectId,
  title: String,
  owner: ObjectId (ref: User),
  columns: [
    { id: String, title: String }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

### Task
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  priority: String (low/medium/high),
  tags: [String],
  dueDate: Date,
  columnId: String,
  order: Number,
  board: ObjectId (ref: Board),
  createdBy: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

## Styling System

### Tailwind Custom Classes

**Glass Morphism**
```css
.glass {
  @apply bg-white/30 backdrop-blur-md border border-white/40 shadow-lg;
}
```

**Pastel Colors**
- `pastel-pink`: #FFD6E8
- `pastel-blue`: #C4E4FF
- `pastel-purple`: #E5D4FF
- `pastel-green`: #D4FFE5
- `pastel-yellow`: #FFF4D4
- `pastel-peach`: #FFE4D4

### Priority Colors
- Low: `bg-pastel-green`
- Medium: `bg-pastel-yellow`
- High: `bg-pastel-peach`

## Development Commands

### Backend
```bash
npm install          # Install dependencies
npm run dev          # Start with nodemon
npm start            # Start production
```

### Frontend
```bash
npm install          # Install dependencies
npm start            # Start dev server
npm run build        # Build for production
```

## Testing Strategy

### Manual Testing Checklist
1. ✅ Signup with new credentials
2. ✅ Login with existing credentials
3. ✅ Create board
4. ✅ Create task in each column
5. ✅ Drag task within column
6. ✅ Drag task across columns
7. ✅ Edit task
8. ✅ Delete task
9. ✅ Refresh page (verify persistence)
10. ✅ Logout and login (verify data)

### Property-Based Tests (Optional)
See `.kiro/specs/kanban-lite/design.md` for 19 correctness properties that can be implemented with fast-check.

## Deployment

### Backend (Render/Heroku)
1. Set environment variables
2. Deploy from GitHub
3. Use `npm start` command

### Frontend (Vercel)
1. Connect GitHub repo
2. Set `REACT_APP_API_URL`
3. Auto-deploy on push

## Next Steps

- [ ] Add property-based tests
- [ ] Implement board sharing
- [ ] Add task comments
- [ ] Real-time updates with WebSockets
- [ ] Task filtering and search
- [ ] Custom column creation
- [ ] Dark mode toggle
- [ ] Email notifications
