export type View = 'dash' | 'workouts' | 'track' | 'social' | 'profile';

export interface Workout {
  id: string;
  title: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  duration: string;
  calories: string;
  image: string;
  description?: string;
  isFeatured?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  time: string;
  type: string;
  image?: string;
  content: string;
  likes: number;
  comments: number;
  stats?: {
    duration: string;
    calories: string;
  };
}
