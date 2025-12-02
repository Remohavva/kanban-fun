#!/bin/bash

# Kanban Lite - Deployment Helper Script
# This script helps you prepare for deployment

echo "🚀 Kanban Lite Deployment Helper"
echo "=================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit - Kanban Lite MVP"
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

echo ""
echo "📋 Pre-Deployment Checklist:"
echo ""

# Check if .env files exist
if [ -f backend/.env ]; then
    echo "⚠️  backend/.env exists - make sure it's in .gitignore"
else
    echo "✅ No backend/.env file (good for deployment)"
fi

if [ -f frontend/.env ]; then
    echo "⚠️  frontend/.env exists - make sure it's in .gitignore"
else
    echo "✅ No frontend/.env file (good for deployment)"
fi

# Check .gitignore
if [ -f .gitignore ]; then
    if grep -q ".env" .gitignore; then
        echo "✅ .env files are in .gitignore"
    else
        echo "⚠️  Add .env to .gitignore!"
    fi
else
    echo "⚠️  No .gitignore file found!"
fi

echo ""
echo "🔧 Testing local setup..."
echo ""

# Check if node_modules exist
if [ -d backend/node_modules ]; then
    echo "✅ Backend dependencies installed"
else
    echo "❌ Backend dependencies missing - run: cd backend && npm install"
fi

if [ -d frontend/node_modules ]; then
    echo "✅ Frontend dependencies installed"
else
    echo "❌ Frontend dependencies missing - run: cd frontend && npm install"
fi

echo ""
echo "📝 Next Steps:"
echo ""
echo "1. MongoDB Atlas Setup:"
echo "   - Go to: https://www.mongodb.com/cloud/atlas/register"
echo "   - Create free cluster"
echo "   - Get connection string"
echo ""
echo "2. Backend Deployment (Render):"
echo "   - Go to: https://render.com"
echo "   - Create Web Service"
echo "   - Root Directory: backend"
echo "   - Add environment variables:"
echo "     * MONGO_URI"
echo "     * JWT_SECRET (generate with: openssl rand -base64 32)"
echo "     * NODE_ENV=production"
echo ""
echo "3. Frontend Deployment (Vercel):"
echo "   - Go to: https://vercel.com"
echo "   - Import project"
echo "   - Root Directory: frontend"
echo "   - Add environment variable:"
echo "     * REACT_APP_API_URL=https://your-backend.onrender.com/api"
echo ""
echo "4. Configure CORS:"
echo "   - Add CORS_ORIGIN in Render"
echo "   - Value: https://your-app.vercel.app"
echo ""
echo "📚 For detailed instructions, see:"
echo "   - DEPLOYMENT_GUIDE.md (full guide)"
echo "   - DEPLOY_CHECKLIST.md (quick checklist)"
echo "   - DEPLOYMENT_TROUBLESHOOTING.md (if issues)"
echo ""
echo "🎉 Good luck with your deployment!"
