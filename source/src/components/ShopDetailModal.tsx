
import { useState, useRef, useCallback } from 'react';
import { MapPin, Star, Heart, ExternalLink, Calendar, Check, Plus } from 'lucide-react';
import { Shop} from '../types/index';
import Button from './ui/Button';
import StarDisplay from './common/StarDisplay';
import { cn } from '../lib/utils';
import { useLanguage } from '../contexts/LanguageContext';

interface ShopDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  shop: Shop | null;
  onToggleFavorite: (id: string) => void;
  onAddReview: (shop: Shop) => void;
}

export default function ShopDetailModal({ isOpen, onClose, shop, onToggleFavorite, onAddReview }: ShopDetailModalProps) {
  const { language } = useLanguage();

  // Lấy ảnh của quán (được thêm lúc tạo quán)
  const combinedImages = (() => {
    if (!shop) return [];
    const imgs = shop.images || [];
    return imgs.length > 0
      ? imgs
      : ['https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop'];
  })();

  const [activeIndex, setActiveIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = useCallback((i: number) => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
    setActiveIndex(i);
  }, []);

  if (!isOpen || !shop) return null;

  const averageRating = shop.reviews.length > 0
    ? (shop.reviews.reduce((acc, rev) => acc + (rev.spaceRating + rev.foodRating) / 2, 0) / shop.reviews.length).toFixed(1)
    : '0.0';


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-300">
        {/* Header Image Gallery */}
        <div className="relative h-64 sm:h-80 shrink-0 group">
          <div
            ref={sliderRef}
            className="flex h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide"
            onScroll={(e) => {
              const el = e.currentTarget;
              setActiveIndex(Math.round(el.scrollLeft / el.clientWidth));
            }}
          >
            {combinedImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${shop.name} ${i}`}
                className="w-full h-full object-cover shrink-0 snap-center min-w-full bg-gray-50 text-[0px]"
                referrerPolicy="no-referrer"
                onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop'; }}
              />
            ))}
          </div>

          <button
            onClick={() => onToggleFavorite(shop.id)}
            className={cn(
              "absolute top-6 right-6 p-3 rounded-xl backdrop-blur-md transition-all shadow-lg z-10",
              shop.isFavorite
                ? "bg-dusty-rose text-white scale-110"
                : "bg-white/80 text-text-main hover:text-dusty-rose"
            )}
          >
            <Heart size={20} fill={shop.isFavorite ? "currentColor" : "none"} />
          </button>

          {combinedImages.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {combinedImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollToIndex(i)}
                  className={cn(
                    'rounded-full transition-all duration-300',
                    i === activeIndex ? 'w-4 h-2 bg-white shadow-md' : 'w-2 h-2 bg-white/50 hover:bg-white/80'
                  )}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                {shop.tags.map(tag => (
                  <span key={tag} className="bg-bg-main text-text-sub text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-lg">
                    #{tag}
                  </span>
                ))}
              </div>
              <h2 className="text-3xl font-black text-text-main tracking-tight mb-2">{shop.name}</h2>
              <div className="flex items-center gap-2 text-text-sub font-bold text-sm">
                <MapPin size={16} className="text-dusty-rose" />
                <span>{shop.area}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-center bg-bg-main p-3 rounded-2xl min-w-[80px]">
                <div className="flex items-center justify-center gap-1 text-yellow-500 mb-1">
                  <Star size={16} fill="currentColor" />
                  <span className="text-lg font-black">{averageRating}</span>
                </div>
                <p className="text-[10px] font-black text-text-sub uppercase tracking-tighter">{shop.reviews.length} {language === 'vi' ? 'đánh giá' : 'reviews'}</p>
              </div>
              {shop.status === 'visited' && (
                <div className="text-center bg-sage-green/10 p-3 rounded-2xl min-w-[80px]">
                  <div className="flex items-center justify-center gap-1 text-sage-green mb-1">
                    <Check size={16} strokeWidth={3} />
                    <span className="text-lg font-black">{shop.visitCount}</span>
                  </div>
                  <p className="text-[10px] font-black text-sage-green uppercase tracking-tighter">{language === 'vi' ? 'Lần ghé thăm' : 'Visits'}</p>
                </div>
              )}
            </div>
          </div>

          {shop.link && (
            <a 
              href={shop.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-4 bg-bg-main text-text-main rounded-2xl font-bold text-sm hover:bg-dusty-rose/10 hover:text-dusty-rose transition-all mb-8 border border-dusty-rose/5"
            >
              <ExternalLink size={18} />
              <span>{language === 'vi' ? 'Xem trên Facebook / Website' : 'Open in Facebook / Website'}</span>
            </a>
          )}

          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-text-main">{language === 'vi' ? 'Nhật ký trải nghiệm' : 'Experience Diary'}</h3>
              <button 
                onClick={() => onAddReview(shop)}
                className="flex items-center gap-2 text-dusty-rose font-black text-sm hover:underline"
              >
                <Plus size={16} strokeWidth={3} />
                <span>{language === 'vi' ? 'Thêm kỷ niệm' : 'Add memory'}</span>
              </button>
            </div>

            {shop.reviews.length === 0 ? (
              <div className="text-center py-12 bg-bg-main rounded-3xl border border-dashed border-dusty-rose/20">
                <p className="text-text-sub font-bold text-sm">{language === 'vi' ? 'Bạn chưa viết nhật ký cho quán này.' : "You haven't written any diaries for this place yet."}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {shop.reviews.map((review) => (
                  <div key={review.id} className="bg-white p-4 rounded-[2rem] border border-dusty-rose/10 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="flex flex-col sm:flex-row gap-4 items-stretch">
                      {/* Left Section: Image Only (Square) - Scaled down */}
                      <div className="sm:w-[28%] shrink-0">
                        <div className="relative group/gallery h-full">
                          {(() => {
                            const displayImgs = review.images?.length > 0
                              ? review.images
                              : (shop.images?.length > 0 ? shop.images : ['https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop']);
                            return (
                              <>
                                <div className="flex overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth rounded-2xl border border-dusty-rose/20 shadow-inner h-full aspect-square">
                                  {displayImgs.map((img: string, i: number) => (
                                    <div key={i} className="relative w-full h-full overflow-hidden shrink-0 snap-center min-w-full">
                                      <img
                                        src={img}
                                        alt={`Đánh giá ${i}`}
                                        className="w-full h-full object-cover bg-gray-50 text-[0px]"
                                        referrerPolicy="no-referrer"
                                        onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop'; }}
                                      />
                                    </div>
                                  ))}
                                </div>
                                {displayImgs.length > 1 && (
                                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                                    {displayImgs.map((_: string, i: number) => (
                                      <div key={i} className="w-1 h-1 rounded-full bg-white/70 shadow-sm" />
                                    ))}
                                  </div>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      </div>

                      {/* Right Section: Full Info - Scaled down */}
                      <div className="flex-1 flex flex-col min-w-0 justify-between">
                        {/* Header: Date only */}
                        <div className="flex items-center justify-between mb-2 pb-2 border-b border-dusty-rose/20">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-dusty-rose/10 flex items-center justify-center text-dusty-rose">
                              <Calendar size={12} />
                            </div>
                            <time className="text-[9px] font-black tracking-widest text-dusty-rose uppercase">
                              {new Date(review.date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                            </time>
                          </div>
                        </div>

                        {/* Body: Ratings & Price (Horizontal) - Compact */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2">
                          <div className="sm:col-span-2 grid grid-cols-2 gap-2">
                            <div className="flex flex-col justify-center bg-bg-main/30 p-2 rounded-xl border border-dusty-rose/5">
                              <span className="text-[7px] font-black text-text-sub uppercase tracking-widest mb-1">{language === 'vi' ? 'Không gian' : 'Space'}</span>
                              <StarDisplay value={review.spaceRating} size={9} />
                            </div>
                            <div className="flex flex-col justify-center bg-bg-main/30 p-2 rounded-xl border border-dusty-rose/5">
                              <span className="text-[7px] font-black text-text-sub uppercase tracking-widest mb-1">{language === 'vi' ? 'Hương vị' : 'Taste'}</span>
                              <StarDisplay value={review.foodRating} size={9} />
                            </div>
                          </div>

                          {review.price && (
                            <div className="bg-dusty-rose/5 p-2 rounded-xl border border-dusty-rose/10 flex flex-col justify-center items-center text-center">
                              <span className="text-[7px] font-black text-text-sub uppercase tracking-widest mb-0.5">{language === 'vi' ? 'Chi phí' : 'Cost'}</span>
                              <span className="text-xs font-black text-dusty-rose tracking-tight">
                                {new Intl.NumberFormat('vi-VN').format(review.price)}
                                <span className="text-[8px] ml-0.5 uppercase">đ</span>
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Note Section - Compact */}
                        <div className="relative">
                          <div className="bg-bg-main/50 p-2.5 rounded-xl border border-dusty-rose/5 min-h-[40px] relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-0.5 h-full bg-dusty-rose/20" />
                            <p className="text-[10px] text-text-main font-medium leading-relaxed italic relative z-10 line-clamp-2">
                              "{review.note}"
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-6 bg-bg-main/50 border-t border-dusty-rose/5 flex justify-end gap-3">
          <Button 
            variant="dark" 
            size="xs" 
            onClick={onClose}
          >
            {language === 'vi' ? 'Hủy' : 'Cancel'}
          </Button>
          <Button 
            variant="sage" 
            size="xs" 
            onClick={() => onAddReview(shop)}
          >
            {shop.status === 'visited' ? (language === 'vi' ? 'Đánh giá' : 'Review') : (language === 'vi' ? 'Ghé thăm' : 'Visit')}
          </Button>
        </div>
      </div>
    </div>
  );
}
