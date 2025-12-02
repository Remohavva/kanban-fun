# Quick Deployment Checklist

Use this checklist to deploy Kanban Lite in under 20 minutes.

## ☑️ Before You Start

- [ ] Code is working locally
- [ ] GitHub account created
- [ ] Code pushed to GitHub repository

---

## 1️⃣ MongoDB Atlas (5 min)

- [ ] Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas/register)
- [ ] Create free cluster (M0)
- [ ] Create database user with password
- [ ] Set network access to 0.0.0.0/0
- [ ] Get connection string
- [ ] Replace `<password>` with actual password
- [ ] Add `/kanban-lite` before `?retryWrites`

**Connection String Format:**
```
mongodb+srv://username:password@cluster.xxxxx.mongodb.net/kanban-lite?retryWrites=true&w=majority
```

✅ **Save this connection string!**

---

## 2️⃣ Backend on Render (10 min)

- [ ] Create account at [render.com](https://render.com)
- [ ] Click "New +" → "Web Service"
- [ ] Connect GitHub repository
- [ ] Configure:
  - Name: `kanban-lite-backend`
  - Root Directory: `backend`
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Instance Type: Free

- [ ] Add Environment Variables:
  ```
  MONGO_URI = <your-mongodb-connection-string>
  JWT_SECRET = <generate-random-32-char-string>
  NODE_ENV = production
  ```

- [ ] Click "Create Web Service"
- [ ] Wait for deployment (3-5 min)
- [ ] Test: `https://your-backend.onrender.com/api/health`

✅ **Save your backend URL!**

**Generate JWT_SECRET:**
```bash
openssl rand -base64 32
```

---

## 3️⃣ Frontend on Vercel (5 min)

- [ ] Create account at [vercel.com](https://vercel.com)
- [ ] Click "Add New..." → "Project"
- [ ] Import GitHub repository
- [ ] Configure:
  - Framework: Create React App (auto-detected)
  - Root Directory: `frontend`
  - Build Command: `npm run build`

- [ ] Add Environment Variable:
  ```
  REACT_APP_API_URL = https://your-backend.onrender.com/api
  ```
  ⚠️ **Must end with `/api`**

- [ ] Click "Deploy"
- [ ] Wait for deployment (2-3 min)

✅ **Your app is live!**

---

## 4️⃣ Configure CORS

- [ ] Go to Render → Your Service → Environment
- [ ] Add environment variable:
  ```
  CORS_ORIGIN = https://your-app.vercel.app
  ```
- [ ] Click "Save Changes" (triggers redeploy)

---

## 5️⃣ Test Deployment

Visit your Vercel URL and test:

- [ ] Sign up for account
- [ ] Create a board
- [ ] Add tasks
- [ ] Drag and drop tasks
- [ ] Edit a task
- [ ] Delete a task
- [ ] Refresh page (data persists)
- [ ] Logout and login (data still there)

---

## 🐛 Troubleshooting

### Frontend can't connect to backend
1. Check `REACT_APP_API_URL` in Vercel
2. Ensure it ends with `/api`
3. Verify backend is running (visit health endpoint)
4. Check CORS_ORIGIN in Render

### Backend won't start
1. Check Render logs
2. Verify MONGO_URI is correct
3. Ensure JWT_SECRET is set
4. Check MongoDB Atlas network access

### MongoDB connection fails
1. Verify password in connection string
2. Check database name is included
3. Ensure 0.0.0.0/0 in network access
4. Wait 2-3 minutes after creating cluster

### Render service is slow
- Free tier spins down after 15 min
- First request takes 10-30 seconds
- This is normal for free tier

---

## 📝 Your Deployment Info

Fill this out as you deploy:

**MongoDB:**
- Connection String: `_______________________________`

**Backend (Render):**
- URL: `https://________________________________.onrender.com`
- JWT Secret: `_______________________________`

**Frontend (Vercel):**
- URL: `https://________________________________.vercel.app`

---

## 🎉 Done!

Your Kanban Lite is now deployed and accessible worldwide!

**Next Steps:**
- Share your app URL
- Add custom domain (optional)
- Monitor usage
- Add more features

**Free Tier Limits:**
- MongoDB: 512 MB storage
- Render: Spins down after 15 min inactivity
- Vercel: 100 GB bandwidth/month

All perfect for personal projects and demos! 🚀
