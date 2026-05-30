
import { Star, AlertCircle, Edit3 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Shop, Language } from '../../types/index';
import { translateArea } from '../../utils/translateArea';

interface MissingReviewsListProps {
  missingReviews: Shop[];
  language: string;
  completionRate: number;
  totalVisited: number;
  onReview: (shop: Shop) => void;
}

export default function MissingReviewsList({
  missingReviews,
  language,
  completionRate,
  totalVisited,
  onReview,
}: MissingReviewsListProps) {
  const lang = language as Language;
  const noReviewCount = missingReviews.length;

  return (
    <div className="lg:col-span-2 space-y-6 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-black text-text-main tracking-tight">
            {language === 'vi' ? 'Góc khuyết' : 'Pending Reviews'}
          </h2>
          <div className="px-3 py-1 bg-red-50 text-red-500 rounded-full text-[10px] font-black uppercase tracking-tighter">
            {noReviewCount} {language === 'vi' ? 'quán chưa đánh giá' : 'places unreviewed'}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-4 lg:p-5 border-2 border-dusty-rose/30 shadow-pink-soft flex-1 flex flex-col h-fit">
        {/* Completion Rate at the top */}
        <div className="mb-4 pb-4 border-b border-dusty-rose/20 shrink-0">
          <div className="flex items-end justify-between mb-3">
            <div>
              <span className="block text-[10px] font-black text-text-sub uppercase tracking-widest mb-1">
                {language === 'vi' ? 'Tiến độ hoàn thành nhật ký' : 'Diary completion rate'}
              </span>
              <span className="text-3xl font-black text-sage-green">{completionRate}%</span>
            </div>
            <div className="text-right">
              <span className="block text-[10px] font-black text-text-sub uppercase tracking-widest mb-1">
                {language === 'vi' ? 'Đã viết' : 'Written'}
              </span>
              <span className="text-xl font-black text-text-main">
                {totalVisited - noReviewCount} / {totalVisited}
              </span>
            </div>
          </div>
          <div className="h-3 bg-bg-main rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-sage-green rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(163,177,138,0.3)]"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mb-6 text-dusty-rose">
          <AlertCircle size={24} />
          <div>
            <h3 className="text-lg font-black text-text-main">
              {language === 'vi' ? 'Danh sách cần review' : 'Needs review'}
            </h3>
            <p className="text-text-sub text-[10px] font-bold uppercase tracking-widest">
              {language === 'vi' ? 'Đừng để kỷ niệm phai mờ' : "Don't let memories fade"}
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar max-h-[500px]">
          {missingReviews.length === 0 ? (
            <div className="h-full py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-sage-green/10 flex items-center justify-center text-sage-green shadow-inner">
                <Star size={40} fill="currentColor" />
              </div>
              <div>
                <p className="text-text-main font-black text-lg">
                  {language === 'vi' ? 'Tuyệt vời!' : 'Awesome!'}
                </p>
                <p className="text-text-sub text-xs font-bold italic max-w-[200px] mx-auto">
                  {language === 'vi'
                    ? 'Bạn đã viết review cho tất cả các quán đã đi. Hãy tiếp tục hành trình nhé!'
                    : "You've reviewed all visited places. Keep the journey going!"}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {missingReviews.slice(0, 5).map((shop, i) => (
                  <div
                    key={shop.id}
                    className="relative bg-bg-main/50 p-4 rounded-2xl border border-dusty-rose/5 flex items-center gap-4 hover:scale-[1.02] transition-all duration-300 cursor-pointer group/item overflow-hidden"
                  >
                    {/* Hover Background Layer */}
                    <div className="absolute inset-0 bg-coffee-brown opacity-0 group-hover/item:opacity-100 transition-opacity duration-300" />

                    <div
                      className={cn(
                        'relative z-10 w-10 h-10 rounded-xl bg-white flex items-center justify-center text-sm font-black shrink-0 border transition-colors duration-300',
                        'text-dusty-rose border-dusty-rose/20 group-hover/item:text-coffee-brown group-hover/item:border-white',
                      )}
                    >
                      {i + 1}
                    </div>
                    {shop.images?.[0] && (
                      <div className="relative z-10 w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-white shadow-sm">
                        <img
                          src={shop.images[0]}
                          alt={shop.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="relative z-10 flex-1 min-w-0">
                      <h3 className="font-bold text-sm text-text-main truncate group-hover/item:text-white transition-colors duration-300">
                        {shop.name}
                      </h3>
                      <p className="text-text-sub text-[10px] font-bold uppercase tracking-tighter group-hover/item:text-white/70 transition-colors duration-300">
                        {translateArea(shop.area, lang)}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onReview(shop);
                      }}
                      className={cn(
                        'relative z-10 shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-white font-black text-[10px] uppercase tracking-widest transition-all shadow-lg',
                        'bg-dusty-rose shadow-dusty-rose/20 group-hover/item:bg-white group-hover/item:text-coffee-brown group-hover/item:shadow-none',
                      )}
                    >
                      <Edit3 size={12} />
                      <span>{language === 'vi' ? 'Đánh giá' : 'Review'}</span>
                    </button>
                  </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
