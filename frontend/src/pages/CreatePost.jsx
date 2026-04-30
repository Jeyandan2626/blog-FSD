import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import BlogEditor from '../components/BlogEditor';
import { createPost } from '../services/postService';

/**
 * CreatePost Page
 * Page for creating new blog posts
 */
const CreatePost = () => {
  const navigate = useNavigate();

  const handleSubmit = async (postData) => {
    try {
      const data = await createPost(postData);
      if (data.success) {
        toast.success(data.message || 'Post created successfully!');
        navigate(`/post/${data.data._id}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create post');
      console.error('Create post error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create New Post
          </h1>
          <p className="text-gray-600 mb-8">
            Share your thoughts with the world
          </p>

          <BlogEditor onSubmit={handleSubmit} submitLabel="Publish Post" />
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
