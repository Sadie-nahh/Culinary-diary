import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Search, 
  Calendar, 
  User as UserIcon, 
  LogOut,
  Menu,

  BarChart3,


  Sun,
  Moon,
  Globe
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { User } from '@/src/types';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import ConfirmModal from './ConfirmModal';
import Logo from './Logo';

interface SidebarProps {
  user: User | null;
  onLogout: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({ user, onLogout, isCollapsed, onToggleCollapse }: SidebarProps) {
  const location = useLocation();
 
  const [isOpen, setIsOpen] = useState(false);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);

  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: t('sidebar.home'), path: '/', icon: Search },
    { name: t('sidebar.diary'), path: '/diary', icon: Calendar },
    { name: t('sidebar.stats'), path: '/stats', icon: BarChart3 },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-full shadow-lg border border-dusty-rose/20 text-dusty-rose"
        >
          <Menu size={24} />
        </button>
      )}

      
      {isOpen && (
        <div 
          className="fixed inset-0 bg-text-main/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      
      <aside className={cn(
        "fixed top-0 left-0 h-full bg-white dark:bg-bg-main backdrop-blur-md border-r border-dusty-rose/20 z-40 transition-all duration-300 ease-in-out lg:translate-x-0 flex flex-col shadow-premium lg:rounded-r-[2.5rem]",
        isOpen ? "translate-x-0 rounded-r-[2.5rem]" : "-translate-x-full",
        isCollapsed ? "w-24" : "w-64"
      )}>
        

        <div className={cn("transition-all cursor-pointer select-none", isCollapsed ? "px-2 pt-8 pb-2" : "px-6 pt-6 pb-2")}>
          <div onClick={onToggleCollapse} className={cn("flex group items-center", isCollapsed ? "flex-col justify-center gap-2" : "flex-row gap-3")}>
            <div className="group-hover:scale-110 transition-all duration-300 shrink-0 flex justify-center mt-1">
               <Logo size={isCollapsed ? 48 : 56} />
            </div>
            {!isCollapsed && (
              <div className="text-left flex items-center shrink-0">
                <h1 className={cn(
                  "font-black tracking-tight group-hover:text-dusty-rose transition-colors leading-none pt-0.5 text-text-main",
                  language === 'vi' ? "text-2xl" : "text-lg"
                )}>
                  {language === 'vi' ? 'Quán quen' : 'Regular Spots'}
                </h1>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 font-black text-sm uppercase tracking-widest press-effect",
                isActive(item.path) 
                  ? "bg-dusty-rose/10 text-dusty-rose border border-dusty-rose/20 shadow-card" 
                  : "text-text-sub hover:bg-warm-cream hover:text-dusty-rose",
                isCollapsed && "justify-center px-0"
              )}
              title={isCollapsed ? item.name : ""}
            >
              <item.icon size={20} />
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-dusty-rose/10 flex flex-col gap-3">
          
          {!isCollapsed ? (
            <div className="flex gap-2 w-full">
              <button
                onClick={toggleTheme}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-dusty-rose/30 shadow-sm hover:border-dusty-rose transition-all text-text-sub hover:text-dusty-rose press-effect"
                title="Chuyển đổi Sáng/Tối"
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <button
                onClick={toggleLanguage}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/5 border border-dusty-rose/30 shadow-sm hover:border-dusty-rose transition-all text-text-sub hover:text-dusty-rose font-black text-xs press-effect"
                title="Chuyển đổi Ngôn ngữ"
              >
                <Globe size={14} className="mr-0.5" />
                {language.toUpperCase()}
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 w-full">
              <button onClick={toggleTheme} className="w-10 h-10 rounded-xl bg-white border border-dusty-rose/10 overflow-hidden shadow-card flex items-center justify-center text-text-sub hover:text-dusty-rose press-effect">
                {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
              </button>
              <button onClick={toggleLanguage} className="w-10 h-10 rounded-xl bg-white border border-dusty-rose/10 overflow-hidden shadow-card flex items-center justify-center text-text-sub hover:text-dusty-rose font-black text-[10px] press-effect">
                {language.toUpperCase()}
              </button>
            </div>
          )}

          {user ? (
            <div className={cn("bg-dusty-rose/10 rounded-[1.25rem] p-2 border border-dusty-rose/5 shadow-inner", isCollapsed && "bg-transparent border-none p-0")}>
              {!isCollapsed ? (
                <>
                  <Link
                    to="/user"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 p-1 group mb-2 press-effect"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white border border-dusty-rose/20 overflow-hidden shadow-card group-hover:border-dusty-rose transition-colors">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-dusty-rose">
                          <UserIcon size={24} />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-sm truncate text-text-main">{user.displayName}</p>
                      <p className="text-dusty-rose font-black text-[10px] truncate uppercase tracking-widest">@{user.username}</p>
                    </div>
                  </Link>

                  <button
                    onClick={() => setIsLogoutConfirmOpen(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/60 text-red-500 hover:bg-white transition-all font-black text-[10px] uppercase tracking-widest border border-white shadow-sm press-effect"
                  >
                    <LogOut size={14} />
                    <span>{t('sidebar.logout')}</span>
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Link to="/user" className="w-10 h-10 rounded-xl bg-white border border-dusty-rose/10 overflow-hidden shadow-card flex items-center justify-center text-dusty-rose press-effect">
                    <UserIcon size={20} />
                  </Link>
                  <button 
                    onClick={() => setIsLogoutConfirmOpen(true)}
                    className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-500 hover:bg-red-100 transition-colors shadow-card press-effect"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className={cn(
                "flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-dusty-rose text-white font-black shadow-rose-lg hover:scale-[1.02] transition-all text-xs uppercase tracking-widest press-effect border border-white/20",
                isCollapsed && "px-0"
              )}
            >
              <UserIcon size={20} />
              {!isCollapsed && <span>{language === 'vi' ? 'Đăng nhập' : 'Login'}</span>}
            </Link>
          )}
        </div>
      </aside>

      <ConfirmModal
        isOpen={isLogoutConfirmOpen}
        onClose={() => setIsLogoutConfirmOpen(false)}
        onConfirm={() => {
          setIsLogoutConfirmOpen(false);
          onLogout();
        }}
        title={language === 'vi' ? "Đăng xuất" : "Logout"}
        message={language === 'vi' ? "Bạn có chắc chắn muốn đăng xuất khỏi ứng dụng?" : "Are you sure you want to log out?"}
        confirmText={language === 'vi' ? "Đăng xuất" : "Logout"}
        confirmVariant="danger"
      />
    </>
  );
}
