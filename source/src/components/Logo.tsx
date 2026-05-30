import React from 'react';
import { cn } from '../lib/utils';
import logoUrl from '../assets/logo.png';
import { useLanguage } from '../contexts/LanguageContext';

interface LogoProps {
  className?: string;
  size?: number | string;
  isCollapsed?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className, size, isCollapsed }) => {
  const { language } = useLanguage();
  return (
    <div 
      className={cn("flex items-center justify-center shrink-0", className)} 
      style={{ width: size || (isCollapsed ? '40px' : '64px'), height: size || (isCollapsed ? '40px' : '64px') }}
    >
      <img 
        src={logoUrl}
        alt={language === 'vi' ? "Sổ Tay Quán Quen Logo" : "Regular Spots Logo"} 
        className="w-full h-full object-contain drop-shadow-md transition-all brightness-110"
        style={{ opacity: 1 }}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    </div>
  );
};

export default Logo;
