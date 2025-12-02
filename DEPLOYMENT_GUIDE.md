# Deployment Guide - Kanban Lite

This guide will walk you through deploying Kanban Lite to production using free hosting services.

## 🎯 Deployment Stack

- **Database**: MongoDB Atlas (Free Tier)
- **Backend**: Render.com (Free Tier)
- **Frontend**: Vercel (Free Tier)

Total Cost: **$0/month** 🎉

---

## Part 1: MongoDB Atlas Setup (5 minutes)

### 1.1 Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account
3. Choose "Shared" (Free tier)
4. Select your preferred cloud provider and region
5. Click "Create Cluster" (takes 3-5 minutes)

### 1.2 Configure Database Access

1. In Atlas dashboard, click **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Username: `kanban-admin` (or your choice)
5. Click **"Autogenerate Secure Password"** and **SAVE IT**
6. Database User Privileges: **"Read and write to any database"**
7. Click **"Add User"**

### 1.3 Configure Network Access

1. Click **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - ⚠️ For production, restrict to specific IPs
4. Click **"Confirm"**

### 1.4 Get Connection String

1. Click **"Database"** (left sidebar)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://kanban-admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password
6. Add database name: `mongodb+srv://...mongodb.net/kanban-lite?retryWrites=true&w=majority`

**Save this connection string - you'll need it for backend deployment!**

---

## Part 2: Backend Deployment on Render (10 minutes)

### 2.1 Prepare Backend for Deployment

First, ensure your backend has the correct configuration:

**Check `backend/src/index.js`:**
```javascript
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

**Check `backend/package.json`:**
```json
{
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js"
  }
}
```

### 2.2 Create Render Account

1. Go to [Render.com](https://render.com/)
2. Sign up with GitHub (recommended)
3. Authorize Render to access your repositories

### 2.3 Push Code to GitHub

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit - Kanban Lite"

# Create new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/kanban-lite.git
git branch -M main
git push -u origin main
```

### 2.4 Create Web Service on Render

1. In Render dashboard, click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Configure the service:

**Basic Settings:**
- **Name**: `kanban-lite-backend` (or your choice)
- **Region**: Choose closest to you
- **Branch**: `main`
- **Root Directory**: `backend`
- **Runtime**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`

**Instance Type:**
- Select **"Free"** tier

4. Click **"Advanced"** to add environment variables

### 2.5 Add Environment Variables

Click **"Add Environment Variable"** for each:

| Key | Value |
|-----|-------|
| `MONGO_URI` | Your MongoDB connection string from Part 1 |
| `JWT_SECRET` | Generate a secure random string (see below) |
| `NODE_ENV` | `production` |
| `PORT` | `10000` (Render default, auto-set) |

**Generate JWT_SECRET:**
```bash
# On Mac/Linux/Git Bash:
openssl rand -base64 32

# Or use this online: https://www.random.org/strings/
# Generate 1 string, 32 characters, alphanumeric
```

5. Click **"Create Web Service"**

### 2.6 Wait for Deployment

- Render will build and deploy your backend (3-5 minutes)
- Watch the logs for "MongoDB connected successfully"
- Once deployed, you'll get a URL like: `https://kanban-lite-backend.onrender.com`

**Save this URL - you'll need it for frontend deployment!**

### 2.7 Test Backend

```bash
# Test health endpoint
curl https://your-backend-url.onrender.com/api/health

# Should return: {"status":"ok"}
```

---

## Part 3: Frontend Deployment on Vercel (5 minutes)

### 3.1 Prepare Frontend for Deployment

**Check `frontend/package.json`:**
```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  }
}
```

### 3.2 Create Vercel Account

