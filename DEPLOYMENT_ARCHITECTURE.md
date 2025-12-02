# Deployment Architecture

Visual guide to understanding how Kanban Lite is deployed.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         USERS                                │
│                    (Worldwide Access)                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTPS
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    VERCEL (Frontend)                         │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  React Application                                      │ │
│  │  - Login/Signup Pages                                   │ │
│  │  - Boards List                                          │ │
│  │  - Board with Drag & Drop                               │ │
│  │  - Task Management                                      │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Environment Variables:                                      │
│  - REACT_APP_API_URL                                        │
│                                                               │
│  Features:                                                   │
│  - Global CDN                                                │
│  - Automatic HTTPS                                           │
│  - Instant deployments                                       │
│  - Auto-scaling                                              │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ REST API Calls
                         │ (with JWT Token)
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    RENDER (Backend)                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Express.js Server                                      │ │
│  │  - Auth Routes (signup/login)                           │ │
│  │  - Board Routes (CRUD)                                  │ │
│  │  - Task Routes (CRUD + reorder)                         │ │
│  │  - JWT Middleware                                       │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Environment Variables:                                      │
│  - MONGO_URI                                                 │
│  - JWT_SECRET                                                │
│  - NODE_ENV                                                  │
│  - CORS_ORIGIN                                               │
│                                                               │
│  Features:                                                   │
│  - Automatic HTTPS                                           │
│  - Auto-deploy from Git                                      │
│  - Health monitoring                                         │
│  - Free tier (with sleep)                                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ MongoDB Protocol
                         │ (Mongoose ODM)
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  MONGODB ATLAS (Database)                    │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Collections:                                           │ │
│  │  - users (email, passwordHash, name)                    │ │
│  │  - boards (title, owner, columns)                       │ │
│  │  - tasks (title, desc, priority, order, etc.)           │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Features:                                                   │
│  - Automatic backups                                         │
│  - Global distribution                                       │
│  - 512 MB free tier                                          │
│  - Built-in monitoring                                       │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Request Flow

### 1. User Signup/Login

```
User Browser
    │
    │ 1. POST /api/auth/signup
    │    { name, email, password }
    ▼
Vercel Frontend
    │
    │ 2. Forward to backend
    ▼
Render Backend
    │
    │ 3. Hash password (bcrypt)
    │ 4. Save to database
    ▼
MongoDB Atlas
    │
    │ 5. Return user data
    ▼
Render Backend
    │
    │ 6. Generate JWT token
    │ 7. Return { token, userId }
    ▼
Vercel Frontend
    │
    │ 8. Store token in localStorage
    │ 9. Redirect to /boards
    ▼
User sees Boards List
```

### 2. Create Board

```
User clicks "Create Board"
    │
    │ 1. POST /api/boards
    │    Header: Authorization: Bearer <token>
    │    Body: { title: "My Board" }
    ▼
Vercel Frontend
    │
    │ 2. Axios interceptor adds JWT
    ▼
Render Backend
    │
    │ 3. Auth middleware verifies JWT
    │ 4. Extract userId from token
    │ 5. Create board with default columns
    ▼
MongoDB Atlas
    │
    │ 6. Save board document
    │ 7. Return board data
    ▼
Render Backend
    │
    │ 8. Return board to frontend
    ▼
Vercel Frontend
    │
    │ 9. Update UI with new board
    │ 10. Navigate to board page
    ▼
User sees new board
```

### 3. Drag & Drop Task

```
User drags task
    │
    │ 1. Calculate new positions
    │ 2. Update local state (optimistic)
    ▼
Vercel Frontend
    │
    │ 3. PUT /api/tasks/reorder
    │    { tasks: [{ id, columnId, order }] }
    ▼
Render Backend
    │
    │ 4. Verify task ownership
    │ 5. Bulk update with MongoDB bulkWrite
    ▼
MongoDB Atlas
    │
    │ 6. Update all task positions atomically
    │ 7. Return success
    ▼
Render Backend
    │
    │ 8. Return success to frontend
    ▼
Vercel Frontend
    │
    │ 9. Keep optimistic update
    │    (or rollback if failed)
    ▼
User sees updated positions
```

## 🌐 Network Flow

```
┌──────────────┐
│   Browser    │
│  (Anywhere)  │
└──────┬───────┘
       │
       │ HTTPS (443)
       │
       ▼
┌──────────────────────┐
│   Vercel CDN Edge    │ ◄── Cached static files
│  (Closest to user)   │     (HTML, CSS, JS)
└──────┬───────────────┘
       │
       │ API Calls
       │
       ▼
┌──────────────────────┐
│   Render Server      │
│  (US/EU regions)     │
└──────┬───────────────┘
       │
       │ MongoDB Protocol
       │
       ▼
┌──────────────────────┐
│  MongoDB Atlas       │
│  (Multi-region)      │
└──────────────────────┘
```

## 🔐 Security Flow

### Authentication

```
1. User enters credentials
   ↓
2. Frontend sends to /api/auth/login
   ↓
3. Backend verifies with bcrypt
   ↓
4. Backend generates JWT (signed with JWT_SECRET)
   ↓
5. Frontend stores JWT in localStorage
   ↓
6. All subsequent requests include JWT in header
   ↓
7. Backend middleware verifies JWT
   ↓
8. Request proceeds if valid
```

