# Deployment Troubleshooting Guide

Common issues and solutions when deploying Kanban Lite.

---

## 🔴 Backend Issues

### Issue: "Cannot connect to MongoDB"

**Symptoms:**
- Render logs show: "MongoDB connection error"
- Backend won't start

**Solutions:**

1. **Check connection string format:**
   ```
   ✅ mongodb+srv://user:pass@cluster.mongodb.net/kanban-lite?retryWrites=true
   ❌ mongodb+srv://user:<password>@cluster.mongodb.net/
   ❌ mongodb+srv://user:pass@cluster.mongodb.net/?retryWrites=true (missing DB name)
   ```

2. **Verify password:**
   - No special characters that need URL encoding
   - Or URL encode special chars: `p@ss` → `p%40ss`

3. **Check MongoDB Atlas:**
   - Network Access → 0.0.0.0/0 is added
   - Database Access → User exists with correct password
   - Cluster is running (not paused)

4. **Wait time:**
   - New clusters take 3-5 minutes to be ready
   - Try redeploying after waiting

### Issue: "JWT_SECRET not defined"

**Symptoms:**
- Login/signup fails
- Logs show: "JWT_SECRET is not defined"

**Solutions:**

1. **Add environment variable in Render:**
   - Go to Environment tab
   - Add: `JWT_SECRET = your-random-32-char-string`
   - Click "Save Changes"

2. **Generate secure secret:**
   ```bash
   openssl rand -base64 32
   ```

3. **Verify it's set:**
   - Check Environment tab shows the variable
   - Redeploy if needed

### Issue: "Port already in use"

**Symptoms:**
- Backend won't start locally
- Error: "EADDRINUSE"

**Solutions:**

1. **Kill process on port 5000:**
   ```bash
   # Mac/Linux
   lsof -ti:5000 | xargs kill -9
   
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   ```

2. **Use different port:**
   - Change PORT in .env to 5001

### Issue: "CORS errors"

**Symptoms:**
- Frontend can't connect to backend
- Browser console: "CORS policy blocked"

**Solutions:**

1. **Add CORS_ORIGIN in Render:**
   ```
   CORS_ORIGIN = https://your-app.vercel.app
   ```

2. **Check backend code:**
   ```javascript
   app.use(cors({
     origin: process.env.CORS_ORIGIN || '*',
     credentials: true
   }));
   ```

3. **Verify frontend URL:**
   - Must match exactly (no trailing slash)
   - Use actual Vercel URL

### Issue: "Service keeps spinning down"

**Symptoms:**
- First request takes 30+ seconds
- Service is slow to respond

**Solutions:**

1. **This is normal for Render free tier:**
   - Services spin down after 15 min inactivity
   - First request wakes it up (10-30 seconds)

2. **Upgrade options:**
   - Render Starter: $7/month (no spin down)
   - Or use a ping service to keep alive

3. **Workaround:**
   - Use a cron job to ping every 14 minutes
   - Services like UptimeRobot (free)

---

## 🔵 Frontend Issues

### Issue: "Cannot connect to backend"

**Symptoms:**
- Login/signup fails
- Network errors in console
- "Failed to fetch"

**Solutions:**

1. **Check REACT_APP_API_URL:**
   ```
   ✅ https://your-backend.onrender.com/api
   ❌ https://your-backend.onrender.com (missing /api)
   ❌ http://localhost:5000/api (wrong URL)
   ```

2. **Verify in Vercel:**
   - Settings → Environment Variables
   - Check REACT_APP_API_URL is set
   - Must include `/api` at the end

3. **Redeploy after changing env vars:**
   - Deployments tab → Click "..." → Redeploy

4. **Test backend directly:**
   ```bash
   curl https://your-backend.onrender.com/api/health
   # Should return: {"status":"ok"}
   ```

### Issue: "Environment variable not working"

**Symptoms:**
- Frontend uses localhost instead of production URL
- API calls fail

**Solutions:**

1. **Environment variables must start with REACT_APP_:**
   ```
   ✅ REACT_APP_API_URL
   ❌ API_URL
   ❌ VITE_API_URL
   ```

2. **Redeploy after adding:**
   - Changes require rebuild
   - Go to Deployments → Redeploy

3. **Check in build logs:**
   - Should see: "Using REACT_APP_API_URL"

### Issue: "Build fails on Vercel"

**Symptoms:**
- Deployment fails
- Build errors in logs

**Solutions:**

1. **Check build locally:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Common issues:**
   - Missing dependencies: `npm install`
   - TypeScript errors: Fix or add `// @ts-ignore`
   - ESLint errors: Fix or disable in package.json

3. **Verify package.json:**
   ```json
   {
     "scripts": {
       "build": "react-scripts build"
     }
   }
   ```

4. **Check Node version:**
   - Vercel uses Node 18 by default
   - Add `.nvmrc` if you need specific version

### Issue: "Page not found after refresh"

**Symptoms:**
- Routes work when clicking links
- Direct URL or refresh shows 404

**Solutions:**

1. **This shouldn't happen with Vercel + CRA:**
   - Vercel auto-configures SPA routing

