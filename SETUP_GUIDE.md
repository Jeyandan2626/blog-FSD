# Quick Start Guide

Follow these steps to get the blog application running on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local installation) OR [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
- npm (comes with Node.js)
- Git

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/blog-mern-app.git
cd blog-mern-app
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Configure Environment Variables
Create a `.env` file in the backend directory:

```bash
# For Windows PowerShell
Copy-Item .env.example .env

# For Mac/Linux
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
PORT=5000
NODE_ENV=development

# For local MongoDB
MONGODB_URI=mongodb://localhost:27017/blog-app

# For MongoDB Atlas (cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blog-app

JWT_SECRET=your_super_secret_jwt_key_12345
```

#### Start Backend Server
```bash
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

### 3. Frontend Setup

Open a new terminal window/tab:

#### Install Dependencies
```bash
cd frontend
npm install
```

#### Configure Environment Variables
Create a `.env` file in the frontend directory:

```bash
# For Windows PowerShell
Copy-Item .env.example .env

# For Mac/Linux
cp .env.example .env
```

The default configuration should work:
```env
VITE_API_URL=http://localhost:5000/api
```

#### Start Frontend Development Server
```bash
npm run dev
```

You should see:
```
VITE v5.x.x ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## MongoDB Setup Options

### Option A: Local MongoDB

1. **Install MongoDB Community Edition**
   - [Windows](https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-windows/)
   - [macOS](https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-os-x/)
   - [Linux](https://www.mongodb.com/docs/manual/administration/install-on-linux/)

2. **Start MongoDB Service**
   ```bash
   # Windows (as Administrator)
   net start MongoDB

   # macOS
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod
   ```

3. **Verify MongoDB is Running**
   ```bash
   mongosh
   ```

### Option B: MongoDB Atlas (Cloud)

1. **Create Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free

2. **Create Cluster**
   - Create a free cluster
   - Choose a cloud provider and region
   - Wait for cluster to deploy

3. **Create Database User**
   - Go to Database Access
   - Add a new database user
   - Save username and password

4. **Whitelist IP Address**
   - Go to Network Access
   - Add IP Address
   - Allow access from anywhere (0.0.0.0/0) for development

5. **Get Connection String**
   - Go to Databases
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password

6. **Update .env**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blog-app
   ```

## Testing the Application

### 1. Register a New User
- Navigate to http://localhost:3000/register
- Fill in the registration form
- Click "Create account"

### 2. Create a Blog Post
- After logging in, click "Create Post"
- Fill in the post details
- Click "Publish Post"

### 3. Test Features
- View posts on homepage
- Click on a post to view details
- Like a post
- Add a comment
- Edit your post
- Search for posts
- Filter by category

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED ::1:27017
```
**Solution:** Make sure MongoDB is running locally or check your Atlas connection string.

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change the PORT in backend `.env` file or kill the process using that port.

Windows:
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

Mac/Linux:
```bash
lsof -ti:5000 | xargs kill
```

### JWT Token Invalid
**Solution:** Make sure JWT_SECRET in backend `.env` matches and is not empty.

### CORS Errors
**Solution:** Verify that the frontend is running on http://localhost:3000 and backend on http://localhost:5000.

### Tailwind CSS Not Working
**Solution:** Make sure Tailwind is properly configured and run:
```bash
cd frontend
npm install -D tailwindcss postcss autoprefixer
```

## Build for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

The build will be created in the `frontend/dist` directory.

## Next Steps

- Read the [API Documentation](./API_DOCUMENTATION.md)
- Explore the codebase
- Add custom features
- Deploy to production

## Support

If you encounter issues:
1. Check the troubleshooting section
2. Search existing GitHub issues
3. Create a new issue with:
   - Error message
   - Steps to reproduce
   - Your environment (OS, Node version, etc.)

---

**Happy Coding! 🎉**
