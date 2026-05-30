import React, { useState, useRef, useCallback } from 'react';
import { Heart, Check, Edit3, Trash2, MapPin } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Shop } from '../../types/index';
import { translateArea } from '../../utils/translateArea';
import StarDisplay from '../common/StarDisplay';

interface ShopCardProps {
  key?: React.Key;
  shop: Shop;
  language: string;
  onOpenDetail: () => void;
  onToggleFavorite: (e: React.MouseEvent) => void;
  onReview: (e: React.MouseEvent) => void;
  onDelete: (e: React.MouseEvent) => void;
}

export default function ShopCard({
  shop,
  language,
  onOpenDetail,
  onToggleFavorite,
  onReview,
  onDelete,
}: ShopCardProps) {
  const avgRating =
    shop.reviews.length > 0
      ? shop.reviews.reduce((acc, r) => acc + (r.spaceRating + r.foodRating) / 2, 0) /
        shop.reviews.length
      : 0;

  // Lấy ảnh của quán (được thêm lúc tạo quán)
  const combinedImages = React.useMemo(() => {
    const imgs = shop.images || [];
    return imgs.length > 0
      ? imgs
      : ['https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop'];
  }, [shop.images]);

  // Trạng thái ảnh đang hiển thị
  const [activeIndex, setActiveIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollToIndex = useCallback((i: number) => {
    if (!sliderRef.current) return;
    const child = sliderRef.current.children[i] as HTMLElement;
    if (child) child.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    setActiveIndex(i);
  }, []);

  return (
    <div
      onClick={onOpenDetail}
      className={cn(
        'rounded-3xl border overflow-hidden hover-lift group flex flex-col cursor-pointer press-effect transition-all',
        shop.status === 'visited'
          ? 'bg-white border-sage-green/30 shadow-green-soft'
          : 'bg-white border-dusty-rose/20 shadow-pink-soft',
      )}
    >
      
      <div className="relative h-44 overflow-hidden animate-[pulse_2s_ease-out_1]">
        <div
          ref={sliderRef}
          className="flex h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          onClick={(e) => combinedImages.length > 1 && e.stopPropagation()}
          onScroll={(e) => {
            const el = e.currentTarget;
            const idx = Math.round(el.scrollLeft / el.clientWidth);
            setActiveIndex(idx);
          }}
        >
          {combinedImages.map((img, i) =>
            img ? (
              <div key={i} className="relative w-full h-full overflow-hidden shrink-0 snap-center min-w-full">
                <img
                  src={img}
                  alt={shop.name}
                  onClick={onOpenDetail}
                  className={cn(
                    'w-full h-full object-cover bg-gray-50 text-[0px] cursor-pointer transition-transform duration-700 group-hover:scale-105',
                    shop.status === 'visited' && 'opacity-90',
                  )}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop'; }}
                />
              </div>
            ) : null,
          )}
        </div>

        {combinedImages.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {combinedImages.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); scrollToIndex(i); }}
                className={cn(
                  'rounded-full transition-all duration-300',
                  i === activeIndex ? 'w-3 h-1.5 bg-white shadow-md' : 'w-1.5 h-1.5 bg-white/50'
                )}
              />
            ))}
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        
        <button
          onClick={onToggleFavorite}
          className={cn(
            'absolute top-4 right-4 p-2.5 rounded-xl backdrop-blur-md transition-all shadow-lg z-10 press-effect',
            shop.isFavorite
              ? 'bg-dusty-rose text-white scale-110 shadow-rose-lg'
              : 'bg-white/80 text-text-main hover:text-dusty-rose hover:bg-white',
          )}
        >
          <Heart size={16} fill={shop.isFavorite ? 'currentColor' : 'none'} />
        </button>

        
        <div className="absolute bottom-4 left-4 right-4 flex gap-1.5 z-10 overflow-x-auto scrollbar-hide">
          {shop.tags.map(tag => (
            <span
              key={tag}
              className="bg-white/90 backdrop-blur-md text-text-main text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-lg shadow-sm whitespace-nowrap shrink-0"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      
      <div className="p-3 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0 pr-2">
            <h3 className="font-black text-sm sm:text-lg text-text-main truncate leading-tight group-hover:text-dusty-rose transition-colors">
              {shop.name}
            </h3>
            <div className="flex items-center gap-1.5 text-text-sub text-xs font-medium mt-1">
              <MapPin size={12} className="shrink-0 text-dusty-rose" />
              <span className="truncate">{translateArea(shop.area, language as 'vi' | 'en')}</span>
            </div>
          </div>
          {shop.status === 'visited' && (
            <div className="bg-sage-green/10 text-sage-green px-2 py-1 rounded-lg flex items-center gap-1 shrink-0">
              <Check size={12} strokeWidth={3} />
              <span className="text-[9px] font-black uppercase tracking-tighter">
                {shop.visitCount} {language === 'vi' ? 'lần' : 'times'}
              </span>
            </div>
          )}
        </div>

        
        {shop.reviews.length > 0 && (
          <div className="mb-3">
            <StarDisplay value={Math.round(avgRating)} size={12} />
          </div>
        )}

        
        <div className="mt-auto pt-3 sm:pt-4 border-t border-dusty-rose/20 flex items-center gap-1">
          <button
            onClick={onReview}
            className="flex items-center gap-1.5 px-3 py-2 bg-bg-card text-dusty-rose rounded-lg font-bold text-[10px] hover:bg-dusty-rose hover:text-white transition-all border border-dusty-rose/10 press-effect shadow-sm"
          >
            <Edit3 size={14} />
            <span>{language === 'vi' ? 'Đánh giá' : 'Review'}</span>
          </button>
          <div className="flex items-center gap-1 ml-auto">
            <button
              onClick={onDelete}
              className="p-2 text-text-sub hover:text-red-500 hover:bg-red-50 rounded-lg transition-all press-effect"
            >
              <Trash2 size={16} />
            </button>
            <button
              onClick={onReview}
              className={cn(
                'p-2 rounded-lg transition-all press-effect',
                shop.status === 'visited'
                  ? 'bg-sage-green/15 text-sage-green backdrop-blur-md shadow-sm border border-sage-green/10'
                  : 'text-text-sub hover:text-sage-green hover:bg-sage-green/10',
              )}
              title={language === 'vi' ? 'Đã đi' : 'Visited'}
            >
              <Check size={18} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
