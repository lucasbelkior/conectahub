import React, { useState } from 'react';
import { Post, Comment, ReactionType, User } from '../types';
import { ThumbUpIcon, CommentIcon, ShareIcon } from './Icons';

interface PostCardProps {
    post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
    const [showComments, setShowComments] = useState(false);

    const timeAgo = (dateString: string) => {
        const date = new Date(dateString);
        const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + "a atrás";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + "m atrás";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + "d atrás";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + "h atrás";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + "min atrás";
        return Math.floor(seconds) + "s atrás";
    };

    return (
        <div className="bg-white rounded-lg shadow-md mb-4 p-5 border border-gray-200">
            {/* Post Header */}
            <div className="flex items-center mb-4">
                <img src={post.author.avatarUrl} alt={post.author.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                    <p className="font-bold text-primary-dark">{post.author.name}</p>
                    <p className="text-sm text-gray-500">{post.author.title} &middot; {timeAgo(post.createdAt)}</p>
                </div>
            </div>

            {/* Post Content */}
            <p className="text-gray-800 mb-4 whitespace-pre-wrap">{post.content}</p>
            {post.mediaUrl && (
                <div className="mb-4">
                    <img src={post.mediaUrl} alt="Post media" className="rounded-lg max-h-96 w-full object-cover" />
                </div>
            )}

            {/* Reactions and Comments Count */}
            <div className="flex justify-between items-center text-sm text-gray-500 mb-2 pb-2 border-b">
                <div className="flex items-center">
                    {Object.values(ReactionType).map(type => {
                        const count = post.reactions.filter(r => r.type === type).length;
                        if (count > 0) {
                            return <span key={type} className="mr-1 text-lg">{type}</span>;
                        }
                        return null;
                    })}
                    {post.reactions.length > 0 && <span className="ml-2">{post.reactions.length}</span>}
                </div>
                <div>
                    <span>{post.comments.length} comentários</span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-around text-gray-600">
                <button className="flex items-center space-x-2 hover:bg-gray-100 p-2 rounded-lg w-full justify-center transition-colors">
                    <ThumbUpIcon className="w-5 h-5" /> <span>Curtir</span>
                </button>
                <button 
                    onClick={() => setShowComments(!showComments)}
                    className="flex items-center space-x-2 hover:bg-gray-100 p-2 rounded-lg w-full justify-center transition-colors"
                >
                    <CommentIcon className="w-5 h-5" /> <span>Comentar</span>
                </button>
                <button className="flex items-center space-x-2 hover:bg-gray-100 p-2 rounded-lg w-full justify-center transition-colors">
                    <ShareIcon className="w-5 h-5" /> <span>Compartilhar</span>
                </button>
            </div>

            {/* Comments Section */}
            {showComments && (
                <div className="mt-4 pt-4 border-t">
                    {post.comments.map(comment => (
                        <div key={comment.id} className="flex items-start mb-3">
                            <img src={comment.author.avatarUrl} alt={comment.author.name} className="w-8 h-8 rounded-full mr-3 mt-1" />
                            <div className="bg-gray-100 p-3 rounded-lg flex-1">
                                <p className="font-semibold text-sm text-primary-dark">{comment.author.name}</p>
                                <p className="text-sm text-gray-700">{comment.content}</p>
                            </div>
                        </div>
                    ))}
                     <div className="flex items-center mt-4">
                        <img src="https://picsum.photos/201" alt="Current User" className="w-8 h-8 rounded-full mr-3" />
                        <input
                            type="text"
                            placeholder="Escreva um comentário..."
                            className="w-full bg-gray-100 border-transparent rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue"
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostCard;