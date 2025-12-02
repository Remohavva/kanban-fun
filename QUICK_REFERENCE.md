# Quick Reference Guide

## 🚀 Start Development

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

## 🔑 Environment Setup

### Backend `.env`
```env
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/kanban-lite
JWT_SECRET=your-32-char-secret-key-here
PORT=5000
```

### Frontend `.env`
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📡 API Endpoints

### Auth (No Auth Required)
```bash
# Signup
POST /api/auth/signup
Body: { name, email, password }

# Login
POST /api/auth/login
Body: { email, password }
```

### Boards (Auth Required)
```bash
# List boards
GET /api/boards
Header: Authorization: Bearer <token>

# Create board
POST /api/boards
Header: Authorization: Bearer <token>
Body: { title }

# Get board with tasks
GET /api/boards/:id
Header: Authorization: Bearer <token>

# Update board
PUT /api/boards/:id
Header: Authorization: Bearer <token>
Body: { title }

# Delete board
DELETE /api/boards/:id
Header: Authorization: Bearer <token>
```

### Tasks (Auth Required)
```bash
# Create task
POST /api/tasks
Header: Authorization: Bearer <token>
Body: {
  title,
  description,
  priority: "low|medium|high",
  tags: ["tag1", "tag2"],
  dueDate: "2024-12-31",
  columnId: "todo|doing|done",
  board: "boardId"
}

# Update task
PUT /api/tasks/:id
Header: Authorization: Bearer <token>
Body: { title, description, priority, tags, dueDate }

# Delete task
DELETE /api/tasks/:id
Header: Authorization: Bearer <token>

# Bulk reorder
PUT /api/tasks/reorder
Header: Authorization: Bearer <token>
Body: {
  tasks: [
    { id: "taskId1", columnId: "doing", order: 0 },
    { id: "taskId2", columnId: "doing", order: 1 }
  ]
}
```

## 🎨 Component Usage

### TaskModal
```jsx
<TaskModal
  isOpen={true}
  onClose={() => setIsModalOpen(false)}
  onTaskCreated={(task) => handleTaskCreated(task)}
  task={existingTask}  // For edit mode, null for create
  boardId="boardId"
  columnId="todo"
/>
```

### Board
```jsx
<Board
  board={boardData}
  tasks={tasksArray}
  onReorder={(updatedTasks) => handleReorder(updatedTasks)}
  onAddTask={(columnId) => handleAddTask(columnId)}
  onEditTask={(task) => handleEditTask(task)}
/>
```

## 🎯 Common Tasks

### Add New Route (Backend)
1. Create route file in `backend/src/routes/`
2. Import in `backend/src/index.js`
3. Mount with `app.use('/api/path', routeHandler)`

### Add New Page (Frontend)
1. Create page in `frontend/src/pages/`
2. Import in `frontend/src/App.jsx`
3. Add route: `<Route path="/path" element={<Page />} />`

### Add Protected Route
```jsx
<Route 
  path="/protected" 
  element={
    <ProtectedRoute>
      <YourPage />
    </ProtectedRoute>
  } 
/>
```

### Add New Model (Backend)
1. Create schema in `backend/src/models/`
2. Define schema with mongoose
3. Export: `module.exports = mongoose.model('Name', schema)`

## 🐛 Debugging

### Backend Issues
```bash
# Check MongoDB connection
# Look for "MongoDB connected successfully" in console

# Check JWT secret
# Ensure JWT_SECRET is set in .env

# Check routes
# Visit http://localhost:5000/api/health
```

### Frontend Issues
```bash
# Check API connection
# Open browser console, look for network errors

# Check token
# Open Application tab → Local Storage → token

# Check environment
# Ensure REACT_APP_API_URL is correct
```

### Common Errors

**"Cannot connect to MongoDB"**
- Check MONGO_URI in backend/.env
- Verify MongoDB Atlas allows your IP
- Check network connection

**"Invalid token"**
- Token expired (7 days default)
- Login again to get new token
- Check JWT_SECRET matches between signup/login

**"CORS error"**
- Backend not running
- Wrong API URL in frontend/.env
- CORS not enabled in backend

**"Tasks not reordering"**
- Check browser console for errors
- Verify /reorder endpoint is called
- Check task IDs are correct

## 📦 Dependencies

### Backend
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.0",
  "bcrypt": "^5.1.1",
  "jsonwebtoken": "^9.0.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

### Frontend
```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "axios": "^1.6.2",
  "react-beautiful-dnd": "^13.1.1",
  "tailwindcss": "^3.3.6"
}
```

## 🔧 Useful Commands

```bash
# Install all dependencies
npm install

# Start development server
npm run dev  # Backend
npm start    # Frontend

# Build for production
npm run build  # Frontend

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check for updates
npm outdated

# Update dependencies
npm update
```

## 🎨 Tailwind Classes

### Glass Effect
```jsx
className="glass"  // bg-white/30 backdrop-blur-md border
className="glass-hover"  // hover effect
```

### Pastel Colors
```jsx
className="bg-pastel-pink"
className="bg-pastel-blue"
className="bg-pastel-purple"
className="bg-pastel-green"
className="bg-pastel-yellow"
className="bg-pastel-peach"
```

### Common Patterns
```jsx
className="input-field"  // Styled input
className="btn-primary"  // Styled button
```

## 📱 Responsive Breakpoints

```jsx
// Mobile first
className="text-sm md:text-base lg:text-lg"

// Tailwind breakpoints
sm: 640px   // Small devices
md: 768px   // Medium devices
lg: 1024px  // Large devices
xl: 1280px  // Extra large
```

## 🔐 Security Notes

- Never commit `.env` files
- Use strong JWT_SECRET (32+ chars)
- Passwords hashed with bcrypt (10 rounds)
- JWT expires in 7 days
- All protected routes require valid token
- Board ownership verified on all operations

## 📊 Data Flow

```
User Action → Frontend State Update (Optimistic)
           → API Call with JWT
           → Backend Validation
           → Database Operation
           → Success: Keep UI state
           → Failure: Rollback UI state
```

## 🚀 Deployment Checklist

### Backend (Render/Heroku)
- [ ] Set MONGO_URI environment variable
- [ ] Set JWT_SECRET environment variable
- [ ] Set PORT (auto-provided by host)
- [ ] Set NODE_ENV=production
- [ ] Deploy from GitHub
- [ ] Test API endpoints

### Frontend (Vercel)
- [ ] Set REACT_APP_API_URL to backend URL
- [ ] Build succeeds locally
- [ ] Deploy from GitHub
- [ ] Test authentication flow
- [ ] Test drag-and-drop

## 💡 Tips

- Use browser DevTools Network tab to debug API calls
- Check Application → Local Storage for JWT token
- Use MongoDB Compass to view database
- Test API with Postman or curl
- Keep backend and frontend running simultaneously
- Clear localStorage if auth issues persist

## 📚 Resources

- [Express Docs](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Tailwind Docs](https://tailwindcss.com/)
- [React Beautiful DnD](https://github.com/atlassian/react-beautiful-dnd)
