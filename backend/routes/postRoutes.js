const express = require('express');
const router = express.Router();
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
  addComment,
  deleteComment,
  getUserPosts
} = require('../controllers/postController');
const auth = require('../middleware/auth');

/**
 * Post Routes
 */

// @route   GET /api/posts
// @desc    Get all posts (with pagination and search)
// @access  Public
router.get('/', getAllPosts);

// @route   GET /api/posts/user/:userId
// @desc    Get all posts by specific user
// @access  Public
router.get('/user/:userId', getUserPosts);

// @route   GET /api/posts/:id
// @desc    Get single post by ID
// @access  Public
router.get('/:id', getPostById);

// @route   POST /api/posts
// @desc    Create new post
// @access  Private
router.post('/', auth, createPost);

// @route   PUT /api/posts/:id
// @desc    Update post
// @access  Private
router.put('/:id', auth, updatePost);

// @route   DELETE /api/posts/:id
// @desc    Delete post
// @access  Private
router.delete('/:id', auth, deletePost);

// @route   PUT /api/posts/:id/like
// @desc    Like/Unlike post
// @access  Private
router.put('/:id/like', auth, likePost);

// @route   POST /api/posts/:id/comments
// @desc    Add comment to post
// @access  Private
router.post('/:id/comments', auth, addComment);

// @route   DELETE /api/posts/:id/comments/:commentId
// @desc    Delete comment
// @access  Private
router.delete('/:id/comments/:commentId', auth, deleteComment);

module.exports = router;
