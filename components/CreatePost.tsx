import React, { useState } from 'react';

interface CreatePostProps {
  currentUser: { name: string; avatarUrl: string };
  onCreatePost: (content: string) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ currentUser, onCreatePost }) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onCreatePost(content);
      setContent('');
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6 border border-gray-200">
      <div className="flex items-start">
        <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-12 h-12 rounded-full mr-4" />
        <div className="w-full">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border-gray-300 rounded-lg p-3 text-base resize-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition"
            rows={3}
            placeholder="No que você está pensando?"
          />
        </div>
      </div>
      <div className="flex justify-end items-center mt-3">
        {/* Placeholder for adding photos, videos etc. */}
        <button
          onClick={handleSubmit}
          disabled={!content.trim()}
          className="bg-primary-blue text-white font-bold py-2 px-6 rounded-full hover:bg-blue-700 transition-colors disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          Publicar
        </button>
      </div>
    </div>
  );
};

export default CreatePost;