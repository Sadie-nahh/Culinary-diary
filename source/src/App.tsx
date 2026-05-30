import { useState, useEffect } from 'react';
import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Notification from './components/Notification';

// Khởi tạo các trang bằng Lazy Loading để tối ưu hiệu suất
const Home = lazy(() => import('./pages/Home'));
const Diary = lazy(() => import('./pages/Diary'));
const Stats = lazy(() => import('./pages/Stats'));
const UserPage = lazy(() => import('./pages/User'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
import { User } from './types/index';
import { cn } from './lib/utils';
import { getCurrentUser, logout as authLogout, seedDemoUser } from './services/authService';
import { useGlobalNotification } from './contexts/NotificationContext';
import { useLanguage } from './contexts/LanguageContext';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const { notification, showNotification, hideNotification } = useGlobalNotification();
  const { language } = useLanguage();

  // Theo dõi và đồng bộ trạng thái đăng nhập từ LocalStorage
  useEffect(() => {
    const checkAuth = () => {
      seedDemoUser();
      setUser(getCurrentUser());
      setLoading(false);
    };

    checkAuth();
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  // Xử lý luồng đăng xuất
  const handleLogout = () => {
    authLogout();
    setUser(null);
    showNotification(
      language === 'vi' ? 'Đã đăng xuất khỏi tài khoản' : 'Logged out successfully', 
      'delete'
    );
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-main">
        <div className="w-12 h-12 border-4 border-dusty-rose border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Cấu trúc Routing và Layout chính
  return (
    <div className="h-screen bg-bg-main overflow-hidden flex flex-col">
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-bg-main">
          <div className="w-12 h-12 border-4 border-dusty-rose border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
          <Route path="/forgot-password" element={!user ? <ForgotPassword /> : <Navigate to="/" />} />

          <Route
            path="/*"
            element={
              user ? (
                <div className="flex h-full overflow-hidden">
                  <Sidebar
                    user={user}
                    onLogout={handleLogout}
                    isCollapsed={isSidebarCollapsed}
                    onToggleCollapse={() => setIsSidebarCollapsed(prev => !prev)}
                  />

                  <main className={cn(
                    'flex-1 h-full overflow-hidden transition-all duration-300 relative',
                    isSidebarCollapsed ? 'lg:ml-24' : 'lg:ml-64'
                  )}>
                    <Notification 
                      message={notification.message}
                      type={notification.type}
                      isVisible={notification.isVisible}
                      onClose={hideNotification}
                      isSidebarCollapsed={isSidebarCollapsed}
                    />
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/diary" element={<Diary />} />
                      <Route path="/stats" element={<Stats />} />
                      <Route path="/user" element={<UserPage />} />
                      <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                  </main>
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </Suspense>
    </div>
  );
}