### CORS Protection

```
Browser makes request from:
https://your-app.vercel.app
   ↓
Request goes to:
https://your-backend.onrender.com
   ↓
Backend checks CORS_ORIGIN
   ↓
If origin matches → Allow request
If origin doesn't match → Block request
```

## 📊 Data Flow

### Board Creation

```
Frontend                Backend              Database
   │                       │                    │
   │──Create Board────────>│                    │
   │  { title }            │                    │
   │                       │──Save Board───────>│
   │                       │  { title,          │
   │                       │    owner,          │
   │                       │    columns: [      │
   │                       │      todo,         │
   │                       │      doing,        │
   │                       │      done          │
   │                       │    ]               │
   │                       │  }                 │
   │                       │<──Board Saved──────│
   │<──Board Data──────────│                    │
   │  { _id, title, ... }  │                    │
   │                       │                    │
```

### Task Reorder

```
Frontend                Backend              Database
   │                       │                    │
   │──Reorder Tasks───────>│                    │
   │  { tasks: [           │                    │
   │    {id, col, order},  │                    │
   │    {id, col, order}   │                    │
   │  ]}                   │                    │
   │                       │──Verify Owner─────>│
   │                       │<──Verified─────────│
   │                       │                    │
   │                       │──Bulk Update──────>│
   │                       │  bulkWrite([       │
   │                       │    updateOne(...),  │
   │                       │    updateOne(...)   │
   │                       │  ])                │
   │                       │<──Success──────────│
   │<──Success─────────────│                    │
   │                       │                    │
```

## 🚀 Deployment Pipeline

### Git Push → Auto Deploy

```
Developer                GitHub              Render/Vercel
    │                       │                      │
    │──git push main───────>│                      │
    │                       │──Webhook────────────>│
    │                       │                      │
    │                       │                   [Build]
    │                       │                      │
    │                       │                   [Test]
    │                       │                      │
    │                       │                   [Deploy]
    │                       │                      │
    │<──Deploy Success──────────────────────────────│
    │                       │                      │
```

### Environment Variables

```
Render Dashboard          Vercel Dashboard
    │                         │
    │ Set Variables           │ Set Variables
    │ - MONGO_URI             │ - REACT_APP_API_URL
    │ - JWT_SECRET            │
    │ - NODE_ENV              │
    │ - CORS_ORIGIN           │
    │                         │
    ▼                         ▼
[Redeploy]               [Redeploy]
    │                         │
    ▼                         ▼
Backend Updated          Frontend Updated
```

## 💾 Data Storage

### MongoDB Collections

```
kanban-lite (database)
│
├── users
│   ├── _id: ObjectId
│   ├── name: String
│   ├── email: String (unique, indexed)
│   ├── passwordHash: String
│   ├── createdAt: Date
│   └── updatedAt: Date
│
├── boards
│   ├── _id: ObjectId
│   ├── title: String
│   ├── owner: ObjectId → users._id
│   ├── columns: Array
│   │   ├── id: String
│   │   └── title: String
│   ├── createdAt: Date
│   └── updatedAt: Date
│
└── tasks
    ├── _id: ObjectId
    ├── title: String
    ├── description: String
    ├── priority: String (enum)
    ├── tags: Array[String]
    ├── dueDate: Date
    ├── columnId: String
    ├── order: Number (indexed)
    ├── board: ObjectId → boards._id
    ├── createdBy: ObjectId → users._id
    ├── createdAt: Date
    └── updatedAt: Date
```

## 🔄 State Management

### Frontend State Flow

```
User Action
    ↓
Component State Update (Optimistic)
    ↓
API Call (with JWT)
    ↓
Backend Processing
    ↓
Database Update
    ↓
Success Response
    ↓
Keep Optimistic Update
    
OR

Error Response
    ↓
Rollback to Previous State
```

## 📈 Scaling Considerations

### Current Setup (Free Tier)

```
Vercel:
- 100 GB bandwidth/month
- Unlimited requests
- Global CDN
→ Can handle thousands of users

Render:
- Spins down after 15 min
- 750 hours/month
- Shared resources
→ Good for demos, small projects

MongoDB Atlas:
- 512 MB storage
- Shared cluster
- ~1000 tasks per user
→ Perfect for personal use
```

### When to Upgrade

```
Users > 100 active
    ↓
Upgrade Render to Starter ($7/mo)
- No spin down
- Faster response

Storage > 400 MB
    ↓
Upgrade MongoDB to M10 ($9/mo)
- Dedicated cluster
- Better performance

Bandwidth > 80 GB
    ↓
Upgrade Vercel to Pro ($20/mo)
- More bandwidth
- Team features
```

## 🎯 Summary

**Free Tier Capabilities:**
- ✅ Unlimited users (with slow cold starts)
- ✅ Global CDN delivery
- ✅ Automatic HTTPS
- ✅ Auto-deploy from Git
- ✅ ~1000 tasks per user
- ✅ Perfect for personal projects

**Limitations:**
- ⚠️ Backend spins down (15 min)
- ⚠️ First request slow (10-30s)
- ⚠️ Limited storage (512 MB)
- ⚠️ Shared resources

**Best For:**
- Personal projects
- Demos and portfolios
- Small teams (<10 users)
- Learning and development

---

For deployment instructions, see [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
