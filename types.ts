
export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  title: string;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  createdAt: string;
}

export enum ReactionType {
  Like = '👍',
  Heart = '❤️',
  Celebrate = '🎉',
  Insightful = '💡',
}

export interface Reaction {
    userId: string;
    type: ReactionType;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  mediaUrl?: string;
  createdAt: string;
  comments: Comment[];
  reactions: Reaction[];
}
