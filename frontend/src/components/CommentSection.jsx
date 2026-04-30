import { useState } from 'react';
import { FiUser, FiCalendar, FiTrash2 } from 'react-icons/fi';
import { getCurrentUser } from '../services/authService';
import { deleteComment } from '../services/postService';
import { toast } from 'react-toastify';

/**
 * CommentSection Component
 * Displays and manages comments on a blog post
 */
const CommentSection = ({ comments, postId, onCommentDeleted }) => {
  const currentUser = getCurrentUser();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await deleteComment(postId, commentId);
      toast.success('Comment deleted successfully');
      if (onCommentDeleted) {
        onCommentDeleted();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete comment');
    }
  };

  if (!comments || comments.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No comments yet. Be the first to comment!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment._id} className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-2 mb-2">
              <FiUser className="text-gray-600" />
              <span className="font-semibold text-gray-800">
                {comment.username}
              </span>
              <span className="text-gray-400">•</span>
              <div className="flex items-center space-x-1 text-sm text-gray-500">
                <FiCalendar size={14} />
                <span>{formatDate(comment.createdAt)}</span>
              </div>
            </div>

            {/* Delete button - only show for comment author */}
            {currentUser && currentUser._id === comment.user && (
              <button
                onClick={() => handleDeleteComment(comment._id)}
                className="text-red-500 hover:text-red-700 transition"
                title="Delete comment"
              >
                <FiTrash2 size={16} />
              </button>
            )}
          </div>

          <p className="text-gray-700 ml-6">{comment.text}</p>
        </div>
      ))}
    </div>
  );
};

export default CommentSection;
