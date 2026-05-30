import { useState, useMemo } from 'react';
import { Shop, Review, ShopStatus, SortBy, SortByFavorite } from '../types/index';
import { getShopAvgRating, getReviewAvgRating } from '../utils/rating';


export function useShopFilter(shops: Shop[]) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<ShopStatus>('all');
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [filterArea, setFilterArea] = useState('all');
  const [sortBy, setSortBy] = useState<SortBy>('newest');

  const filtered = useMemo(() => {
    // Logic lọc quán (Tìm kiếm, Trạng thái, Nhãn, Khu vực và Sắp xếp)
    let result = shops.filter(shop => {
      const matchesSearch = shop.name.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        filterStatus === 'all' ? true
        : filterStatus === 'favorites' ? shop.isFavorite
        : shop.status === filterStatus;
      const matchesTags = filterTags.length === 0 || filterTags.some(tag => shop.tags.includes(tag));
      const matchesArea = filterArea === 'all' || shop.area === filterArea;
      return matchesSearch && matchesStatus && matchesTags && matchesArea;
    });

    return result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === 'rating-high') return getShopAvgRating(b) - getShopAvgRating(a);
      if (sortBy === 'rating-low') return getShopAvgRating(a) - getShopAvgRating(b);
      return 0;
    });
  }, [shops, search, filterStatus, filterTags, filterArea, sortBy]);

  return {
    search, setSearch,
    filterStatus, setFilterStatus,
    filterTags, setFilterTags,
    filterArea, setFilterArea,
    sortBy, setSortBy,
    filtered,
  };
}


export interface DiaryReview extends Review {
  shopName: string;
  area: string;
  tags: string[];
  shopIsFavorite: boolean;
  shopImages: string[];
}


export function useDiaryFilter(allReviews: DiaryReview[], shops: Shop[]) {
  const [search, setSearch] = useState('');
  const [filterTags, setFilterTags] = useState<string[]>([]);
  const [filterArea, setFilterArea] = useState('all');
  const [sortBy, setSortBy] = useState<SortByFavorite>('newest');

  const filtered = useMemo(() => {
    // Logic lọc nhật ký review (Tìm kiếm, Nhãn, Khu vực và Sắp xếp)
    let result = allReviews.filter(review => {
      const matchesSearch =
        review.shopName.toLowerCase().includes(search.toLowerCase()) ||
        review.note.toLowerCase().includes(search.toLowerCase());
      const matchesTags = filterTags.length === 0 || filterTags.some(tag => review.tags.includes(tag));
      const matchesArea = filterArea === 'all' || review.area === filterArea;
      return matchesSearch && matchesTags && matchesArea;
    });

    return result.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === 'favorites-first') {
        const shopA = shops.find(s => s.id === a.shopId);
        const shopB = shops.find(s => s.id === b.shopId);
        if (shopA?.isFavorite === shopB?.isFavorite) return 0;
        return shopA?.isFavorite ? -1 : 1;
      }
      if (sortBy === 'rating-high') return getReviewAvgRating(b) - getReviewAvgRating(a);
      if (sortBy === 'rating-low') return getReviewAvgRating(a) - getReviewAvgRating(b);
      return 0;
    });
  }, [allReviews, search, filterTags, filterArea, sortBy, shops]);

  return {
    search, setSearch,
    filterTags, setFilterTags,
    filterArea, setFilterArea,
    sortBy, setSortBy,
    filtered,
  };
}
