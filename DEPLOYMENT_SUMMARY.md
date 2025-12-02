# Deployment Summary

Quick overview of deploying Kanban Lite to production.

## 📚 Documentation Files

| File | Purpose | When to Use |
|------|---------|-------------|
| **DEPLOYMENT_GUIDE.md** | Complete step-by-step guide | First time deploying |
| **DEPLOY_CHECKLIST.md** | Quick checklist format | Quick reference |
| **DEPLOYMENT_TROUBLESHOOTING.md** | Common issues & fixes | When things go wrong |
| **DEPLOYMENT_ARCHITECTURE.md** | Visual architecture guide | Understanding the system |
| **deploy-commands.sh/.bat** | Automated helper script | Pre-deployment check |

## 🎯 Quick Start (20 Minutes)

### 1. MongoDB Atlas (5 min)
```
1. Sign up at mongodb.com/cloud/atlas
2. Create free M0 cluster
3. Create database user
4. Set network access to 0.0.0.0/0
5. Get connection string
```

**Output:** `mongodb+srv://user:pass@cluster.mongodb.net/kanban-lite?retryWrites=true`

### 2. Backend on Render (10 min)
```
1. Sign up at render.com
2. New Web Service → Connect GitHub
3. Root Directory: backend
4. Add environment variables:
   - MONGO_URI (from step 1)
   - JWT_SECRET (generate: openssl rand -base64 32)
   - NODE_ENV=production
5. Deploy
```

**Output:** `https://your-backend.onrender.com`

### 3. Frontend on Vercel (5 min)
```
1. Sign up at vercel.com
2. Import project from GitHub
3. Root Directory: frontend
4. Add environment variable:
   - REACT_APP_API_URL=https://your-backend.onrender.com/api
5. Deploy
```

**Output:** `https://your-app.vercel.app`

### 4. Configure CORS (2 min)
```
1. Go to Render → Environment
2. Add: CORS_ORIGIN=https://your-app.vercel.app
3. Save (triggers redeploy)
```

## ✅ Verification Steps

After deployment, test these:

1. **Backend Health**
   ```bash
   curl https://your-backend.onrender.com/api/health
   # Should return: {"status":"ok"}
   ```

2. **Frontend Access**
   - Visit your Vercel URL
   - Should see login page

3. **Full Flow**
   - Sign up for account
   - Create a board
   - Add tasks
   - Drag and drop
   - Refresh page (data persists)

## 🔑 Environment Variables

### Backend (Render)
```env
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/kanban-lite?retryWrites=true&w=majority
JWT_SECRET=your-32-character-random-string-here
NODE_ENV=production
CORS_ORIGIN=https://your-app.vercel.app
```

### Frontend (Vercel)
```env
REACT_APP_API_URL=https://your-backend.onrender.com/api
```

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| CORS error | Add CORS_ORIGIN in Render |
| Can't connect | Check REACT_APP_API_URL ends with /api |
| MongoDB error | Verify connection string format |
| Slow response | Normal for Render free tier (cold start) |
| Build fails | Run `npm run build` locally first |

## 💰 Cost Breakdown

| Service | Free Tier | Paid Tier |
|---------|-----------|-----------|
| **MongoDB Atlas** | 512 MB storage | $9/mo (M10) |
| **Render** | 750 hrs/mo, spins down | $7/mo (no spin down) |
| **Vercel** | 100 GB bandwidth | $20/mo (Pro) |
| **Total** | **$0/month** | ~$36/mo (if needed) |

## 📊 Free Tier Limits

**Good for:**
- ✅ Personal projects
- ✅ Demos and portfolios
- ✅ Small teams (<10 users)
- ✅ Development and testing

**Limitations:**
- ⚠️ Backend spins down after 15 min inactivity
- ⚠️ First request takes 10-30 seconds (cold start)
- ⚠️ 512 MB database storage
- ⚠️ Shared resources

## 🚀 Deployment Commands

