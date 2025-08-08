# Deploy to Netlify

## Why Netlify?
- ✅ Free tier with 100GB bandwidth
- ✅ Drag & drop deployment
- ✅ GitHub integration
- ✅ Serverless functions
- ✅ Form handling
- ✅ Split testing

## Frontend Deployment:

### Method 1: Drag & Drop
1. Build your app: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist` folder to the deploy area
4. Done!

### Method 2: GitHub Integration (Recommended)
1. Sign up at [netlify.com](https://netlify.com)
2. "New site from Git"
3. Connect GitHub and select repository
4. Configure:
   - Branch: main
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy!

## Backend with Netlify Functions:

### Create functions directory:
```
your-project/
├── netlify/
│   └── functions/
│       ├── auth.js
│       ├── users.js
│       └── dashboard.js
├── src/
└── package.json
```

### Example function (`netlify/functions/users.js`):
```javascript
exports.handler = async (event, context) => {
  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Hello from Netlify!' })
    };
  }
  
  return {
    statusCode: 405,
    body: JSON.stringify({ message: 'Method not allowed' })
  };
};
```

### Configure netlify.toml:
```toml
[build]
  functions = "netlify/functions"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Environment Variables:
1. Netlify dashboard → Site settings → Environment variables
2. Add your variables
