# Deploy to Vercel (Recommended)

## Why Vercel?
- ✅ Free tier with generous limits
- ✅ Automatic deployments from GitHub
- ✅ Built-in CI/CD
- ✅ Custom domains
- ✅ Environment variables support
- ✅ Serverless functions for API

## Frontend Deployment:

### Method 1: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (run from your project root)
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (your account)
# - Link to existing project? No
# - Project name? (your-project-name)
# - Directory? ./
# - Override settings? No
```

### Method 2: GitHub Integration (Recommended)
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: Vite
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add Environment Variables if needed
7. Deploy!

## Backend Deployment (Serverless Functions):

### Create API routes in Vercel
Create `api/` folder in your project root:

```
your-project/
├── api/
│   ├── auth.js
│   ├── users.js
│   └── dashboard.js
├── src/
└── package.json
```

### Example API function (`api/users.js`):
```javascript
export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json({ message: 'Hello from Vercel!' });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
```

## Environment Variables:
1. In Vercel dashboard → Project → Settings → Environment Variables
2. Add your variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`

## Custom Domain (Optional):
1. Vercel dashboard → Project → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
