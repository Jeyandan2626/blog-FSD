import { useState, useEffect } from 'react';
import { FiMail, FiUser, FiCalendar, FiEdit2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import BlogCard from '../components/BlogCard';
import Loading from '../components/Loading';
import { getProfile, updateProfile, getCurrentUser } from '../services/authService';
import { getUserPosts } from '../services/postService';

/**
 * Profile Page
 * User profile with their posts
 */
const Profile = () => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    bio: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const currentUser = getCurrentUser();
      const [profileData, postsData] = await Promise.all([
        getProfile(),
        getUserPosts(currentUser._id)
      ]);

      setUser(profileData.data);
      setPosts(postsData.data);
      setFormData({
        username: profileData.data.username,
        email: profileData.data.email,
        bio: profileData.data.bio || '',
      });
    } catch (error) {
      toast.error('Failed to load profile');
      console.error('Profile error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await updateProfile(formData);
      if (data.success) {
        setUser(data.data);
        setIsEditing(false);
        toast.success(data.message || 'Profile updated successfully');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition"
            >
              <FiEdit2 />
              <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">
                  Bio
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
              >
                Save Changes
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-700">
                <FiUser className="text-primary-600" size={20} />
                <span className="font-semibold">Username:</span>
                <span>{user.username}</span>
              </div>

              <div className="flex items-center space-x-3 text-gray-700">
                <FiMail className="text-primary-600" size={20} />
                <span className="font-semibold">Email:</span>
                <span>{user.email}</span>
              </div>

              <div className="flex items-center space-x-3 text-gray-700">
                <FiCalendar className="text-primary-600" size={20} />
                <span className="font-semibold">Member since:</span>
                <span>{formatDate(user.createdAt)}</span>
              </div>

              {user.bio && (
                <div className="pt-4 border-t border-gray-200">
                  <p className="font-semibold text-gray-700 mb-2">Bio:</p>
                  <p className="text-gray-600">{user.bio}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* User's Posts */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            My Posts ({posts.length})
          </h2>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <BlogCard key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <p className="text-xl text-gray-600 mb-4">You haven't created any posts yet</p>
              <a
                href="/create"
                className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
              >
                Create Your First Post
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
