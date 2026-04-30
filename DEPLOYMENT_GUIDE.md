# Deployment Guide

This guide will help you deploy your MERN blog application to production.

## Table of Contents
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Database Setup](#database-setup)
- [Environment Variables](#environment-variables)
- [SSL Certificate](#ssl-certificate)
- [Post-Deployment](#post-deployment)

---

## Backend Deployment

### Option 1: Render (Recommended - Free Tier Available)

1. **Create Render Account**
   - Go to [Render](https://render.com/)
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repository

3. **Configure Service**
   ```
   Name: blog-backend
   Environment: Node
   Region: Choose nearest to your users
   Branch: main
   Root Directory: backend
   Build Command: npm install
   Start Command: npm start
   ```

4. **Add Environment Variables**
   ```
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_production_secret_key
   PORT=5000
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Note your backend URL: `https://your-app.onrender.com`

### Option 2: Railway

1. **Create Railway Account**
   - Go to [Railway](https://railway.app/)
   - Sign up with GitHub

2. **New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure**
   - Set root directory: `backend`
   - Add environment variables (same as above)

4. **Deploy**
   - Railway will auto-deploy
   - Note your backend URL

### Option 3: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   cd backend
   heroku create your-blog-backend
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_secret
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

---

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Create Vercel Account**
   - Go to [Vercel](https://vercel.com/)
   - Sign up with GitHub

2. **Import Project**
   - Click "Add New Project"
   - Import your GitHub repository
   - Framework Preset: Vite
   - Root Directory: `frontend`

3. **Configure Build Settings**
   ```
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

4. **Environment Variables**
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```

5. **Deploy**
   - Click "Deploy"
   - Your app will be live at: `https://your-app.vercel.app`

### Option 2: Netlify

1. **Create Netlify Account**
   - Go to [Netlify](https://www.netlify.com/)
   - Sign up with GitHub

2. **New Site from Git**
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub
   - Select your repository

3. **Build Settings**
   ```
   Base directory: frontend
   Build command: npm run build
   Publish directory: frontend/dist
   ```

4. **Environment Variables**
   - Go to Site settings → Environment variables
   - Add: `VITE_API_URL=https://your-backend-url.onrender.com/api`

5. **Deploy**
   - Click "Deploy site"
   - Your app will be live at: `https://your-app.netlify.app`

### Option 3: GitHub Pages (Static Export)

**Note:** Requires modifications to handle client-side routing.

1. **Install gh-pages**
   ```bash
   cd frontend
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/your-repo-name",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

---

## Database Setup (MongoDB Atlas)

1. **Production Cluster**
   - Create a dedicated production cluster
   - Use M2 or higher for production (not free tier)
   - Enable backup

2. **Security**
   - Create a strong database user password
   - Whitelist only necessary IP addresses
   - Enable authentication

3. **Connection String**
   - Get connection string from Atlas
   - Add to backend environment variables

4. **Indexes**
   - Create indexes for better performance:
   ```javascript
   // In MongoDB shell
   db.posts.createIndex({ title: "text", content: "text" })
   db.posts.createIndex({ createdAt: -1 })
   db.posts.createIndex({ author: 1 })
   ```

---

## Environment Variables Reference

### Backend (.env)
```env
# Server
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blog-app

# JWT
JWT_SECRET=your_super_secret_production_key_min_32_characters

# CORS (Optional - if needed)
FRONTEND_URL=https://your-frontend.vercel.app

# Cloudinary (Optional)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (.env)
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

---

## SSL Certificate

### Automatic SSL (Recommended)

Most platforms provide free SSL automatically:
- ✅ Vercel - Automatic
- ✅ Netlify - Automatic
- ✅ Render - Automatic
- ✅ Railway - Automatic

### Custom Domain

1. **Purchase Domain** (e.g., from Namecheap, GoDaddy)

2. **Configure DNS**
   - Add CNAME record pointing to your hosting platform
   - Example for Vercel:
     ```
     Type: CNAME
     Name: www
     Value: cname.vercel-dns.com
     ```

3. **Add Domain in Platform**
   - Go to your project settings
   - Add custom domain
   - Wait for DNS propagation (up to 48 hours)

---

## Post-Deployment Checklist

### Security
- [ ] All environment variables are set
- [ ] JWT_SECRET is strong and unique
- [ ] MongoDB has authentication enabled
- [ ] HTTPS is enabled
- [ ] CORS is properly configured
- [ ] API rate limiting implemented (consider)

### Performance
- [ ] Frontend assets are minified
- [ ] Images are optimized
- [ ] Database indexes created
- [ ] Caching headers set
- [ ] CDN configured (optional)

### Monitoring
- [ ] Error logging setup (e.g., Sentry)
- [ ] Uptime monitoring (e.g., UptimeRobot)
- [ ] Analytics added (e.g., Google Analytics)
- [ ] Database monitoring enabled

### Testing
- [ ] User registration works
- [ ] User login works
- [ ] Create post works
- [ ] Edit post works
- [ ] Delete post works
- [ ] Comments work
- [ ] Likes work
- [ ] Search works
- [ ] Profile page works

### Documentation
- [ ] Update README with live URLs
- [ ] Document deployment process
- [ ] Add screenshots
- [ ] Update API base URL in docs

---

## Continuous Deployment

### Automatic Deployment with Git

Most platforms support automatic deployment:

1. **Enable Auto-Deploy**
   - In your platform settings
   - Enable automatic deployments from main branch

2. **Workflow**
   ```bash
   # Make changes locally
   git add .
   git commit -m "Feature: Add new functionality"
   git push origin main
   
   # Platform automatically builds and deploys
   ```

### Branch-based Deployment

- `main` branch → Production
- `develop` branch → Staging
- Feature branches → Preview deployments

---

## Monitoring and Maintenance

### Log Monitoring
```javascript
// Add to backend/server.js
const morgan = require('morgan');
app.use(morgan('combined'));
```

### Error Tracking (Sentry)
```bash
npm install @sentry/node
```

```javascript
// backend/server.js
const Sentry = require('@sentry/node');
Sentry.init({ dsn: process.env.SENTRY_DSN });
```

### Uptime Monitoring
- Use [UptimeRobot](https://uptimerobot.com/) (free)
- Use [Pingdom](https://www.pingdom.com/)
- Use platform-specific monitoring

---

## Troubleshooting Deployment Issues

### Build Fails
- Check build logs for errors
- Verify all dependencies are in package.json
- Ensure Node version compatibility

### Database Connection Fails
- Verify MONGODB_URI is correct
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

### CORS Errors
- Update CORS configuration in backend
- Add frontend URL to allowed origins

### 404 on Routes (Frontend)
- Configure redirects for SPA routing
- Example for Netlify (create `_redirects` file):
  ```
  /*    /index.html   200
  ```

### Environment Variables Not Working
- Check variable names (VITE_ prefix for Vite)
- Restart application after adding variables
- Clear build cache and rebuild

---

## Costs Estimate

### Free Tier (Hobby Projects)
- **Backend:** Render Free (sleeps after inactivity)
- **Frontend:** Vercel Free
- **Database:** MongoDB Atlas Free (512MB)
- **Total:** $0/month

### Production (Small Scale)
- **Backend:** Render Starter ($7/month)
- **Frontend:** Vercel Pro ($20/month)
- **Database:** MongoDB Atlas M2 ($9/month)
- **Domain:** Namecheap ($10/year)
- **Total:** ~$37/month

### Scaling Up
- Upgrade tiers as traffic grows
- Consider CDN for static assets
- Implement caching strategies
- Add load balancing

---

## Support and Resources

- [Render Docs](https://render.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [MongoDB Atlas Docs](https://www.mongodb.com/docs/atlas/)
- [Let's Encrypt](https://letsencrypt.org/) (Free SSL)

---

**Congratulations on deploying your application! 🎉**
