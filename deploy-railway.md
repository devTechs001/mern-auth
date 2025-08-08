# Deploy Full-Stack App to Railway

## Why Railway?
- ✅ Free $5/month credit
- ✅ Supports Node.js + MongoDB
- ✅ GitHub integration
- ✅ Environment variables
- ✅ Custom domains
- ✅ Database hosting

## Steps:

### 1. Prepare your backend
Create `railway.json` in your backend folder:
```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

### 2. Update package.json
Make sure your backend package.json has:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

### 3. Deploy Backend
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Choose the backend folder if it's in a subdirectory
6. Add environment variables:
   - `MONGODB_URI` (Railway provides free MongoDB)
   - `JWT_SECRET`
   - `PORT` (Railway sets this automatically)
   - `NODE_ENV=production`

### 4. Deploy Frontend
1. Create new Railway project for frontend
2. Select same repository
3. Set root directory to frontend folder
4. Build command: `npm run build`
5. Start command: `npm run preview` or use static hosting

### 5. Connect Database
1. In Railway dashboard → Add service → Database → MongoDB
2. Copy connection string to `MONGODB_URI`

## Alternative: Deploy both together
Create this structure:
```
your-project/
├── client/          (React app)
├── server/          (Node.js backend)
├── package.json     (root package.json)
└── railway.json
```

Root package.json:
```json
{
  "scripts": {
    "build": "cd client && npm install && npm run build",
    "start": "cd server && npm start",
    "dev": "concurrently \"cd server && npm run dev\" \"cd client && npm run dev\""
  }
}
```
