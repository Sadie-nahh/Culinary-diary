import { Sun, Moon, Globe } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

// Nút chuyển theme và ngôn ngữ dùng chung cho các trang xác thực
export default function AuthTopControls() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="fixed top-4 right-4 sm:top-8 sm:right-8 flex gap-2 z-50">
      <button
        onClick={toggleTheme}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white border border-warm-cream shadow-sm flex items-center justify-center text-text-sub hover:text-dusty-rose transition-all press-effect"
        aria-label="Chuyển giao diện sáng/tối"
      >
        {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
      </button>
      <button
        onClick={toggleLanguage}
        className="px-3 sm:px-4 h-10 sm:h-12 rounded-2xl bg-white border border-warm-cream shadow-sm flex items-center justify-center gap-1 text-text-sub hover:text-dusty-rose transition-all press-effect font-black text-xxs sm:text-xs"
        aria-label="Chuyển ngôn ngữ"
      >
        <Globe size={12} />
        {language.toUpperCase()}
      </button>
    </div>
  );
}
