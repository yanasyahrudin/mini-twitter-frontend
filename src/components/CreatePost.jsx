import { useState } from 'react';
import api from '../utils/api';

const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const maxChars = 200;
  const remainingChars = maxChars - content.length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!content.trim()) {
      setError('Post content cannot be empty');
      return;
    }

    if (content.length > maxChars) {
      setError(`Post content cannot exceed ${maxChars} characters`);
      return;
    }

    setLoading(true);

    try {
      await api.post('/posts', { content });
      setContent('');
      if (onPostCreated) onPostCreated();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's happening?"
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows="3"
          maxLength={maxChars}
        />

        <div className="flex items-center justify-between mt-3">
          <span
            className={`text-sm font-medium ${
              remainingChars < 20
                ? 'text-red-500'
                : remainingChars < 50
                ? 'text-yellow-500'
                : 'text-gray-500'
            }`}
          >
            {remainingChars} characters remaining
          </span>

          <button
            type="submit"
            disabled={loading || !content.trim() || content.length > maxChars}
            className="px-6 py-2 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>

        {error && (
          <div className="mt-3 text-sm text-red-600">
            {error}
          </div>
        )}
      </form>
    </div>
  );
};

export default CreatePost;
