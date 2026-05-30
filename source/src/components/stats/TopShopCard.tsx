import { Shop } from '../../types/index';

interface TopShopCardProps {
  shop: Shop;
  index: number;
  totalVisits: number;
  language: string;
}

export default function TopShopCard({ shop, index, totalVisits, language }: TopShopCardProps) {
  return (
    <div
      className="theme-isolated-light relative rounded-[1.5rem] shadow-premium border-2 border-coffee-brown/30 overflow-hidden p-4 min-h-[80px] flex items-center gap-4 transition-all duration-300 cursor-pointer hover-lift group active:scale-95 active:shadow-inner hover:scale-105 hover:shadow-brown-lg"
    >
      <div className="absolute inset-0 bg-white" />
      
      <div className="absolute inset-0 bg-coffee-brown/[0.05] group-hover:bg-coffee-brown group-active:bg-coffee-brown transition-all duration-500" />
      
      <div className="absolute inset-0 bg-coffee-brown/0 group-active:bg-coffee-brown/40 transition-all duration-75 pointer-events-none z-10" />
      
      <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 shadow-[inset_0_0_20px_rgba(255,255,255,0.5)] pointer-events-none" />
      
      <div className="relative z-10 w-10 h-10 rounded-xl bg-coffee-brown/15 flex items-center justify-center text-lg font-black text-coffee-brown shrink-0 group-hover:bg-white group-hover:text-coffee-brown group-active:bg-white group-active:text-coffee-brown transition-all transform group-hover:rotate-12 shadow-sm">
        {index + 1}
      </div>
      
      <div className="relative z-10 flex-1 min-w-0">
        <h3 className="font-bold text-sm text-text-main truncate group-hover:text-white group-active:text-white transition-colors">
          {shop.name}
        </h3>
        <p className="text-coffee-brown/60 text-[10px] font-bold uppercase tracking-tighter group-hover:text-white/80 group-active:text-white/80 transition-colors">
          {shop.visitCount} {language === 'vi' ? 'lượt ghé thăm' : 'visits'}
        </p>
      </div>

      <div className="relative z-10 text-coffee-brown group-hover:text-white group-active:text-white font-black text-sm pr-1 transition-colors">
        {totalVisits > 0 ? Math.round((shop.visitCount / totalVisits) * 100) : 0}%
      </div>
    </div>
  );
}
