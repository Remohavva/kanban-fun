@echo off
REM Kanban Lite - Deployment Helper Script (Windows)
REM This script helps you prepare for deployment

echo.
echo ================================
echo Kanban Lite Deployment Helper
echo ================================
echo.

REM Check if git is initialized
if not exist .git (
    echo Initializing Git repository...
    git init
    git add .
    git commit -m "Initial commit - Kanban Lite MVP"
    echo Git initialized
) else (
    echo Git already initialized
)

echo.
echo Pre-Deployment Checklist:
echo.

REM Check if .env files exist
if exist backend\.env (
    echo WARNING: backend\.env exists - make sure it's in .gitignore
) else (
    echo OK: No backend\.env file
)

if exist frontend\.env (
    echo WARNING: frontend\.env exists - make sure it's in .gitignore
) else (
    echo OK: No frontend\.env file
)

REM Check .gitignore
if exist .gitignore (
    findstr /C:".env" .gitignore >nul
    if %errorlevel% equ 0 (
        echo OK: .env files are in .gitignore
    ) else (
        echo WARNING: Add .env to .gitignore!
    )
) else (
    echo WARNING: No .gitignore file found!
)

echo.
echo Testing local setup...
echo.

REM Check if node_modules exist
if exist backend\node_modules (
    echo OK: Backend dependencies installed
) else (
    echo ERROR: Backend dependencies missing - run: cd backend ^&^& npm install
)

if exist frontend\node_modules (
    echo OK: Frontend dependencies installed
) else (
    echo ERROR: Frontend dependencies missing - run: cd frontend ^&^& npm install
)

echo.
echo ================================
echo Next Steps:
echo ================================
echo.
echo 1. MongoDB Atlas Setup:
echo    - Go to: https://www.mongodb.com/cloud/atlas/register
echo    - Create free cluster
echo    - Get connection string
echo.
echo 2. Backend Deployment (Render):
echo    - Go to: https://render.com
echo    - Create Web Service
echo    - Root Directory: backend
echo    - Add environment variables:
echo      * MONGO_URI
echo      * JWT_SECRET
echo      * NODE_ENV=production
echo.
echo 3. Frontend Deployment (Vercel):
echo    - Go to: https://vercel.com
echo    - Import project
echo    - Root Directory: frontend
echo    - Add environment variable:
echo      * REACT_APP_API_URL=https://your-backend.onrender.com/api
echo.
echo 4. Configure CORS:
echo    - Add CORS_ORIGIN in Render
echo    - Value: https://your-app.vercel.app
echo.
echo For detailed instructions, see:
echo    - DEPLOYMENT_GUIDE.md
echo    - DEPLOY_CHECKLIST.md
echo    - DEPLOYMENT_TROUBLESHOOTING.md
echo.
echo Good luck with your deployment!
echo.
pause
