import { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';

interface StatCardProps {
  label: string;
  value: number;
  icon: LucideIcon;
  baseColors: string;
  baseIconColors: string;
  hoverClasses: string;
  glowStyle: string;
  path: string;
}

export default function StatCard({
  label,
  value,
  icon: Icon,
  baseColors,
  baseIconColors,
  hoverClasses,
  glowStyle,
  path,
}: StatCardProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(path)}
      className={cn(
        "theme-isolated-light relative rounded-[1.5rem] md:rounded-[2rem] shadow-premium border-2 overflow-hidden p-3 lg:p-4 min-h-[90px] xl:min-h-[100px] flex items-center gap-3 md:gap-4 transition-all duration-300 cursor-pointer hover-lift group active:scale-95 active:shadow-inner",
        baseColors,
        hoverClasses
      )}
    >
  
      <div className="absolute inset-0 bg-white -z-20" />

      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10",
        hoverClasses.split(' ').find(c => c.includes('group-hover:bg-'))?.split(':')[1] || ""
      )} />

      <div className="absolute inset-0 bg-black/0 group-active:bg-black/10 transition-all duration-75 pointer-events-none z-20" />
   
      <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20", glowStyle)} />

      <div
        className={cn(
          'relative z-30 inline-flex p-3 md:p-4 rounded-xl shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-white/30 group-hover:text-white group-active:bg-white/30 group-active:text-white group-hover:-translate-y-1',
          baseIconColors,
        )}
      >
        <Icon className="w-6 h-6 md:w-7 md:h-7 group-hover:animate-bounce" />
      </div>

      <div className="relative z-20 min-w-0 flex-1 transition-colors duration-500">
        <p className="text-2xl md:text-3xl font-black leading-none md:leading-tight mb-1 text-text-main group-hover:text-white transition-colors duration-300">
          {value}
        </p>
        <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest break-words leading-tight whitespace-normal text-text-sub group-hover:text-white/90 transition-colors duration-300">
          {label}
        </p>
      </div>
    </div>
  );
}
