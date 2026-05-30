import React, { useState, useMemo } from 'react';
import { Calendar, MapPin, Edit3, Trash2, Plus, Search } from 'lucide-react';
import { useShopData } from '@/src/hooks/useShopData';
import { useDiaryFilter, DiaryReview } from '@/src/hooks/useFilter';
import ReviewModal from '@/src/components/ReviewModal';
import ShopDetailModal from '@/src/components/ShopDetailModal';
import ConfirmModal from '@/src/components/ConfirmModal';
import AddShopModal from '@/src/components/AddShopModal';

import StarDisplay from '@/src/components/common/StarDisplay';
import EmptyState from '@/src/components/common/EmptyState';
import PageContainer from '@/src/components/layout/PageContainer';
import PageHeader from '@/src/components/layout/PageHeader';
import FilterBar from '@/src/components/common/FilterBar';
import Input from '@/src/components/ui/Input';
import Button from '@/src/components/ui/Button';

import { Shop, Review } from '../types/index';
import { useLanguage } from '../contexts/LanguageContext';
import { useGlobalNotification } from '../contexts/NotificationContext';
import { translateArea } from '../utils/translateArea';
import { FILTER_TAGS} from '../constants/data';

export default function Diary() {
  const { language } = useLanguage();
  const { shops, deleteReview, saveReview, editReview, toggleFavorite, addShop } = useShopData();
  const [isAddShopModalOpen, setIsAddShopModalOpen] = useState(false);

  // Gộp danh sách review từ tất cả các quán
  const allReviews = useMemo<DiaryReview[]>(() => {
    const reviews: DiaryReview[] = [];
    shops.forEach(shop => {
      shop.reviews.forEach(review => {
        reviews.push({
          ...review,
          shopName: shop.name,
          area: shop.area,
          tags: shop.tags,
          shopIsFavorite: shop.isFavorite,
          shopImages: shop.images,
        });
      });
    });
    return reviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [shops]);

  // Xử lý Lọc & Sắp xếp
  const {
    search, setSearch,
    filterTags, setFilterTags,
    filterArea, setFilterArea,
    sortBy, setSortBy,
    filtered: filteredReviews,
  } = useDiaryFilter(allReviews, shops);

  // Quản lý Modal
  const [isReviewModalOpen, setIsReviewModalOpen]   = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen]   = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen]   = useState(false);
  const [reviewToDelete, setReviewToDelete]         = useState<{ shopId: string; reviewId: string } | null>(null);
  const [selectedShopForDetail, setSelectedShopForDetail] = useState<Shop | null>(null);
  const [editingReview, setEditingReview]           = useState<{ shopId: string; review: Review } | null>(null);
  const { showNotification } = useGlobalNotification();

  // Lấy các khu vực đã review
  const dynamicAreas = useMemo<string[]>(
    () => ['all', ...Array.from(new Set(shops.map(s => s.area))).filter(Boolean)],
    [shops],
  );

  // Xử lý sự kiện
  const handleEdit = (shopId: string, review: Review) => {
    setEditingReview({ shopId, review });
    setIsReviewModalOpen(true);
  };

  const handleDeleteClick = (e: React.MouseEvent, shopId: string, reviewId: string) => {
    e.stopPropagation();
    setReviewToDelete({ shopId, reviewId });
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (reviewToDelete) {
      deleteReview(reviewToDelete.shopId, reviewToDelete.reviewId);
      setIsDeleteModalOpen(false);
      setReviewToDelete(null);
      showNotification('Đã xoá nhật ký thành công!', 'delete');
    }
  };

  const handleSave = (reviewData: Omit<Review, 'id'>) => {
    if (editingReview) {
      editReview(editingReview.shopId, editingReview.review.id, reviewData);
      showNotification('Đã cập nhật nhật ký thành công!', 'success');
    } else {
      saveReview(reviewData);
      showNotification('Đã lưu nhật ký mới thành công!', 'success');
    }
    setIsReviewModalOpen(false);
    setEditingReview(null);
  };

  // Danh mục tag dùng lọc
  const tags = FILTER_TAGS.map(t => ({
    id: t.id,
    label: language === 'vi' ? t.labelVi : t.labelEn,
    icon: t.icon,
  }));

  return (
    <PageContainer>
      <PageHeader
        title={language === 'vi' ? 'Nhật Ký Trải Nghiệm' : 'Experience Diary'}
        subtitle={language === 'vi' ? 'Lưu giữ những khoảnh khắc đáng nhớ' : 'Preserving your memorable moments'}
        actions={
          <div className="flex flex-row items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-sub group-focus-within:text-dusty-rose transition-colors z-10" size={14} />
              <Input
                variant="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={language === 'vi' ? 'Tìm tên quán, món ăn...' : 'Search places, dishes...'}
              />
            </div>
            <Button
              variant="sage"
              onClick={() => { setEditingReview(null); setIsReviewModalOpen(true); }}
              icon={<Plus size={14} />}
              className="flex-shrink-0 h-[38px] w-[38px] sm:w-auto !p-0 sm:!px-4 flex items-center justify-center !text-xs whitespace-nowrap"
            >
              <span className="hidden sm:inline">{language === 'vi' ? 'Viết nhật ký' : 'Write Diary'}</span>
            </Button>
          </div>
        }
      >
        <FilterBar
          hasStatusFilter={false}
          tags={tags}
          filterTags={filterTags}
          onFilterTagsChange={setFilterTags}
          areas={dynamicAreas}
          filterArea={filterArea}
          onFilterAreaChange={setFilterArea}
          sortBy={sortBy}
          onSortByChange={setSortBy as (v: string) => void}
          sortOptions={[
            { value: 'newest',      labelEn: 'Newest',         labelVi: 'Mới nhất' },
            { value: 'oldest',      labelEn: 'Oldest',         labelVi: 'Cũ nhất' },
            { value: 'rating-high', labelEn: 'Highest rating', labelVi: 'Đánh giá cao nhất' },
            { value: 'rating-low',  labelEn: 'Lowest rating',  labelVi: 'Đánh giá thấp nhất' },
            { value: 'favorites-first', labelEn: 'Favorite', labelVi: 'Yêu thích' },
          ]}
        />
      </PageHeader>

      <div className="flex-1 pb-20 space-y-8 overflow-y-auto scrollbar-hide">
        {filteredReviews.length === 0 ? (
          <EmptyState
            icon={<Calendar size={32} />}
            title={language === 'vi' ? 'Chưa có kỷ niệm nào' : 'No memories yet'}
            description={language === 'vi'
              ? 'Hãy bắt đầu viết nhật ký cho những lần ghé thăm của bạn!'
              : 'Start writing diaries for your visits!'}
          />
        ) : (
          <div className="relative space-y-10 before:absolute before:inset-0 before:left-5 md:before:left-10 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-dusty-rose/20 before:via-sage-green/20 before:to-transparent">
            {filteredReviews.map((review, index) => (
              <div
                key={review.id}
                className="relative flex items-start justify-start pl-12 md:pl-24 group animate-[fade-in-up_0.5s_ease-out_backwards]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Chấm phân cách */}
                <div className="absolute left-0 top-6 flex items-center justify-center w-10 h-10 rounded-full border-4 border-dusty-rose/20 bg-white text-dusty-rose shadow-xl z-10 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(224,138,153,0.4)] group-hover:bg-dusty-rose group-hover:text-white group-hover:border-dusty-rose">
                  <Calendar size={18} className="group-hover:animate-[bounce_0.5s_infinite]" />
                </div>

                <div className="w-full bg-white p-3 md:p-4 mb-2 rounded-[2rem] border border-dusty-rose/10 shadow-pink-soft hover-lift transition-all duration-500">
                  <div className="flex flex-col lg:flex-row gap-4 items-stretch">
                    {/* Hình ảnh */}
                    <div className="w-full sm:w-[160px] lg:w-[200px] shrink-0 mx-auto sm:mx-0">
                      <div className="relative group/gallery h-full">
                        {(() => {
                          const revImgs = review.images || [];
                          const shopImgs = review.shopImages || [];
                          // Tổng hợp tất cả ảnh (nhật ký + quán) và loại bỏ trùng lặp
                          const combinedDiaryImages = Array.from(new Set([...revImgs, ...shopImgs]));
                          const displayImages = combinedDiaryImages.length > 0 
                            ? combinedDiaryImages 
                            : ['https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop'];

                          return (
                            <>
                              <div className="flex overflow-x-auto scrollbar-hide md:hover:scrollbar-default snap-x snap-mandatory scroll-smooth rounded-[1.5rem] border border-dusty-rose/20 shadow-inner h-full aspect-[4/3] sm:aspect-square">
                                {displayImages.map((img, i) =>
                                  img ? (
                                    <div key={i} className="relative w-full h-full overflow-hidden shrink-0 snap-center">
                                      <img 
                                        src={img} 
                                        alt={`Review ${i}`} 
                                        className="w-full h-full object-cover bg-gray-50 text-[0px]" 
                                        referrerPolicy="no-referrer"
                                        onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop'; }}
                                      />
                                    </div>
                                  ) : null,
                                )}
                              </div>
                              {displayImages.length > 1 && (
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 pointer-events-none">
                                  {displayImages.map((_, i) => (
                                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/80 shadow-sm" />
                                  ))}
                                </div>
                              )}
                            </>
                          );
                        })()}
                      </div>
                    </div>

                    {/* Nội dung */}
                    <div className="flex-1 flex flex-col min-w-0 justify-between py-0.5 mt-3 sm:mt-0 gap-2 sm:gap-0">
                      {/* Tiêu đề */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-1.5 border-b border-dusty-rose/10 shrink-0">
                        <div className="min-w-0">
                          <h3 className="font-black text-lg sm:text-xl text-dusty-rose leading-none tracking-tight mb-0.5 truncate">
                            {review.shopName}
                          </h3>
                          <div className="flex items-center gap-1.5 text-text-sub text-[8px] sm:text-[9px] font-black uppercase tracking-widest mt-1">
                            <MapPin size={9} className="text-dusty-rose" />
                            <span>{translateArea(review.area, language as 'vi' | 'en')}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <time className="text-[9px] font-black tracking-widest text-dusty-rose/60 bg-bg-main px-2.5 py-1 rounded-full">
                            {new Date(review.date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                          </time>
                          <div className="flex gap-0.5">
                            <button
                              onClick={(e) => { e.stopPropagation(); handleEdit(review.shopId, review); }}
                              className="p-2 text-text-sub hover:text-dusty-rose hover:bg-bg-main rounded-lg transition-all outline-none"
                            >
                              <Edit3 size={16} />
                            </button>
                            <button
                              onClick={(e) => handleDeleteClick(e, review.shopId, review.id)}
                              className="p-2 text-text-sub hover:text-red-500 hover:bg-red-50 rounded-lg transition-all outline-none"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Đánh giá điểm */}
                      <div className="grid grid-cols-3 gap-3 sm:gap-4">
                        <div className="flex flex-col justify-center px-2 py-2 sm:px-2.5 sm:py-2.5 rounded-[1.25rem] border border-dusty-rose/20 bg-white/50 text-left hover:bg-white hover:shadow-sm transition-all">
                          <span className="text-[7px] font-black text-text-sub uppercase tracking-widest mb-1 leading-none">
                            {language === 'vi' ? 'Không gian' : 'Space'}
                          </span>
                          <StarDisplay value={review.spaceRating} size={12} />
                        </div>
                        <div className="flex flex-col justify-center px-2 py-2 sm:px-2.5 sm:py-2.5 rounded-[1.25rem] border border-dusty-rose/20 bg-white/50 text-left hover:bg-white hover:shadow-sm transition-all">
                          <span className="text-[7px] font-black text-text-sub uppercase tracking-widest mb-1 leading-none">
                            {language === 'vi' ? 'Hương vị' : 'Taste'}
                          </span>
                          <StarDisplay value={review.foodRating} size={12} />
                        </div>
                        <div className="flex flex-col justify-center px-2 py-2 sm:px-2.5 sm:py-2.5 rounded-[1.25rem] border border-dusty-rose/20 bg-white/50 items-center text-center hover:bg-white hover:shadow-sm transition-all">
                          <span className="text-[7px] font-black text-text-sub uppercase tracking-widest mb-1 leading-none">
                            {language === 'vi' ? 'Chi phí' : 'Cost'}
                          </span>
                          <span className="text-[11px] sm:text-xs font-black text-dusty-rose tracking-tight leading-none mt-0.5">
                            {review.price ? new Intl.NumberFormat('vi-VN').format(review.price) : '---'}
                            <span className="text-[9px] ml-0.5 uppercase tracking-tighter">đ</span>
                          </span>
                        </div>
                      </div>

                      {/* Ghi chú */}
                      <div className="relative mt-3 sm:mt-4">
                        <span className="absolute -top-1.5 left-4 px-2 bg-white text-[7px] font-black text-dusty-rose/60 uppercase tracking-widest rounded-full border border-dusty-rose/10 shadow-sm z-10 hover:text-dusty-rose transition-colors">
                          {language === 'vi' ? 'Cảm nhận' : 'Note'}
                        </span>
                        <div className="bg-white/40 px-4 py-3 md:px-4 md:py-3.5 rounded-[1.25rem] border border-dusty-rose/15 relative hover:bg-white transition-colors">
                          <p className="text-text-main text-xs italic leading-relaxed">"{review.note}"</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cửa sổ Popup */}
      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => { setIsReviewModalOpen(false); setEditingReview(null); }}
        onSave={handleSave}
        shops={shops}
        initialData={editingReview?.review}
        shopId={editingReview?.shopId}
        onRequestAddShop={() => setIsAddShopModalOpen(true)}
      />
      <ShopDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => { setIsDetailModalOpen(false); setSelectedShopForDetail(null); }}
        shop={selectedShopForDetail}
        onToggleFavorite={toggleFavorite}
        onAddReview={() => {
          setEditingReview(null);
          setIsDetailModalOpen(false);
          setIsReviewModalOpen(true);
        }}
      />
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title={language === 'vi' ? 'Xoá nhật ký' : 'Delete diary'}
        message={language === 'vi' ? 'Bạn có chắc chắn muốn xoá nhật ký này không?' : 'Are you sure you want to delete this diary entry?'}
        confirmText={language === 'vi' ? 'Xoá ngay' : 'Delete'}
        confirmVariant="danger"
      />
      <AddShopModal
        isOpen={isAddShopModalOpen}
        onClose={() => setIsAddShopModalOpen(false)}
        onAdd={shop => {
          addShop(shop);
          showNotification(language === 'vi' ? 'Đã thêm quán mới thành công!' : 'Place added successfully!', 'success');
          setIsAddShopModalOpen(false);
          setIsReviewModalOpen(true);
        }}
      />
    </PageContainer>
  );
}
