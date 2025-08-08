# 🚀 Quick Deploy Guide

## 🎯 Fastest Way to Deploy (5 minutes)

### Option 1: Vercel + Railway (Recommended)

#### Step 1: Deploy Backend to Railway
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Select your repository → Choose `backend` folder
5. Add environment variables:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/authflow
   JWT_SECRET=your-super-secret-key-here
   NODE_ENV=production
   CORS_ORIGIN=https://your-app.vercel.app
   ```
6. Deploy! 🚀

#### Step 2: Deploy Frontend to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. "New Project" → Import your repository
4. Configure:
   - Framework: Vite
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add environment variable:
   ```
   VITE_API_URL=https://your-backend.railway.app/api
   ```
6. Deploy! 🚀

### Option 2: Netlify + Render (Free Alternative)

#### Step 1: Deploy Backend to Render
1. Go to [render.com](https://render.com)
2. "New" → "Web Service"
3. Connect GitHub repository
4. Configure:
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add environment variables (same as above)

#### Step 2: Deploy Frontend to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop your `dist` folder OR connect GitHub
3. If using GitHub:
   - Build Command: `npm run build`
   - Publish Directory: `dist`

## 🗄️ Database Setup (MongoDB Atlas)

1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create free account
3. "Build a Database" → "Free Shared"
4. Choose region closest to your users
5. Create cluster
6. "Database Access" → Add user
7. "Network Access" → Add IP (0.0.0.0/0 for all)
8. "Connect" → "Connect your application"
9. Copy connection string
10. Replace `<password>` with your database user password

## ⚡ One-Click Deploy Buttons

### Deploy to Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/mern-stack)

### Deploy to Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/mern-stack)

### Deploy to Railway
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template?template=https://github.com/yourusername/mern-stack)

## 🔧 Environment Variables Checklist

### Frontend (.env):
- [ ] `VITE_API_URL=https://your-backend-url.com/api`

### Backend (.env or config.env):
- [ ] `MONGODB_URI=mongodb+srv://...`
- [ ] `JWT_SECRET=your-secret-key`
- [ ] `NODE_ENV=production`
- [ ] `CORS_ORIGIN=https://your-frontend-url.com`

## 🎉 That's it!

Your AuthFlow app should now be live! 

### Test your deployment:
1. Visit your frontend URL
2. Try registering a new account
3. Login and test all features
4. Check browser console for any errors

### Need help?
- Check the detailed guides in the deployment files
- Ensure all environment variables are set correctly
- Check the health endpoint: `https://your-backend-url.com/health`
