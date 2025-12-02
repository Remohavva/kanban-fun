# Getting Started with Kanban Lite

This guide will help you set up and run Kanban Lite locally in just a few minutes.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier) or local MongoDB
- npm or yarn

## Quick Setup (5 minutes)

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

Edit `backend/.env` with your credentials:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/kanban-lite?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long
PORT=5000
NODE_ENV=development
```

**Getting MongoDB URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password

**Generating JWT Secret:**
```bash
# On Mac/Linux
openssl rand -base64 32

# Or use any random 32+ character string
```

Start the backend:
```bash
npm run dev
```

Backend should now be running on `http://localhost:5000`

### 2. Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm start
```

Frontend should open automatically at `http://localhost:3000`

## First Time Usage

1. **Sign Up**: Create a new account at `http://localhost:3000/signup`
2. **Create Board**: You'll be redirected to the boards list. Create your first board
3. **Add Tasks**: Click "+ Add Task" in any column to create tasks
4. **Drag & Drop**: Drag tasks between columns or reorder within columns
5. **Edit Tasks**: Click on any task to edit or delete it

## Features Checklist

✅ User authentication (signup/login)  
✅ Create multiple boards  
✅ Default columns (To Do, Doing, Done)  
✅ Create tasks with:
  - Title & description
  - Priority (low/medium/high)
  - Tags
  - Due dates  
✅ Drag-and-drop tasks  
✅ Edit and delete tasks  
✅ Optimistic UI updates  
✅ Pastel/glass aesthetic  
✅ Responsive design  

## Troubleshooting

### Backend won't start
- Check MongoDB URI is correct
- Ensure MongoDB Atlas allows connections from your IP
- Verify JWT_SECRET is set

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check REACT_APP_API_URL in frontend/.env
- Look for CORS errors in browser console

### Tasks not saving
- Check browser console for errors
- Verify JWT token is being sent (check Network tab)
- Ensure you're logged in

## Development Tips

### Backend
- API runs on `http://localhost:5000`
- MongoDB connection logs appear on startup
- Use `npm run dev` for auto-restart on changes

### Frontend
- React app runs on `http://localhost:3000`
- Hot reload enabled by default
- Check browser console for errors

## API Testing

You can test the API with curl or Postman:

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Create Board (replace TOKEN with JWT from login)
curl -X POST http://localhost:5000/api/boards \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"My First Board"}'
```

## Next Steps

- Deploy backend to Render/Heroku
- Deploy frontend to Vercel
- Add more features from the spec
- Customize the UI theme
- Add property-based tests

## Need Help?

Check the main README.md for more details or refer to the spec documents in `.kiro/specs/kanban-lite/`
