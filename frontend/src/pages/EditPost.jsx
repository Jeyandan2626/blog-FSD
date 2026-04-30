import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import BlogEditor from '../components/BlogEditor';
import Loading from '../components/Loading';
import { getPostById, updatePost } from '../services/postService';
import { getCurrentUser } from '../services/authService';

/**
 * EditPost Page
 * Page for editing existing blog posts
 */
const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const data = await getPostById(id);
      
      // Check if current user is the author
      const currentUser = getCurrentUser();
      if (data.data.author._id !== currentUser._id) {
        toast.error('You are not authorized to edit this post');
        navigate('/');
        return;
      }

      setPost(data.data);
    } catch (error) {
      toast.error('Failed to load post');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (postData) => {
    try {
      const data = await updatePost(id, postData);
      if (data.success) {
        toast.success(data.message || 'Post updated successfully!');
        navigate(`/post/${id}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update post');
      console.error('Update post error:', error);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Edit Post
          </h1>
          <p className="text-gray-600 mb-8">
            Update your blog post
          </p>

          <BlogEditor 
            initialData={post} 
            onSubmit={handleSubmit} 
            submitLabel="Update Post" 
          />
        </div>
      </div>
    </div>
  );
};

export default EditPost;
