# Deploy to Render

## Why Render?
- ✅ Generous free tier
- ✅ PostgreSQL/MongoDB support
- ✅ Static sites + web services
- ✅ Auto-deploy from GitHub
- ✅ Custom domains
- ✅ SSL certificates

## Backend Deployment:

### 1. Prepare your backend
Update your server.js to use environment PORT:
```javascript
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

### 2. Deploy Backend
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. "New" → "Web Service"
4. Connect repository
5. Configure:
   - Name: your-app-backend
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free

### 3. Add Environment Variables
- `MONGODB_URI`
- `JWT_SECRET`
- `NODE_ENV=production`

### 4. Deploy Frontend
1. "New" → "Static Site"
2. Connect same repository
3. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`

## Database Options:

### Option 1: MongoDB Atlas (Recommended)
1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create free cluster
3. Get connection string
4. Add to Render environment variables

### Option 2: Render PostgreSQL
1. In Render dashboard → "New" → "PostgreSQL"
2. Create database
3. Update your backend to use PostgreSQL instead of MongoDB

## Custom Domain:
1. Render dashboard → Settings → Custom Domains
2. Add your domain
3. Update DNS records
