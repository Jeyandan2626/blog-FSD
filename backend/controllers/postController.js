const Post = require('../models/Post');
const User = require('../models/User');
const { randomUUID } = require('crypto');

const safeUser = (user) => {
  if (!user) {
    return null;
  }

  return {
    _id: user._id,
    username: user.username,
    email: user.email,
    bio: user.bio || '',
    profilePicture: user.profilePicture || '',
    createdAt: user.createdAt,
  };
};

const enrichPost = async (post) => {
  if (!post) {
    return null;
  }

  const plainPost = typeof post.toObject === 'function' ? post.toObject() : post;
  const author = plainPost.author ? await User.findById(plainPost.author) : null;

  return {
    ...plainPost,
    author: safeUser(author) || {
      _id: plainPost.author,
      username: plainPost.authorName || 'Anonymous',
      email: '',
      bio: '',
      profilePicture: '',
      createdAt: plainPost.createdAt,
    },
    comments: Array.isArray(plainPost.comments)
      ? plainPost.comments.map((comment) => ({
          _id: comment._id || randomUUID(),
          user: comment.user,
          username: comment.username,
          text: comment.text,
          createdAt: comment.createdAt,
        }))
      : [],
  };
};

const normalizeTags = (tags) => {
  if (!Array.isArray(tags)) {
    return [];
  }

  return tags.map((tag) => String(tag).trim()).filter(Boolean);
};

/**
 * @desc    Get all posts
 * @route   GET /api/posts
 * @access  Public
 */
const getAllPosts = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, category, tag } = req.query;
    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const limitNumber = Math.max(parseInt(limit, 10) || 10, 1);

    const allPosts = await Post.findAll({ search, category, tag });
    const count = allPosts.length;
    const posts = await Promise.all(
      allPosts
        .slice((pageNumber - 1) * limitNumber, pageNumber * limitNumber)
        .map((post) => enrichPost(post))
    );

    res.status(200).json({
      success: true,
      data: posts,
      totalPages: Math.ceil(count / limitNumber),
      currentPage: pageNumber,
      totalPosts: count
    });
  } catch (error) {
    console.error('Get all posts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

/**
 * @desc    Get single post by ID
 * @route   GET /api/posts/:id
 * @access  Public
 */
const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    const enrichedPost = await enrichPost(post);

    if (!enrichedPost) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    res.status(200).json({
      success: true,
      data: enrichedPost
    });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

/**
 * @desc    Create new post
 * @route   POST /api/posts
 * @access  Private
 */
const createPost = async (req, res) => {
  try {
    const { title, content, coverImage, tags, category } = req.body;

    // Validate input
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title and content'
      });
    }

    // Create post
    const post = await Post.create({
      title,
      content,
      author: req.user._id,
      authorName: req.user.username,
      coverImage: coverImage || '',
      tags: normalizeTags(tags),
      category: category || 'General'
    });

    const enrichedPost = await enrichPost(post);

    res.status(201).json({
      success: true,
      data: enrichedPost,
      message: 'Post created successfully'
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * @desc    Update post
 * @route   PUT /api/posts/:id
 * @access  Private
 */
const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check if user is the author
    if (!post.author.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this post'
      });
    }

    // Update fields
    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    post.coverImage = req.body.coverImage !== undefined ? req.body.coverImage : post.coverImage;
    post.tags = Array.isArray(req.body.tags) ? normalizeTags(req.body.tags) : post.tags;
    post.category = req.body.category || post.category;

    const updatedPost = await post.save();
    const enrichedPost = await enrichPost(updatedPost);

    res.status(200).json({
      success: true,
      data: enrichedPost,
      message: 'Post updated successfully'
    });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * @desc    Delete post
 * @route   DELETE /api/posts/:id
 * @access  Private
 */
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check if user is the author
    if (!post.author.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this post'
      });
    }

    await post.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

/**
 * @desc    Like/Unlike post
 * @route   PUT /api/posts/:id/like
 * @access  Private
 */
const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check if already liked
    const isLiked = post.likes.some((id) => id.equals(req.user._id));

    if (isLiked) {
      // Unlike
      post.likes = post.likes.filter((id) => !id.equals(req.user._id));
    } else {
      // Like
      post.likes.push(req.user._id);
    }

    await post.save();

    res.status(200).json({
      success: true,
      data: {
        likes: post.likes,
        likesCount: post.likesCount
      },
      message: isLiked ? 'Post unliked' : 'Post liked'
    });
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

/**
 * @desc    Add comment to post
 * @route   POST /api/posts/:id/comments
 * @access  Private
 */
const addComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: 'Please provide comment text'
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const comment = {
      _id: randomUUID(),
      user: req.user._id,
      username: req.user.username,
      text,
      createdAt: new Date().toISOString()
    };

    post.comments.push(comment);
    await post.save();

    res.status(201).json({
      success: true,
      data: post.comments,
      message: 'Comment added successfully'
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

/**
 * @desc    Delete comment
 * @route   DELETE /api/posts/:id/comments/:commentId
 * @access  Private
 */
const deleteComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const comment = post.comments.find((entry) => entry._id === req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found'
      });
    }

    // Check if user is the comment author
    if (!comment.user.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this comment'
      });
    }

    post.comments = post.comments.filter((entry) => entry._id !== req.params.commentId);
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully'
    });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

/**
 * @desc    Get posts by user
 * @route   GET /api/posts/user/:userId
 * @access  Public
 */
const getUserPosts = async (req, res) => {
  try {
    const posts = await Post.findByAuthor(req.params.userId);
    const enrichedPosts = await Promise.all(posts.map((post) => enrichPost(post)));

    res.status(200).json({
      success: true,
      data: enrichedPosts,
      count: enrichedPosts.length
    });
  } catch (error) {
    console.error('Get user posts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
  addComment,
  deleteComment,
  getUserPosts
};
