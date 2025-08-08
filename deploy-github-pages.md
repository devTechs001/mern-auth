# Deploy React App to GitHub Pages

## Prerequisites
- Your code should be in a GitHub repository
- Install gh-pages package

## Steps:

### 1. Install gh-pages
```bash
npm install --save-dev gh-pages
```

### 2. Update package.json
Add these lines to your package.json:

```json
{
  "homepage": "https://yourusername.github.io/your-repo-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### 3. Update Vite config for GitHub Pages
Create/update `vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // Replace with your actual repo name
  build: {
    outDir: 'dist'
  }
})
```

### 4. Deploy
```bash
npm run deploy
```

### 5. Enable GitHub Pages
1. Go to your GitHub repository
2. Settings → Pages
3. Source: Deploy from a branch
4. Branch: gh-pages
5. Folder: / (root)

## ⚠️ Limitations:
- Static files only (no backend)
- Need to use external APIs for backend functionality
- Environment variables need special handling
