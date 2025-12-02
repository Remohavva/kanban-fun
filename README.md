# Kanban Lite

A minimal MERN stack Kanban board with authentication, drag-and-drop, and a pastel/glass UI aesthetic.

## Project Structure

```
kanban-lite/
├── backend/          # Express API server
│   ├── src/
│   │   ├── models/   # Mongoose schemas
│   │   ├── routes/   # API endpoints
│   │   ├── middleware/ # Auth middleware
│   │   └── config/   # Database config
│   └── package.json
│
└── frontend/         # React application
    ├── src/
    │   ├── pages/    # Route components
    │   ├── components/ # Reusable components
    │   ├── api/      # Axios client
    │   └── styles/   # Tailwind CSS
    └── package.json
```

## Quick Start

### Backend Setup

1. Navigate to backend:
```bash
cd backend
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Edit `.env` with your MongoDB URI and JWT secret:
```
MONGO_URI=mongodb+srv://your-connection-string
JWT_SECRET=your-long-random-secret-string
PORT=5000
```

4. Start backend:
```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Edit `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start frontend:
```bash
npm start
```

Frontend runs on `http://localhost:3000`

## Features

- ✅ JWT authentication (signup/login)
- ✅ Create boards with default columns (todo, doing, done)
- ✅ Create tasks with title, description, priority, tags, due date
- ✅ Drag-and-drop tasks within and across columns
- ✅ Optimistic UI updates with rollback on failure
- ✅ Pastel/glass morphism UI design
- ✅ Responsive layout

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcrypt password hashing

**Frontend:**
- React 18
- React Router v6
- react-beautiful-dnd
- TailwindCSS
- Axios

## API Endpoints

### Auth
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login

### Boards (requires auth)
- `GET /api/boards` - List user boards
- `POST /api/boards` - Create board
- `GET /api/boards/:id` - Get board with tasks
- `PUT /api/boards/:id` - Update board
- `DELETE /api/boards/:id` - Delete board

### Tasks (requires auth)
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PUT /api/tasks/reorder` - Bulk reorder tasks

## Deployment

Deploy Kanban Lite to production for **FREE** using:
- **MongoDB Atlas** (Database)
- **Render.com** (Backend)
- **Vercel** (Frontend)

### Quick Deploy (20 minutes)

1. **MongoDB Atlas**: Create free cluster and get connection string
2. **Render**: Deploy backend with environment variables
3. **Vercel**: Deploy frontend with API URL
4. **Configure CORS**: Add frontend URL to backend

### Detailed Guides

- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Complete step-by-step guide
- **[DEPLOY_CHECKLIST.md](DEPLOY_CHECKLIST.md)** - Quick checklist format
- **[DEPLOYMENT_TROUBLESHOOTING.md](DEPLOYMENT_TROUBLESHOOTING.md)** - Common issues & fixes

### Deployment Helper

Run the deployment helper script:

```bash
# Mac/Linux
bash deploy-commands.sh

# Windows
deploy-commands.bat
```

This checks your setup and provides next steps.

## Development Checklist

- [x] Backend project structure
- [x] User authentication
- [x] Board CRUD operations
- [x] Task CRUD operations
- [x] Bulk reorder endpoint
- [x] Frontend project structure
- [x] Auth pages (login/signup)
- [x] Board page with drag-and-drop
- [x] Task cards with metadata
- [x] Pastel/glass UI styling
- [x] Task creation modal
- [x] Task editing
- [x] Boards list page
- [x] Navigation between pages
- [x] Error handling
- [x] Loading states
- [x] Form validation

## 🎉 MVP Complete!

All core features are implemented and working.

**Quick Links:**
- 🚀 [Local Setup (5 min)](GETTING_STARTED.md)
- 🌐 [Deploy to Production (20 min)](DEPLOYMENT_SUMMARY.md)
- 📚 [All Documentation](DOCUMENTATION_INDEX.md)

## License

MIT
