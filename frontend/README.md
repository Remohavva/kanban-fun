# Kanban Lite Frontend

Frontend for Kanban Lite - a minimal MERN Kanban board application with pastel/glass UI.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Edit `.env` and set your backend URL:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Features

- JWT authentication (signup/login)
- Drag-and-drop task management
- Optimistic UI updates
- Pastel/glass aesthetic
- Responsive design

## Build

```bash
npm run build
```

## Deployment

### Vercel
1. Connect GitHub repository
2. Set environment variable: `REACT_APP_API_URL`
3. Deploy from main branch
