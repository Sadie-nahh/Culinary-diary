import { Shop } from '../../types/index';
import TopShopCard from './TopShopCard';

interface TopShopsListProps {
  topShops: Shop[];
  language: string;
  totalVisits: number;
}

export default function TopShopsList({ topShops, language, totalVisits }: TopShopsListProps) {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="text-xl font-black text-text-main tracking-tight">
          {language === 'vi' ? 'Quán ruột' : 'Go-To Spots'}
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-dusty-rose/20 to-transparent" />
      </div>

      <div className="space-y-3">
        {topShops.length === 0 ? (
          <div className="p-8 bg-white rounded-3xl border border-dashed border-dusty-rose/20 text-center text-text-sub text-xs font-bold">
            {language === 'vi' ? 'Chưa có dữ liệu quán ruột' : 'No go-to spots data yet'}
          </div>
        ) : (
          topShops.map((shop, i) => (
            <TopShopCard 
              key={shop.id} 
              shop={shop} 
              index={i} 
              totalVisits={totalVisits} 
              language={language} 
            />
          ))
        )}
      </div>
    </section>
  );
}
