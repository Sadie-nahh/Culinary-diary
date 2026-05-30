
export interface User {
  id: string;
  username: string;
  email?: string;
  displayName: string;
  avatar: string;
  createdAt: string;
}

// Cấu trúc dữ liệu người dùng lưu trong LocalStorage
export interface StoredUser {
  id: string;
  username: string;
  email?: string;
  password: string;
  displayName: string;
  avatar: string;
  createdAt: string;
}

export interface Review {
  id: string;
  shopId: string;
  date: string;
  images: string[];
  spaceRating: number;
  foodRating: number;
  price?: number;
  note: string;
}

export interface Shop {
  id: string;
  userId: string;
  name: string;
  images: string[];
  tags: string[];
  area: string;
  link?: string;
  status: 'want-to-go' | 'visited';
  isFavorite: boolean;
  visitCount: number;
  createdAt: string;
  reviews: Review[];
}


export type NewShop = Omit<Shop, 'id' | 'createdAt' | 'reviews' | 'visitCount' | 'isFavorite' | 'userId'>;
export type NewReview = Omit<Review, 'id'>;


export type NotificationType = 'success' | 'error' | 'delete';

export interface NotificationState {
  message: string;
  type: NotificationType;
  isVisible: boolean;
}


export type ShopStatus = 'all' | 'want-to-go' | 'visited' | 'favorites';
export type SortBy = 'newest' | 'oldest' | 'rating-high' | 'rating-low';
export type SortByFavorite = SortBy | 'favorites-first';


export type Language = 'vi' | 'en';
