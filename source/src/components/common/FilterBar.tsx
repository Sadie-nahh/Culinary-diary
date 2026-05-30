import React from 'react';
import { MapPin, ArrowUpDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useLanguage } from '../../contexts/LanguageContext';
import { ShopStatus } from '../../types/index';
import { translateArea } from '../../utils/translateArea';

export interface FilterBarProps {
  /* Bộ lọc trạng thái */
  hasStatusFilter?: boolean;
  filterStatus?: ShopStatus;
  onFilterStatusChange?: (status: ShopStatus) => void;

  // Tags filter
  tags: { id: string; label: string; icon: React.ReactNode | string | null }[];
  filterTags: string[];
  onFilterTagsChange: (tags: string[]) => void;

  // Area filter
  areas: string[];
  filterArea: string;
  onFilterAreaChange: (area: string) => void;

  // Sort filter
  sortBy: string;
  onSortByChange: (sortBy: string) => void;
  sortOptions?: { value: string; labelEn: string; labelVi: string }[];
}

const STATUS_LABELS: Record<ShopStatus, { vi: string; en: string }> = {
  all:          { vi: 'Tất cả',   en: 'All' },
  'want-to-go': { vi: 'Muốn đi', en: 'Want to go' },
  visited:      { vi: 'Đã đi',   en: 'Visited' },
  favorites:    { vi: 'Yêu thích', en: 'Favorites' },
};

const DEFAULT_SORT_OPTIONS = [
  { value: 'newest',      labelVi: 'Mới nhất',          labelEn: 'Newest' },
  { value: 'oldest',      labelVi: 'Cũ nhất',           labelEn: 'Oldest' },
  { value: 'rating-high', labelVi: 'Đánh giá cao nhất', labelEn: 'Highest rating' },
  { value: 'rating-low',  labelVi: 'Đánh giá thấp nhất', labelEn: 'Lowest rating' },
];

export default function FilterBar({
  hasStatusFilter = false,
  filterStatus = 'all',
  onFilterStatusChange,
  tags,
  filterTags,
  onFilterTagsChange,
  areas,
  filterArea,
  onFilterAreaChange,
  sortBy,
  onSortByChange,
  sortOptions = DEFAULT_SORT_OPTIONS,
}: FilterBarProps) {
  const { language } = useLanguage();

  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full">

      {/* Bộ lọc trạng thái */}
      {hasStatusFilter && onFilterStatusChange && (
        <div className="flex bg-white p-1 rounded-xl border-2 border-dusty-rose/20 shadow-sm flex-auto min-w-[280px] max-w-[400px]">
          {(['all', 'want-to-go', 'visited', 'favorites'] as ShopStatus[]).map(status => (
            <button
              key={status}
              onClick={() => onFilterStatusChange(status)}
              className={cn(
                'flex-1 px-2 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all whitespace-nowrap press-effect flex items-center justify-center',
                filterStatus === status
                  ? status === 'all'
                    ? 'bg-coffee-brown text-white shadow-brown-lg'
                    : 'bg-dusty-rose text-white shadow-rose-lg'
                  : 'text-text-sub hover:text-text-main hover:bg-warm-cream',
              )}
            >
              {language === 'vi' ? STATUS_LABELS[status].vi : STATUS_LABELS[status].en}
            </button>
          ))}
        </div>
      )}

      {/* Wrapper cho Bộ lọc nhãn và Area/Sort để luôn cùng 1 hàng trên mobile */}
      <div className="flex items-center gap-2 sm:gap-4 flex-auto min-w-[280px]">
        {/* Bộ lọc nhãn */}
        <div className="flex bg-white p-1 rounded-xl border-2 border-sage-green/30 shadow-sm flex-1 min-w-0 max-w-[400px]">
        <div className="flex items-center overflow-x-auto scrollbar-hide snap-x snap-mandatory w-full">
          {/* "All" tag button */}
          <button
            onClick={() => onFilterTagsChange([])}
            className={cn(
              'shrink-0 w-1/4 px-2 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all whitespace-nowrap snap-start press-effect flex items-center justify-center',
              filterTags.length === 0
                ? 'bg-coffee-brown text-white shadow-brown-lg'
                : 'text-text-sub hover:text-text-main hover:bg-warm-cream',
            )}
          >
            #{language === 'vi' ? 'Tất cả' : 'All'}
          </button>

          {/* Individual tags */}
          {tags.filter(t => t.id !== 'all').map(tag => {
            const isSelected = filterTags.includes(tag.id);
            return (
              <button
                key={tag.id}
                onClick={() =>
                  onFilterTagsChange(
                    isSelected
                      ? filterTags.filter(t => t !== tag.id)
                      : [...filterTags, tag.id],
                  )
                }
                className={cn(
                  'shrink-0 w-1/4 px-2 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all whitespace-nowrap snap-start press-effect flex items-center justify-center',
                  isSelected
                    ? 'bg-sage-green text-white shadow-sage-lg'
                    : 'text-text-sub hover:text-text-main hover:bg-warm-cream',
                )}
              >
                <span className="truncate">#{tag.label}</span>
              </button>
            );
          })}
        </div>
      </div>

        {/* Area + Sort */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
        {/* Area */}
        <div className="relative group">
          <select
            value={filterArea}
            onChange={(e) => onFilterAreaChange(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            title={language === 'vi' ? 'Lọc theo khu vực' : 'Filter by area'}
          >
            {areas.map(area => (
              <option key={area} value={area}>
                {area === 'all'
                  ? language === 'vi' ? 'Tất cả khu vực' : 'All areas'
                  : translateArea(area, language as 'vi' | 'en')}
              </option>
            ))}
          </select>
          <div
            className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center transition-all border-2 shadow-sm press-effect',
              filterArea !== 'all'
                ? 'bg-dusty-rose text-white border-dusty-rose shadow-[0_0_20px_rgba(224,138,153,0.3)]'
                : 'bg-white text-dusty-rose border-dusty-rose/20 group-hover:border-dusty-rose/40 hover:bg-dusty-rose/5',
            )}
          >
            <MapPin size={18} />
          </div>
        </div>

        {/* Sort */}
        <div className="relative group">
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            title={language === 'vi' ? 'Sắp xếp' : 'Sort'}
          >
            {sortOptions.map(opt => (
              <option key={opt.value} value={opt.value}>
                {language === 'vi' ? opt.labelVi : opt.labelEn}
              </option>
            ))}
          </select>
          <div
            className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center transition-all border-2 shadow-sm press-effect',
              sortBy !== 'newest'
                ? 'bg-sage-green text-white border-sage-green shadow-[0_0_20px_rgba(127,151,120,0.3)]'
                : 'bg-white text-sage-green border-sage-green/20 group-hover:border-sage-green/40 hover:bg-sage-green/5',
            )}
          >
            <ArrowUpDown size={18} />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