2. **If it does happen:**
   - Add `vercel.json` in frontend:
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```

---

## 🟡 Database Issues

### Issue: "Data not persisting"

**Symptoms:**
- Tasks disappear after refresh
- Boards don't save

**Solutions:**

1. **Check MongoDB connection:**
   - Verify backend logs show "MongoDB connected"
   - Test with MongoDB Compass

2. **Check browser console:**
   - Look for API errors
   - Verify requests are successful (200 status)

3. **Check JWT token:**
   - Application tab → Local Storage
   - Should have `token` key
   - Try logout and login again

4. **Verify database name:**
   - Connection string should include `/kanban-lite`
   - Check MongoDB Atlas → Browse Collections

### Issue: "Duplicate key error"

**Symptoms:**
- Can't create user with same email
- Error: "E11000 duplicate key error"

**Solutions:**

1. **This is expected behavior:**
   - Email must be unique
   - Use different email

2. **If you need to reset:**
   - MongoDB Atlas → Browse Collections
   - Delete user from `users` collection

### Issue: "Slow database queries"

**Symptoms:**
- App is slow
- Long loading times

**Solutions:**

1. **Check indexes:**
   - Task model should have compound index
   - MongoDB Atlas → Collections → Indexes

2. **Free tier limitations:**
   - Shared resources
   - Limited RAM
   - Consider upgrading if needed

3. **Optimize queries:**
   - Use `.select()` to limit fields
   - Add pagination for large datasets

---

## 🟢 Authentication Issues

### Issue: "Token expired"

**Symptoms:**
- Logged out automatically
- "Invalid token" errors

**Solutions:**

1. **JWT expires after 7 days:**
   - This is normal
   - User needs to login again

2. **Change expiration:**
   ```javascript
   // In backend/src/routes/auth.js
   jwt.sign({ userId }, JWT_SECRET, { expiresIn: '30d' })
   ```

3. **Clear localStorage:**
   - Application tab → Local Storage → Clear
   - Login again

### Issue: "Can't login after signup"

**Symptoms:**
- Signup works
- Login fails with same credentials

**Solutions:**

1. **Check password hashing:**
   - Verify bcrypt is installed
   - Check rounds: `bcrypt.hash(password, 10)`

2. **Check database:**
   - MongoDB Atlas → Browse Collections
   - Verify user was created
   - Check passwordHash field exists

3. **Test with new account:**
   - Try different email
   - Check if issue persists

### Issue: "Unauthorized errors"

**Symptoms:**
- Can't access boards/tasks
- 401 errors in console

**Solutions:**

1. **Check JWT token:**
   - Local Storage should have token
   - Token should be valid (not expired)

2. **Check auth middleware:**
   - Verify Authorization header is sent
   - Check Network tab → Headers

3. **Verify JWT_SECRET:**
   - Must be same for signup and login
   - Check Render environment variables

---

## 🔧 General Debugging

### Check Backend Logs (Render)

1. Go to Render dashboard
2. Click your service
3. Click "Logs" tab
4. Look for errors in red

### Check Frontend Console (Browser)

1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for errors in red
4. Check Network tab for failed requests

### Check Environment Variables

**Render:**
1. Service → Environment tab
2. Verify all variables are set
3. No typos in names

**Vercel:**
1. Project → Settings → Environment Variables
2. Verify REACT_APP_API_URL
3. Check for typos

### Test API Endpoints

```bash
# Health check
curl https://your-backend.onrender.com/api/health

# Signup
curl -X POST https://your-backend.onrender.com/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"test123"}'

# Login
curl -X POST https://your-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

### Clear Everything and Start Fresh

**Frontend:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

**Backend:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Browser:**
- Clear cache and cookies
- Clear Local Storage
- Hard refresh (Ctrl+Shift+R)

---

## 📞 Still Having Issues?

### Check These Resources:

1. **Render Status:** https://status.render.com/
2. **Vercel Status:** https://www.vercel-status.com/
3. **MongoDB Atlas Status:** https://status.cloud.mongodb.com/

### Common Mistakes:

- ❌ Forgot to add `/api` to REACT_APP_API_URL
- ❌ CORS_ORIGIN doesn't match frontend URL
- ❌ MongoDB connection string missing database name
- ❌ JWT_SECRET not set or different between deploys
- ❌ Didn't redeploy after changing environment variables
- ❌ Using `http://` instead of `https://`
- ❌ Trailing slash in URLs

### Debug Checklist:

- [ ] Backend health endpoint works
- [ ] MongoDB connection successful
- [ ] All environment variables set
- [ ] CORS configured correctly
- [ ] Frontend can reach backend
- [ ] JWT token in localStorage
- [ ] Browser console shows no errors
- [ ] Network tab shows successful requests

---

## 💡 Pro Tips

1. **Always check logs first** - Most issues show up in logs
2. **Test locally before deploying** - Ensure it works on your machine
3. **Use environment variables** - Never hardcode URLs or secrets
4. **Redeploy after env changes** - Changes don't apply automatically
5. **Wait for Render cold start** - First request can take 30 seconds
6. **Check MongoDB Atlas dashboard** - Verify data is being saved
7. **Use browser DevTools** - Network tab shows all API calls
8. **Test with curl** - Isolate frontend vs backend issues

---

## 🎯 Quick Fixes

| Problem | Quick Fix |
|---------|-----------|
| CORS error | Add CORS_ORIGIN in Render |
| Can't connect | Check REACT_APP_API_URL ends with /api |
| MongoDB error | Verify connection string and network access |
| Token invalid | Clear localStorage and login again |
| Slow response | Normal for Render free tier (cold start) |
| Build fails | Run `npm run build` locally first |
| 404 on refresh | Vercel should handle this automatically |
| Data not saving | Check MongoDB Atlas → Browse Collections |

---

Need more help? Check the main DEPLOYMENT_GUIDE.md for detailed instructions!
