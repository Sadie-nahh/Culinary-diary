import { useState, useEffect } from 'react';
import { Shop, Review, User, StoredUser } from '../types/index';
import { updateUserProfile } from '../services/authService';
import { safeParseJSON, safeSetItem } from '../utils/storage';
import { createMockShops } from '../data/mockShops';

export function useShopData() {
  const [shops, setShops] = useState<Shop[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Tải dữ liệu từ LocalStorage khi khởi động app
    const storedShops = localStorage.getItem('shops');
    const storedUser  = localStorage.getItem('currentUser');

    const initialShops: Shop[] = safeParseJSON<Shop[]>(storedShops, []);

    if (!storedUser) return;
    const user = safeParseJSON<User | null>(storedUser, null);
    if (!user) return;

    setCurrentUser(user);

    const userShops = initialShops.filter(s => s.userId === user.id);
    if (userShops.length === 0) {
      const mocks = createMockShops(user.id);
      const merged = [...initialShops, ...mocks];
      setShops(merged);
      localStorage.setItem('shops', JSON.stringify(merged));
    } else {
      setShops(initialShops);
    }
  }, []);

  useEffect(() => {
    if (shops.length > 0) safeSetItem('shops', shops);
  }, [shops]);


  // Thêm quán mới vào danh sách
  const addShop = (shop: Omit<Shop, 'id' | 'createdAt' | 'reviews' | 'visitCount' | 'isFavorite' | 'userId'>) => {
    if (!currentUser) return;
    const newShop: Shop = {
      ...shop,
      id: `shop_${Date.now()}`,
      userId: currentUser.id,
      isFavorite: false,
      visitCount: 0,
      createdAt: new Date().toISOString(),
      reviews: [],
    };
    setShops(prev => [newShop, ...prev]);
  };

  const updateShop = (updatedShop: Shop) =>
    setShops(prev => prev.map(s => (s.id === updatedShop.id ? updatedShop : s)));

  const deleteShop = (id: string) =>
    setShops(prev => prev.filter(s => s.id !== id));

  const clearAllShops = () => {
    if (!currentUser) return;
    setShops(prev => prev.filter(s => s.userId !== currentUser.id));
  };

  const toggleFavorite = (id: string) =>
    setShops(prev => prev.map(s => (s.id === id ? { ...s, isFavorite: !s.isFavorite } : s)));


  // Lưu nhận xét và đánh giá cho quán
  const saveReview = (review: Omit<Review, 'id'>) =>
    setShops(prev =>
      prev.map(shop => {
        if (shop.id !== review.shopId) return shop;
        const newReview: Review = { ...review, id: `review_${Date.now()}` };
        return {
          ...shop,
          status: 'visited',
          visitCount: shop.visitCount + 1,
          reviews: [newReview, ...shop.reviews],
        };
      }),
    );

  const deleteReview = (shopId: string, reviewId: string) =>
    setShops(prev =>
      prev.map(shop =>
        shop.id === shopId
          ? {
              ...shop,
              reviews: shop.reviews.filter(r => r.id !== reviewId),
              visitCount: Math.max(0, shop.visitCount - 1),
            }
          : shop,
      ),
    );

  const editReview = (shopId: string, reviewId: string, updatedReview: Partial<Review>) =>
    setShops(prev =>
      prev.map(shop =>
        shop.id === shopId
          ? {
              ...shop,
              reviews: shop.reviews.map(r =>
                r.id === reviewId ? { ...r, ...updatedReview } : r,
              ),
            }
          : shop,
      ),
    );


  const updateProfile = (updatedUser: Partial<User>) => {
    if (!currentUser) return;
    const patch: Partial<Pick<StoredUser, 'displayName' | 'avatar' | 'username'>> = {
      displayName: updatedUser.displayName,
      avatar: updatedUser.avatar,
      username: updatedUser.username,
    };
    const newUser = updateUserProfile(currentUser.id, patch);
    if (newUser) setCurrentUser(newUser);
  };

  return {
    shops: shops.filter(s => s.userId === currentUser?.id),
    currentUser,
    addShop,
    updateShop,
    deleteShop,
    toggleFavorite,
    saveReview,
    deleteReview,
    editReview,
    updateProfile,
    clearAllShops,
  };
}
