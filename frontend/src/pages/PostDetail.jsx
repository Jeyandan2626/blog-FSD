import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiHeart, FiMessageCircle, FiEdit, FiTrash2, FiCalendar, FiUser } from 'react-icons/fi';
import { toast } from 'react-toastify';
import Loading from '../components/Loading';
import CommentSection from '../components/CommentSection';
import { getPostById, deletePost, likePost, addComment } from '../services/postService';
import { getCurrentUser, isAuthenticated } from '../services/authService';

/**
 * PostDetail Page
 * Displays full blog post with comments
 */
const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const currentUser = getCurrentUser();

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const data = await getPostById(id);
      setPost(data.data);
      
      // Check if current user has liked the post
      if (currentUser && data.data.likes.includes(currentUser._id)) {
        setIsLiked(true);
      }
    } catch (error) {
      toast.error('Failed to load post');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      await deletePost(id);
      toast.success('Post deleted successfully');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete post');
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated()) {
      toast.info('Please login to like posts');
      navigate('/login');
      return;
    }

    try {
      const data = await likePost(id);
      setIsLiked(!isLiked);
      setPost({ ...post, likes: data.data.likes, likesCount: data.data.likesCount });
      toast.success(data.message);
    } catch (error) {
      toast.error('Failed to update like');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated()) {
      toast.info('Please login to comment');
      navigate('/login');
      return;
    }

    if (!commentText.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    try {
      await addComment(id, { text: commentText });
      setCommentText('');
      toast.success('Comment added successfully');
      fetchPost(); // Refresh post to get new comments
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add comment');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return <Loading />;
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Post not found</p>
      </div>
    );
  }

  const isAuthor = currentUser && currentUser._id === post.author._id;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Post Content */}
        <article className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Cover Image */}
          {post.coverImage && (
            <div className="h-96 overflow-hidden">
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-8">
            {/* Category */}
            {post.category && (
              <span className="inline-block px-3 py-1 text-sm font-semibold text-primary-600 bg-primary-100 rounded-full mb-4">
                {post.category}
              </span>
            )}

            {/* Title */}
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {post.title}
            </h1>

            {/* Meta Information */}
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <FiUser />
                  <span className="font-medium">{post.authorName}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FiCalendar />
                  <span>{formatDate(post.createdAt)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              {isAuthor && (
                <div className="flex items-center space-x-2">
                  <Link
                    to={`/edit/${post._id}`}
                    className="flex items-center space-x-1 px-3 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition"
                  >
                    <FiEdit />
                    <span>Edit</span>
                  </Link>
                  <button
                    onClick={handleDelete}
                    className="flex items-center space-x-1 px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                  >
                    <FiTrash2 />
                    <span>Delete</span>
                  </button>
                </div>
              )}
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Content */}
            <div className="prose max-w-none mb-8">
              <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
                {post.content}
              </p>
            </div>

            {/* Like and Comment Stats */}
            <div className="flex items-center space-x-6 pt-6 border-t border-gray-200">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-2 ${
                  isLiked ? 'text-red-500' : 'text-gray-600'
                } hover:text-red-500 transition`}
              >
                <FiHeart className={isLiked ? 'fill-current' : ''} size={20} />
                <span className="font-medium">{post.likesCount} Likes</span>
              </button>
              <div className="flex items-center space-x-2 text-gray-600">
                <FiMessageCircle size={20} />
                <span className="font-medium">{post.commentsCount} Comments</span>
              </div>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Comments ({post.commentsCount})
          </h2>

          {/* Add Comment Form */}
          {isAuthenticated() ? (
            <form onSubmit={handleAddComment} className="mb-8">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                rows="3"
              />
              <button
                type="submit"
                className="mt-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
              >
                Post Comment
              </button>
            </form>
          ) : (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-gray-600 mb-2">Please login to comment</p>
              <Link
                to="/login"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Login here
              </Link>
            </div>
          )}

          {/* Comments List */}
          <CommentSection
            comments={post.comments}
            postId={post._id}
            onCommentDeleted={fetchPost}
          />
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
