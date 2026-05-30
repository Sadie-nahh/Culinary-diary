import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Search, Plus } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useShopData } from '@/src/hooks/useShopData';
import { useShopFilter } from '../hooks/useFilter';
import { useGlobalNotification } from '../contexts/NotificationContext';
import PageContainer from '@/src/components/layout/PageContainer';
import PageHeader from '@/src/components/layout/PageHeader';
import Input from '@/src/components/ui/Input';
import AddShopModal from '@/src/components/AddShopModal';
import ReviewModal from '@/src/components/ReviewModal';
import ShopDetailModal from '@/src/components/ShopDetailModal';
import ConfirmModal from '@/src/components/ConfirmModal';

import FilterBar from '@/src/components/common/FilterBar';
import ShopCard from '@/src/components/cards/ShopCard';
import EmptyState from '@/src/components/common/EmptyState';
import { Shop } from '../types/index';
import { useLanguage } from '../contexts/LanguageContext';
import { FILTER_TAGS, FILTER_AREAS } from '../constants/data';

export default function Home() {
  const { language } = useLanguage();
  const { shops, addShop, toggleFavorite, deleteShop, saveReview } = useShopData();
  const [searchParams] = useSearchParams();

  // Xử lý lọc và sắp xếp
  const {
    search, setSearch,
    filterStatus, setFilterStatus,
    filterTags, setFilterTags,
    filterArea, setFilterArea,
    sortBy, setSortBy,
    filtered: filteredShops,
  } = useShopFilter(shops);


  // Đồng bộ URL param filter (VD: /?filter=favorites)
  useEffect(() => {
    const filter = searchParams.get('filter');
    if (filter === 'favorites') setFilterStatus('favorites');
  }, [searchParams]);

  // Quản lý Modal
  const [isAddModalOpen, setIsAddModalOpen]       = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedShop, setSelectedShop]           = useState<Shop | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [shopToDelete, setShopToDelete]           = useState<string | null>(null);

  const { showNotification } = useGlobalNotification();
  const [showFAB, setShowFAB] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowFAB(window.scrollY > 200);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Xử lý sự kiện
  const handleDeleteClick = useCallback((e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setShopToDelete(id);
    setIsDeleteModalOpen(true);
  }, []);

  const confirmDelete = useCallback(() => {
    if (shopToDelete) {
      deleteShop(shopToDelete);
      setIsDeleteModalOpen(false);
      setShopToDelete(null);
      showNotification('Đã xoá quán khỏi sổ tay thành công!', 'delete');
    }
  }, [shopToDelete, deleteShop, showNotification]);

  // FilterBar tag list
  const tags = useMemo(() =>
    FILTER_TAGS.map(t => ({
      id: t.id,
      label: language === 'vi' ? t.labelVi : t.labelEn,
      icon: t.icon,
    })),
    [language],
  );

  return (
    <PageContainer>
      <PageHeader
        title={language === 'vi' ? 'Khám Phá & Bộ Sưu Tập' : 'Explore & Collections'}
        subtitle={language === 'vi' ? 'Sổ tay lưu trữ điểm đến của bạn' : 'Your personal spots diary'}
        actions={
          <div className="w-full md:w-72 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-sub group-focus-within:text-dusty-rose transition-colors z-10" size={16} />
            <Input
              variant="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={language === 'vi' ? 'Tìm quán quen...' : 'Find a place...'}
            />
          </div>
        }
      >
        <FilterBar
          hasStatusFilter={true}
          filterStatus={filterStatus}
          onFilterStatusChange={setFilterStatus}
          tags={tags}
          filterTags={filterTags}
          onFilterTagsChange={setFilterTags}
          areas={FILTER_AREAS}
          filterArea={filterArea}
          onFilterAreaChange={setFilterArea}
          sortBy={sortBy}
          onSortByChange={(val) => setSortBy(val as 'newest' | 'oldest' | 'rating-high' | 'rating-low')}
        />
      </PageHeader>

      <div
        className="flex-1 pb-20 overflow-y-auto scrollbar-hide"
        onScroll={(e) => setShowFAB(e.currentTarget.scrollTop > 200)}
      >
        {/* Biểu ngữ gọi hành động */}
        <section className="mb-8">
          <div className="bg-text-main rounded-[2rem] p-6 md:p-8 text-white relative overflow-hidden shadow-2xl shadow-text-main/20 flex flex-col md:flex-row items-center justify-between gap-6 min-h-[120px]">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-xl md:text-2xl font-black tracking-tight mb-1">
                {language === 'vi' ? 'Bạn có quán quen muốn chia sẻ?' : 'Have a favorite place to share?'}
              </h2>
              <p className="text-text-sub text-xxs md:text-xs font-bold opacity-80 uppercase tracking-auth">
                {language === 'vi' ? 'Thêm vào sổ tay cá nhân của bạn ngay.' : 'Add to your personal diary now.'}
              </p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="relative z-10 bg-dusty-rose hover:bg-dusty-rose/90 text-white font-black px-8 py-3 rounded-xl transition-all shadow-rose-lg press-effect text-xs shrink-0 uppercase tracking-wider border-2 border-white/20 hover:scale-105"
            >
              {language === 'vi' ? 'Thêm quán ngay' : 'Add Place Now'}
            </button>
            <div className="absolute right-[-5%] top-[-50%] w-64 h-64 bg-dusty-rose/10 rounded-full blur-3xl" />
            <div className="absolute left-[-5%] bottom-[-50%] w-48 h-48 bg-sage-green/10 rounded-full blur-3xl" />
          </div>
        </section>

        {/* Lưới danh sách */}
        {filteredShops.length === 0 ? (
          <EmptyState
            icon={<Plus size={32} />}
            title={language === 'vi' ? 'Bạn chưa có quán nào' : "You don't have any places yet"}
            description={language === 'vi' ? 'Hãy thêm quán quen đầu tiên của bạn!' : "Let's add your first place!"}
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredShops.map((shop) => (
              <ShopCard
                key={shop.id}
                shop={shop}
                language={language}
                onOpenDetail={() => {
                  setSelectedShop(shop);
                  setIsDetailModalOpen(true);
                }}
                onToggleFavorite={(e) => {
                  e.stopPropagation();
                  toggleFavorite(shop.id);
                }}
                onReview={(e) => {
                  e.stopPropagation();
                  setSelectedShop(shop);
                  setIsReviewModalOpen(true);
                }}
                onDelete={(e) => handleDeleteClick(e, shop.id)}
              />
            ))}
          </div>
        )}

        {/* Nút nổi thêm quán */}
        <button
          onClick={() => setIsAddModalOpen(true)}
          className={`fixed bottom-10 right-10 w-16 h-16 bg-dusty-rose text-white rounded-[2rem] shadow-rose-lg flex items-center justify-center hover:scale-110 press-effect z-30 group border-4 border-white transition-all duration-500 ${
            showFAB ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
          }`}
        >
          <Plus size={32} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>

        {/* Cửa sổ Popup */}
        <AddShopModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={(shop) => {
            addShop(shop);
            showNotification('Đã thêm quán mới thành công!', 'success');
          }}
        />
        <ReviewModal
          isOpen={isReviewModalOpen}
          onClose={() => { setIsReviewModalOpen(false); setSelectedShop(null); }}
          onSave={(review) => {
            saveReview(review);
            showNotification('Đã lưu đánh giá thành công!', 'success');
          }}
          shopName={selectedShop?.name}
          shopId={selectedShop?.id}
        />
        <ShopDetailModal
          isOpen={isDetailModalOpen}
          onClose={() => { setIsDetailModalOpen(false); setSelectedShop(null); }}
          shop={selectedShop}
          onToggleFavorite={toggleFavorite}
          onAddReview={(shop) => {
            setSelectedShop(shop);
            setIsDetailModalOpen(false);
            setIsReviewModalOpen(true);
          }}
        />
        <ConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={confirmDelete}
          title={language === 'vi' ? 'Xoá địa điểm' : 'Delete place'}
          message={
            language === 'vi'
              ? 'Bạn có chắc chắn muốn xoá địa điểm này không? Tất cả nhật ký liên quan cũng sẽ bị xoá.'
              : 'Are you sure you want to delete this place? All related diaries will also be deleted.'
          }
          confirmText={language === 'vi' ? 'Xoá ngay' : 'Delete'}
          confirmVariant="danger"
        />
      </div>
    </PageContainer>
  );
}
