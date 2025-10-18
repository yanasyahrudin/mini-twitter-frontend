import { formatDistanceToNow } from '../utils/date';

const PostCard = ({ post }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-4 hover:shadow-md transition-shadow">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
            {post.author?.username?.[0]?.toUpperCase() || 'U'}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-gray-900">
              @{post.author?.username || 'Unknown'}
            </span>
            <span className="text-gray-500 text-sm">·</span>
            <span className="text-gray-500 text-sm">
              {formatDistanceToNow(post.created_at)}
            </span>
          </div>

          <p className="mt-2 text-gray-800 whitespace-pre-wrap break-words">
            {post.content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
