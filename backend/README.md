# Kanban Lite Backend

Backend API for Kanban Lite - a minimal MERN Kanban board application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Edit `.env` and add your MongoDB URI and JWT secret:
```
MONGO_URI=mongodb+srv://your-connection-string
JWT_SECRET=your-long-random-secret-string
PORT=5000
```

4. Start development server:
```bash
npm run dev
```

## API Endpoints

### Auth
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - Login user

### Boards (requires auth)
- `GET /api/boards` - Get all user boards
- `POST /api/boards` - Create new board
- `GET /api/boards/:id` - Get board with tasks
- `PUT /api/boards/:id` - Update board
- `DELETE /api/boards/:id` - Delete board

### Tasks (requires auth)
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PUT /api/tasks/reorder` - Bulk reorder tasks

## Deployment

### Render/Heroku
1. Set environment variables in dashboard
2. Deploy from GitHub
3. Use `npm start` as start command
