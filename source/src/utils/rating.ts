import { Review, Shop } from '../types/index';

// Tính điểm trung bình của review (không gian + món ăn) / 2
export function getReviewAvgRating(review: Review): number {
  return (review.spaceRating + review.foodRating) / 2;
}

// Tính điểm trung bình của shop dựa trên tất cả reviews
export function getShopAvgRating(shop: Shop): number {
  if (shop.reviews.length === 0) return 0;
  const total = shop.reviews.reduce((acc, rev) => acc + getReviewAvgRating(rev), 0);
  return total / shop.reviews.length;
}

// Định dạng hiển thị điểm rating (1 chữ số thập phân)
export function formatRating(rating: number): string {
  return rating.toFixed(1);
}
