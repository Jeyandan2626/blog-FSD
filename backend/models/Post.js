const mongoose = require('mongoose');

/**
 * Comment Schema (sub-document)
 */
const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    username: {
      type: String,
      required: true
    },
    text: {
      type: String,
      required: [true, 'Please provide comment text'],
      minlength: [1, 'Comment cannot be empty'],
      maxlength: [5000, 'Comment cannot exceed 5000 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }
);

/**
 * Post Schema for MongoDB
 */
const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters']
    },
    content: {
      type: String,
      required: [true, 'Please provide content'],
      minlength: [10, 'Content must be at least 10 characters']
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    authorName: {
      type: String,
      default: ''
    },
    coverImage: {
      type: String,
      default: ''
    },
    tags: {
      type: [String],
      default: []
    },
    category: {
      type: String,
      default: 'General'
    },
    likes: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'User',
      default: []
    },
    likesCount: {
      type: Number,
      default: 0
    },
    comments: {
      type: [commentSchema],
      default: []
    },
    commentsCount: {
      type: Number,
      default: 0
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

/**
 * Middleware to update likesCount and commentsCount before saving
 */
postSchema.pre('save', function (next) {
  this.likesCount = this.likes ? this.likes.length : 0;
  this.commentsCount = this.comments ? this.comments.length : 0;
  next();
});

/**
 * Method to add a like
 */
postSchema.methods.addLike = function (userId) {
  if (!this.likes.includes(userId)) {
    this.likes.push(userId);
  }
  return this;
};

/**
 * Method to remove a like
 */
postSchema.methods.removeLike = function (userId) {
  this.likes = this.likes.filter((id) => !id.equals(userId));
  return this;
};

/**
 * Method to add a comment
 */
postSchema.methods.addComment = function (commentData) {
  this.comments.push(commentData);
  return this;
};

/**
 * Method to remove a comment
 */
postSchema.methods.removeComment = function (commentId) {
  this.comments = this.comments.filter((comment) => !comment._id.equals(commentId));
  return this;
};

/**
 * Static method to find all posts with filters
 */
postSchema.statics.findAll = async function (filters = {}) {
  let query = this.find();

  if (filters.search) {
    const searchRegex = new RegExp(filters.search, 'i');
    query = query.or([
      { title: searchRegex },
      { content: searchRegex }
    ]);
  }

  if (filters.category) {
    query = query.where('category').equals(filters.category);
  }

  if (filters.tag) {
    query = query.where('tags').in([filters.tag]);
  }

  return await query.sort({ createdAt: -1 }).select('+author');
};

/**
 * Static method to find posts by author
 */
postSchema.statics.findByAuthor = async function (authorId) {
  return await this.find({ author: authorId }).sort({ createdAt: -1 });
};

module.exports = mongoose.model('Post', postSchema);
