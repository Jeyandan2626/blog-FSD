import { Link } from 'react-router-dom';
import { FiHeart, FiMessageCircle, FiCalendar, FiUser } from 'react-icons/fi';

/**
 * BlogCard Component
 * Displays a blog post card with title, excerpt, author, and stats
 */
const BlogCard = ({ post }) => {
  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Truncate content for excerpt
  const getExcerpt = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      {/* Cover Image */}
      {post.coverImage && (
        <div className="h-48 overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <div className="p-6">
        {/* Category Badge */}
        {post.category && (
          <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-600 bg-primary-100 rounded-full mb-3">
            {post.category}
          </span>
        )}

        {/* Title */}
        <Link to={`/post/${post._id}`}>
          <h2 className="text-2xl font-bold text-gray-800 mb-3 hover:text-primary-600 transition line-clamp-2">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {getExcerpt(post.content)}
        </p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          {/* Author & Date */}
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <FiUser size={16} />
              <span>{post.authorName || 'Anonymous'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiCalendar size={16} />
              <span>{formatDate(post.createdAt)}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-3 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <FiHeart size={16} />
              <span>{post.likesCount || 0}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FiMessageCircle size={16} />
              <span>{post.commentsCount || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