1. Go to [Vercel.com](https://vercel.com/)
2. Sign up with GitHub (recommended)
3. Authorize Vercel to access your repositories

### 3.3 Deploy Frontend

1. In Vercel dashboard, click **"Add New..."** → **"Project"**
2. Import your GitHub repository
3. Configure the project:

**Framework Preset:**
- Vercel should auto-detect: **"Create React App"**

**Root Directory:**
- Set to: `frontend`

**Build Settings:**
- Build Command: `npm run build` (auto-detected)
- Output Directory: `build` (auto-detected)

**Environment Variables:**
Click **"Add"** and enter:

| Key | Value |
|-----|-------|
| `REACT_APP_API_URL` | `https://your-backend-url.onrender.com/api` |

⚠️ **Important**: Use your actual Render backend URL from Part 2!

4. Click **"Deploy"**

### 3.4 Wait for Deployment

- Vercel will build and deploy (2-3 minutes)
- Once complete, you'll get a URL like: `https://kanban-lite-xyz.vercel.app`

---

## Part 4: Configure CORS (Important!)

Your backend needs to allow requests from your Vercel frontend.

### 4.1 Update Backend CORS

**Option A: Update in Render Dashboard**

1. Go to your Render service
2. Click **"Environment"**
3. Add new environment variable:
   - Key: `CORS_ORIGIN`
   - Value: `https://your-vercel-app.vercel.app`
4. Click **"Save Changes"** (triggers redeploy)

**Option B: Update Code**

Edit `backend/src/index.js`:

```javascript
const cors = require('cors');

// Replace this:
app.use(cors());

// With this:
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
```

Then add `CORS_ORIGIN` environment variable in Render.

---

## Part 5: Test Your Deployment 🎉

### 5.1 Test the Application

1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Sign up for a new account
3. Create a board
4. Add tasks
5. Test drag-and-drop
6. Refresh the page (data should persist)
7. Logout and login (data should still be there)

### 5.2 Troubleshooting

**Frontend can't connect to backend:**
- Check `REACT_APP_API_URL` in Vercel environment variables
- Ensure it ends with `/api` (e.g., `https://backend.onrender.com/api`)
- Check CORS configuration in backend
- Redeploy frontend after changing env vars

**Backend errors:**
- Check Render logs for errors
- Verify `MONGO_URI` is correct
- Ensure MongoDB Atlas allows all IPs (0.0.0.0/0)
- Check `JWT_SECRET` is set

**MongoDB connection fails:**
- Verify connection string has correct password
- Check database name is included in URI
- Ensure Network Access allows 0.0.0.0/0

**Tasks not saving:**
- Check browser console for errors
- Verify backend URL is correct
- Test backend health endpoint
- Check MongoDB Atlas for data

---

## Part 6: Custom Domain (Optional)

### 6.1 Add Custom Domain to Vercel

1. In Vercel project settings, go to **"Domains"**
2. Add your domain (e.g., `kanban.yourdomain.com`)
3. Follow DNS configuration instructions
4. Update `CORS_ORIGIN` in Render to match new domain

### 6.2 Add Custom Domain to Render

1. In Render service settings, go to **"Custom Domains"**
2. Add your domain (e.g., `api.yourdomain.com`)
3. Follow DNS configuration instructions
4. Update `REACT_APP_API_URL` in Vercel

---

## 📊 Deployment Checklist

### Pre-Deployment
- [ ] Code pushed to GitHub
- [ ] `.env` files NOT committed (check .gitignore)
- [ ] MongoDB Atlas cluster created
- [ ] Database user created with password
- [ ] Network access configured (0.0.0.0/0)
- [ ] Connection string saved

### Backend Deployment
- [ ] Render account created
- [ ] Web service created
- [ ] Root directory set to `backend`
- [ ] Environment variables added:
  - [ ] MONGO_URI
  - [ ] JWT_SECRET
  - [ ] NODE_ENV=production
- [ ] Deployment successful
- [ ] Health endpoint working
- [ ] Backend URL saved

### Frontend Deployment
- [ ] Vercel account created
- [ ] Project imported from GitHub
- [ ] Root directory set to `frontend`
- [ ] Environment variable added:
  - [ ] REACT_APP_API_URL (with /api)
- [ ] Deployment successful
- [ ] Can access frontend URL

### Post-Deployment
- [ ] CORS configured in backend
- [ ] Can sign up for account
- [ ] Can create boards
- [ ] Can add/edit/delete tasks
- [ ] Drag-and-drop works
- [ ] Data persists after refresh
- [ ] Can logout and login

---

## 🔧 Maintenance

### Update Backend

```bash
# Make changes to backend code
git add backend/
git commit -m "Update backend"
git push

# Render auto-deploys on push
```

### Update Frontend

```bash
# Make changes to frontend code
git add frontend/
git commit -m "Update frontend"
git push

# Vercel auto-deploys on push
```

### Update Environment Variables

**Render:**
1. Go to service → Environment
2. Update variables
3. Click "Save Changes" (triggers redeploy)

**Vercel:**
1. Go to project → Settings → Environment Variables
2. Update variables
3. Redeploy from Deployments tab

### View Logs

**Render:**
- Click on your service → Logs tab
- Real-time logs of backend

**Vercel:**
- Click on deployment → View Function Logs
- Build logs and runtime logs

---

## 💰 Free Tier Limits

### MongoDB Atlas (Free)
- 512 MB storage
- Shared RAM
- No backup
- Good for: Small projects, testing

### Render (Free)
- 750 hours/month
- Spins down after 15 min inactivity
- Slow cold starts (10-30 seconds)
- Good for: Personal projects, demos

### Vercel (Free)
- 100 GB bandwidth/month
- Unlimited deployments
- Fast CDN
- Good for: Most projects

---

## 🚀 Upgrade Options

When you outgrow free tier:

**MongoDB Atlas:**
- Dedicated clusters from $9/month
- Automated backups
- Better performance

**Render:**
- Starter: $7/month (no spin down)
- Standard: $25/month (more resources)

**Vercel:**
- Pro: $20/month (more bandwidth)
- Team features

---

## 📞 Support

**Issues with deployment?**

1. Check logs in Render/Vercel
2. Verify environment variables
3. Test backend health endpoint
4. Check MongoDB Atlas connection
5. Review browser console errors

**Common Issues:**

- **Render service sleeping**: First request takes 30s (free tier)
- **CORS errors**: Check CORS_ORIGIN matches frontend URL
- **MongoDB connection**: Verify connection string and network access
- **Environment variables**: Must redeploy after changes

---

## 🎉 Success!

Your Kanban Lite app is now live and accessible worldwide!

**Share your deployment:**
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-backend.onrender.com`

**Next steps:**
- Add custom domain
- Set up monitoring
- Add analytics
- Implement additional features
- Share with users!

---

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Express Production Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)
- [React Deployment](https://create-react-app.dev/docs/deployment/)
