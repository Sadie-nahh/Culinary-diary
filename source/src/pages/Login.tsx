import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, Globe } from 'lucide-react';
import Logo from '@/src/components/Logo';
import Input from '@/src/components/ui/Input';
import PasswordInput from '@/src/components/ui/PasswordInput';
import FormLabel from '@/src/components/ui/FormLabel';
import Button from '@/src/components/ui/Button';
import FieldError from '@/src/components/ui/FieldError';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { login } from '../services/authService';
import { isMissing } from '../utils/validation';
import { useGlobalNotification } from '../contexts/NotificationContext';

export default function Login() {
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();
  const { showNotification } = useGlobalNotification();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (isMissing(username)) newErrors.username = language === 'vi' ? 'Vui lòng nhập tên đăng nhập' : 'Username is required';
    if (isMissing(password)) newErrors.password = language === 'vi' ? 'Vui lòng nhập mật khẩu' : 'Password is required';
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }

    const result = login(username, password);
    if (result) {
      navigate('/');
    } else {
      setErrors({ general: language === 'vi' ? 'Sai tài khoản hoặc mật khẩu' : 'Invalid username or password' });
    }
  };

  return (
    <div className="min-h-screen bg-bg-main flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans transition-colors duration-500">

      {/* Nút điều hướng phụ */}
      <div className="fixed top-2 right-2 sm:top-4 sm:right-4 flex gap-2 z-50">
        <button
          onClick={toggleTheme}
          className="w-10 h-10 rounded-xl bg-white border border-dusty-rose/10 shadow-card flex items-center justify-center text-text-sub hover:text-dusty-rose transition-all press-effect"
        >
          {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <button
          onClick={toggleLanguage}
          className="px-3 h-10 rounded-xl bg-white border border-dusty-rose/10 shadow-card flex items-center justify-center gap-1.5 text-text-sub hover:text-dusty-rose transition-all press-effect font-black text-[10px] sm:text-xs"
        >
          <Globe size={14} />
          {language.toUpperCase()}
        </button>
      </div>

      {/* Khung chính */}
      <div className="w-full max-w-[900px] mx-auto bg-white rounded-[3rem] shadow-xl shadow-dusty-rose/10 border border-dusty-rose/5 p-4 lg:p-5 flex flex-col md:flex-row gap-4 lg:gap-5 min-h-0 md:min-h-[550px] animate-in fade-in zoom-in-95 duration-500">

        {/* TRÁI - Nhận diện thương hiệu */}
        <div className="hidden md:flex w-full md:w-[360px] lg:w-[410px] shrink-0 bg-dusty-rose rounded-[2.5rem] flex-col items-center justify-center p-8 lg:p-10 text-center relative overflow-hidden group">
          
          {/* Hiệu ứng 3D nền */}
          <div className="holo-glow" />
          <div className="holo-scan" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 pointer-events-none mix-blend-overlay" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="mb-8 transform hover:scale-110 transition-all duration-700 w-[100px] h-[100px] animate-float-y relative z-20">
              <div className="absolute inset-0 bg-white/30 blur-xl rounded-full scale-75 shadow-rose-lg opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
              <Logo size="100%" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-black text-white mb-4 tracking-tight drop-shadow-md whitespace-nowrap">
              {language === 'vi' ? 'Sổ Tay Quán Quen' : 'My Spots Diary'}
            </h1>

            <p className="text-sm lg:text-base text-white/90 font-bold max-w-[260px] mx-auto leading-relaxed drop-shadow-sm">
              {language === 'vi'
                ? 'Lưu giữ mọi khoảnh khắc của riêng bạn'
                : 'Save places to visit and preserve every moment'}
            </p>
          </div>
        </div>

        {/* PHẢI - Biểu mẫu */}
        <div className="flex-1 flex flex-col justify-center py-6 md:py-8 px-6 sm:px-8 w-full">
          <div className="w-full max-w-[360px] mx-auto">

            {/* Tiêu đề */}
            <div className="mb-6 text-center lg:text-left">
              <h2 className="text-3xl font-black text-text-main tracking-tight mb-1">
                {language === 'vi' ? 'Đăng nhập' : 'Log In'}
              </h2>
              <p className="text-text-sub font-bold text-sm">
                {language === 'vi' ? 'Chào mừng bạn quay trở lại!' : 'Welcome back to your diary!'}
              </p>
            </div>

            {/* Lỗi tổng */}
            {errors.general && (
              <div className="bg-red-50 text-red-500 p-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center mb-5 border border-red-100 shadow-sm animate-in fade-in slide-in-from-top-1">
                {errors.general}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4" noValidate>
              {/* Tài khoản */}
              <div>
                <FormLabel htmlFor="username" className="text-[10px] tracking-[0.2em]">
                  {language === 'vi' ? 'TÊN ĐĂNG NHẬP' : 'USERNAME'}
                </FormLabel>
                <Input
                  id="username"
                  variant="auth"
                  type="text"
                  value={username}
                  error={!!errors.username}
                  placeholder="Nhập tên đăng nhập"
                  maxLength={50}
                  className="w-full h-12 text-sm shadow-sm"
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (errors.username) setErrors(p => ({ ...p, username: '' }));
                    if (errors.general) setErrors(p => ({ ...p, general: '' }));
                  }}
                  autoComplete="username"
                />
                <FieldError error={errors.username} />
              </div>

              {/* Mật khẩu */}
              <div>
                <FormLabel htmlFor="password" className="text-[10px] tracking-[0.2em]">
                  {language === 'vi' ? 'MẬT KHẨU' : 'PASSWORD'}
                </FormLabel>
                <PasswordInput
                  id="password"
                  variant="auth"
                  value={password}
                  error={!!errors.password}
                  placeholder="••••••••"
                  maxLength={32}
                  className="w-full h-12 text-sm shadow-sm"
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
                    if (errors.general) setErrors(p => ({ ...p, general: '' }));
                  }}
                  autoComplete="current-password"
                />
                <FieldError error={errors.password} />
              </div>

              {/* Quên mật khẩu */}
              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-[10px] font-bold text-dusty-rose hover:underline tracking-wide">
                  {language === 'vi' ? 'Quên mật khẩu?' : 'Forgot password?'}
                </Link>
              </div>

              {/* Nút đăng nhập */}
              <Button
                variant="primary"
                size="lg"
                type="submit"
                className="w-full h-12 uppercase tracking-[0.2em] text-[11px] font-black shadow-rose-lg"
              >
                {language === 'vi' ? 'Đăng nhập' : 'Log In'}
              </Button>

              {/* Vạch kẻ */}
              <div className="flex items-center gap-3">
                <div className="h-px bg-warm-cream flex-1" />
                <span className="text-[9px] text-text-sub font-black uppercase tracking-[0.2em]">
                  {language === 'vi' ? 'Hoặc' : 'Or'}
                </span>
                <div className="h-px bg-warm-cream flex-1" />
              </div>

              {/* Đăng nhập Google (Giả lập thông báo) */}
              <Button
                variant="secondary"
                size="lg"
                type="button"
                onClick={() => showNotification(language === 'vi' ? 'Tính năng Đăng nhập bằng Google đang được bảo trì.' : 'Google Login is currently under maintenance.', 'success')}
                title={language === 'vi' ? 'Đang phát triển' : 'Coming soon'}
                className="w-full h-12 bg-white text-text-main font-bold text-xs shadow-sm flex items-center justify-center gap-2 hover:bg-cream/30 transition-all"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                {language === 'vi' ? 'Đăng nhập bằng Google' : 'Login with Google'}
              </Button>
            </form>

            {/* Chuyển trang đăng ký */}
            <div className="mt-6 text-center">
              <p className="text-text-sub font-bold text-xs">
                {language === 'vi' ? 'Chưa có tài khoản?' : "Don't have an account?"}{' '}
                <Link to="/register" className="text-dusty-rose font-black hover:underline underline-offset-4 transition-all">
                  {language === 'vi' ? 'Đăng ký ngay' : 'Register now'}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
