export type UserRole = 'customer' | 'painter' | 'admin';

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Painter {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  avatar: string;
  location: string;
  completedJobs: number;
}
