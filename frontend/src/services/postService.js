import api from './api';

/**
 * Post Service
 * Handles all blog post related API calls
 */

// Get all posts
export const getAllPosts = async (params = {}) => {
  const response = await api.get('/posts', { params });
  return response.data;
};

// Get single post by ID
export const getPostById = async (id) => {
  const response = await api.get(`/posts/${id}`);
  return response.data;
};

// Create new post
export const createPost = async (postData) => {
  const response = await api.post('/posts', postData);
  return response.data;
};

// Update post
export const updatePost = async (id, postData) => {
  const response = await api.put(`/posts/${id}`, postData);
  return response.data;
};

// Delete post
export const deletePost = async (id) => {
  const response = await api.delete(`/posts/${id}`);
  return response.data;
};

// Like/Unlike post
export const likePost = async (id) => {
  const response = await api.put(`/posts/${id}/like`);
  return response.data;
};

// Add comment to post
export const addComment = async (id, commentData) => {
  const response = await api.post(`/posts/${id}/comments`, commentData);
  return response.data;
};

// Delete comment
export const deleteComment = async (postId, commentId) => {
  const response = await api.delete(`/posts/${postId}/comments/${commentId}`);
  return response.data;
};

// Get posts by user
export const getUserPosts = async (userId) => {
  const response = await api.get(`/posts/user/${userId}`);
  return response.data;
};

export default {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
  addComment,
  deleteComment,
  getUserPosts,
};