### Pre-Deployment Check
```bash
# Mac/Linux
bash deploy-commands.sh

# Windows
deploy-commands.bat
```

### Manual Git Setup
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/kanban-lite.git
git push -u origin main
```

### Generate JWT Secret
```bash
# Mac/Linux/Git Bash
openssl rand -base64 32

# Or use online generator
# https://www.random.org/strings/
```

### Test Backend Locally
```bash
cd backend
npm install
npm run dev
# Should see: "MongoDB connected successfully"
```

### Test Frontend Locally
```bash
cd frontend
npm install
npm start
# Should open http://localhost:3000
```

## 📱 Post-Deployment

### Share Your App
```
Frontend: https://your-app.vercel.app
Backend API: https://your-backend.onrender.com/api
```

### Monitor Your App

**Render:**
- Dashboard → Logs (real-time backend logs)
- Dashboard → Metrics (CPU, memory usage)

**Vercel:**
- Dashboard → Analytics (page views, performance)
- Dashboard → Deployments (build logs)

**MongoDB Atlas:**
- Dashboard → Metrics (database operations)
- Dashboard → Browse Collections (view data)

### Update Your App

**Code Changes:**
```bash
git add .
git commit -m "Update feature"
git push
# Auto-deploys to Render and Vercel
```

**Environment Variables:**
- Render: Environment tab → Update → Save (redeploys)
- Vercel: Settings → Environment Variables → Update → Redeploy

## 🎓 Learning Resources

**Render:**
- [Render Docs](https://render.com/docs)
- [Node.js Deployment](https://render.com/docs/deploy-node-express-app)

**Vercel:**
- [Vercel Docs](https://vercel.com/docs)
- [React Deployment](https://vercel.com/docs/frameworks/react)

**MongoDB Atlas:**
- [Atlas Docs](https://docs.atlas.mongodb.com/)
- [Connection Strings](https://docs.mongodb.com/manual/reference/connection-string/)

## 🔄 Workflow

```
Development → Git Push → Auto Deploy → Live
     ↓
Local Testing
     ↓
Commit Changes
     ↓
Push to GitHub
     ↓
Render/Vercel Auto-Deploy
     ↓
Production Live
```

## 🎯 Success Criteria

Your deployment is successful when:

- [ ] Backend health endpoint returns 200
- [ ] Frontend loads without errors
- [ ] Can sign up for new account
- [ ] Can create boards
- [ ] Can add/edit/delete tasks
- [ ] Drag-and-drop works
- [ ] Data persists after refresh
- [ ] Can logout and login
- [ ] No CORS errors in console
- [ ] MongoDB shows data in collections

## 📞 Need Help?

1. **Check logs first:**
   - Render: Service → Logs
   - Vercel: Deployment → Function Logs
   - Browser: DevTools → Console

2. **Review documentation:**
   - DEPLOYMENT_GUIDE.md (detailed steps)
   - DEPLOYMENT_TROUBLESHOOTING.md (common issues)

3. **Verify environment variables:**
   - All variables set correctly
   - No typos in names or values
   - Redeployed after changes

4. **Test components individually:**
   - Backend health endpoint
   - MongoDB connection
   - Frontend build locally
   - API calls with curl

## 🎉 You're Done!

Your Kanban Lite app is now:
- ✅ Deployed to production
- ✅ Accessible worldwide
- ✅ Running on free tier
- ✅ Auto-deploying from Git
- ✅ Secured with HTTPS
- ✅ Ready for users

**Next Steps:**
- Add custom domain (optional)
- Set up monitoring/analytics
- Share with users
- Build more features
- Scale when needed

---

**Quick Links:**
- [Full Deployment Guide](DEPLOYMENT_GUIDE.md)
- [Deployment Checklist](DEPLOY_CHECKLIST.md)
- [Troubleshooting Guide](DEPLOYMENT_TROUBLESHOOTING.md)
- [Architecture Overview](DEPLOYMENT_ARCHITECTURE.md)
