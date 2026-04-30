# API Documentation

Complete API documentation for the Modern Blog MERN application.

## Base URL
```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register User
Create a new user account.

**Endpoint:** `POST /auth/register`

**Access:** Public

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "64abc123def456",
    "username": "johndoe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  },
  "message": "User registered successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "User already exists with this email or username"
}
```

---

### Login User
Authenticate a user and receive a JWT token.

**Endpoint:** `POST /auth/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "64abc123def456",
    "username": "johndoe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  },
  "message": "Login successful"
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### Get User Profile
Get the authenticated user's profile.

**Endpoint:** `GET /auth/profile`

**Access:** Private (requires authentication)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "64abc123def456",
    "username": "johndoe",
    "email": "john@example.com",
    "bio": "Software developer",
    "profilePicture": "",
    "createdAt": "2024-01-15T10:00:00.000Z"
  }
}
```

---

### Update User Profile
Update the authenticated user's profile.

**Endpoint:** `PUT /auth/profile`

**Access:** Private

**Request Body:**
```json
{
  "username": "johndoe_updated",
  "email": "john.new@example.com",
  "bio": "Full-stack developer"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "64abc123def456",
    "username": "johndoe_updated",
    "email": "john.new@example.com",
    "bio": "Full-stack developer",
    "profilePicture": ""
  },
  "message": "Profile updated successfully"
}
```

---

## Post Endpoints

### Get All Posts
Retrieve all blog posts with pagination and filtering.

**Endpoint:** `GET /posts`

**Access:** Public

**Query Parameters:**
- `page` (optional) - Page number (default: 1)
- `limit` (optional) - Posts per page (default: 10)
- `search` (optional) - Search in title and content
- `category` (optional) - Filter by category
- `tag` (optional) - Filter by tag

**Example:**
```
GET /posts?page=1&limit=10&category=Technology
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64abc789ghi012",
      "title": "Getting Started with React",
      "content": "React is a JavaScript library...",
      "author": {
        "_id": "64abc123def456",
        "username": "johndoe",
        "email": "john@example.com",
        "profilePicture": ""
      },
      "authorName": "johndoe",
      "coverImage": "https://example.com/image.jpg",
      "category": "Technology",
      "tags": ["react", "javascript"],
      "likes": ["64abc123def456"],
      "likesCount": 1,
      "comments": [],
      "commentsCount": 0,
      "createdAt": "2024-01-15T10:00:00.000Z",
      "updatedAt": "2024-01-15T10:00:00.000Z"
    }
  ],
  "totalPages": 5,
  "currentPage": 1,
  "totalPosts": 50
}
```

---

### Get Single Post
Retrieve a specific blog post by ID.

**Endpoint:** `GET /posts/:id`

**Access:** Public

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "64abc789ghi012",
    "title": "Getting Started with React",
    "content": "React is a JavaScript library for building user interfaces...",
    "author": {
      "_id": "64abc123def456",
      "username": "johndoe",
      "email": "john@example.com",
      "profilePicture": "",
      "bio": "Software developer"
    },
    "authorName": "johndoe",
    "coverImage": "https://example.com/image.jpg",
    "category": "Technology",
    "tags": ["react", "javascript"],
    "likes": ["64abc123def456"],
    "likesCount": 1,
    "comments": [
      {
        "_id": "64abc999jkl345",
        "user": "64abc456xyz789",
        "username": "janedoe",
        "text": "Great article!",
        "createdAt": "2024-01-15T11:00:00.000Z"
      }
    ],
    "commentsCount": 1,
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Post not found"
}
```

---

### Create Post
Create a new blog post.

**Endpoint:** `POST /posts`

**Access:** Private

**Request Body:**
```json
{
  "title": "My New Blog Post",
  "content": "This is the content of my blog post...",
  "coverImage": "https://example.com/image.jpg",
  "category": "Technology",
  "tags": ["javascript", "web development"]
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "64abc789ghi012",
    "title": "My New Blog Post",
    "content": "This is the content of my blog post...",
    "author": "64abc123def456",
    "authorName": "johndoe",
    "coverImage": "https://example.com/image.jpg",
    "category": "Technology",
    "tags": ["javascript", "web development"],
    "likes": [],
    "likesCount": 0,
    "comments": [],
    "commentsCount": 0,
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  },
  "message": "Post created successfully"
}
```

---

### Update Post
Update an existing blog post.

**Endpoint:** `PUT /posts/:id`

**Access:** Private (must be post author)

**Request Body:**
```json
{
  "title": "Updated Blog Post Title",
  "content": "Updated content...",
  "coverImage": "https://example.com/new-image.jpg",
  "category": "Lifestyle",
  "tags": ["updated", "tags"]
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    // Updated post object
  },
  "message": "Post updated successfully"
}
```

**Error Response (403):**
```json
{
  "success": false,
  "message": "Not authorized to update this post"
}
```

---

### Delete Post
Delete a blog post.

**Endpoint:** `DELETE /posts/:id`

**Access:** Private (must be post author)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Post deleted successfully"
}
```

**Error Response (403):**
```json
{
  "success": false,
  "message": "Not authorized to delete this post"
}
```

---

### Like/Unlike Post
Toggle like status on a post.

**Endpoint:** `PUT /posts/:id/like`

**Access:** Private

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "likes": ["64abc123def456"],
    "likesCount": 1
  },
  "message": "Post liked" // or "Post unliked"
}
```

---

### Add Comment
Add a comment to a post.

**Endpoint:** `POST /posts/:id/comments`

**Access:** Private

**Request Body:**
```json
{
  "text": "This is a great post!"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64abc999jkl345",
      "user": "64abc123def456",
      "username": "johndoe",
      "text": "This is a great post!",
      "createdAt": "2024-01-15T11:00:00.000Z"
    }
  ],
  "message": "Comment added successfully"
}
```

---

### Delete Comment
Delete a comment from a post.

**Endpoint:** `DELETE /posts/:id/comments/:commentId`

**Access:** Private (must be comment author)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Comment deleted successfully"
}
```

---

### Get User Posts
Get all posts by a specific user.

**Endpoint:** `GET /posts/user/:userId`

**Access:** Public

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    // Array of post objects
  ],
  "count": 5
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

## Rate Limiting

Currently, there is no rate limiting implemented. Consider adding rate limiting for production.

## Notes

- All timestamps are in ISO 8601 format
- All responses are in JSON format
- Token expires in 30 days
- Maximum file size for uploads: (implement if needed)
