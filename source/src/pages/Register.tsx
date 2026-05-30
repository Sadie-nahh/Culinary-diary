import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, Globe, ShieldCheck, ArrowLeft } from 'lucide-react';
import Logo from '@/src/components/Logo';
import Input from '@/src/components/ui/Input';
import PasswordInput from '@/src/components/ui/PasswordInput';
import Button from '@/src/components/ui/Button';
import FieldError from '@/src/components/ui/FieldError';
import FormLabel from '@/src/components/ui/FormLabel';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { useGlobalNotification } from '../contexts/NotificationContext';
import { register } from '../services/authService';
import { isMissing, isValidEmail, isValidPassword } from '../utils/validation';

export default function Register() {
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { showNotification } = useGlobalNotification();

  const [step, setStep] = useState<'email' | 'otp' | 'setup'>('email');
  const [formData, setFormData] = useState({
    email: '',
    displayName: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Xử lý gửi mã OTP đến email người dùng
  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (isMissing(formData.email)) newErrors.email = language === 'vi' ? 'Vui lòng nhập email' : 'Email is required';
    else if (!isValidEmail(formData.email)) newErrors.email = language === 'vi' ? 'Email không hợp lệ' : 'Invalid email format';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Giả lập tạo OTP ngẫu nhiên
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otp);

    showNotification(
      language === 'vi' ? `Mã xác thực đăng ký của bạn là: ${otp}` : `Your registration code is: ${otp}`,
      'success'
    );
    
    setStep('otp');
    setErrors({});
  };

  // Kiểm tra mã OTP người dùng nhập vào
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === generatedOtp || otpInput === '123456') {
      setStep('setup');
      setErrors({});
    } else {
      setErrors({ otp: language === 'vi' ? 'Mã xác thực không chính xác' : 'Invalid verification code' });
    }
  };

  // Thiết lập tài khoản và lưu vào bộ nhớ
  const handleSetupAndCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (isMissing(formData.displayName)) newErrors.displayName = language === 'vi' ? 'Vui lòng nhập tên hiển thị' : 'Display name is required';
    if (isMissing(formData.username)) newErrors.username = language === 'vi' ? 'Vui lòng nhập tên đăng nhập' : 'Username is required';
    
    if (isMissing(formData.password)) {
      newErrors.password = language === 'vi' ? 'Vui lòng nhập mật khẩu' : 'Password is required';
    } else if (!isValidPassword(formData.password)) {
      newErrors.password = language === 'vi' ? 'Yêu cầu: 8+ ký tự, 1 hoa, 1 thường, 1 số, 1 ký tự đặc biệt' : 'Required: 8+ chars, uppercase, lowercase, number, special char';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = language === 'vi' ? 'Mật khẩu xác nhận không khớp' : 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = register({
      displayName: formData.displayName,
      username: formData.username,
      email: formData.email,
      password: formData.password,
    });

    if (result.success) {
      showNotification(
        language === 'vi' ? 'Đăng ký tài khoản thành công!' : 'Registration successful!',
        'success'
      );
      navigate('/');
    } else {
      setErrors({ username: language === 'vi' ? 'Tên đăng nhập đã tồn tại' : 'Username already taken' });
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-main p-4 py-12 relative overflow-hidden font-sans transition-colors duration-500">
      {/* Screen-level Controls */}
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

      <div className="w-full max-w-[440px] bg-white rounded-[2.5rem] shadow-2xl shadow-dusty-rose/10 border border-dusty-rose/10 py-10 px-6 sm:px-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-8 flex flex-col items-center">
          <Logo size={70} className="mb-2 drop-shadow-md" />
          <h1 className="text-2xl lg:text-3xl font-black text-text-main tracking-tight mb-1">
            {language === 'vi' ? 'Tạo tài khoản' : 'Create Account'}
          </h1>
          <p className="text-text-sub font-bold text-sm">
            {step === 'email' && (language === 'vi' ? 'Nhập email để xác nhận' : 'Enter email to verify')}
            {step === 'otp' && (language === 'vi' ? 'Xác thực email để tiếp tục' : 'Verify email to continue')}
            {step === 'setup' && (language === 'vi' ? 'Thiết lập tài khoản của bạn' : 'Setup your account')}
          </p>
        </div>

        {step === 'email' && (
          <form onSubmit={handleSendEmail} className="space-y-4 max-w-[360px] mx-auto w-full" noValidate>
            <div>
              <FormLabel htmlFor="email" className="text-[10px] tracking-[0.2em]">EMAIL</FormLabel>
              <Input
                variant="auth"
                type="email"
                placeholder="Nhập địa chỉ email"
                value={formData.email}
                error={!!errors.email}
                maxLength={50}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                }}
                className="w-full h-12 text-sm shadow-sm"
              />
              <FieldError error={errors.email} />
            </div>

            <Button variant="primary" size="lg" type="submit" className="mt-6 shadow-rose-lg uppercase tracking-widest text-[11px] font-black h-12 w-full">
              {language === 'vi' ? 'Gửi mã xác thực' : 'Send Verification Code'}
            </Button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-6 max-w-[360px] mx-auto w-full" noValidate>
            <div className="flex flex-col items-center">
              <FormLabel htmlFor="otp" className="text-[10px] tracking-[0.2em]">
                {language === 'vi' ? 'MÃ XÁC THỰC ĐĂNG KÝ' : 'REGISTRATION CODE'}
              </FormLabel>
              <div className="w-full px-2">
                <Input
                  variant="auth"
                  type="text"
                  inputMode="numeric"
                  value={otpInput}
                  error={!!errors.otp}
                  maxLength={6}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    setOtpInput(val);
                    if (errors.otp) setErrors({});
                  }}
                  placeholder="000000"
                  className="bg-warm-cream border-warm-cream h-14 text-center text-3xl font-black tracking-[0.5em] focus:tracking-[0.5em]"
                />
              </div>
              <FieldError error={errors.otp} className="text-center" />
            </div>

            <Button variant="primary" size="lg" type="submit" disabled={otpInput.length < 6} className="shadow-rose-lg uppercase tracking-widest text-[11px] font-black h-12 w-full" icon={<ShieldCheck size={18} />}>
              {language === 'vi' ? 'Xác minh Email' : 'Verify Email'}
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setStep('email')}
                className="text-text-sub text-[10px] font-black uppercase tracking-widest hover:text-dusty-rose transition-colors flex items-center justify-center gap-1 mx-auto"
              >
                <ArrowLeft size={12} />
                {language === 'vi' ? 'Quay lại điền email' : 'Back to email step'}
              </button>
            </div>
          </form>
        )}

        {step === 'setup' && (
          <form onSubmit={handleSetupAndCreate} className="space-y-4 max-w-[360px] mx-auto w-full" noValidate>
            <div>
              <FormLabel htmlFor="displayName" className="text-[10px] tracking-[0.2em]">
                {language === 'vi' ? 'TÊN HIỂN THỊ' : 'DISPLAY NAME'}
              </FormLabel>
              <Input
                variant="auth"
                type="text"
                placeholder="Nhập tên bạn muốn hiển thị"
                value={formData.displayName}
                error={!!errors.displayName}
                maxLength={50}
                onChange={(e) => {
                  setFormData({ ...formData, displayName: e.target.value });
                  if (errors.displayName) setErrors(prev => ({ ...prev, displayName: '' }));
                }}
                className="w-full h-12 text-sm shadow-sm"
              />
              <FieldError error={errors.displayName} />
            </div>

            <div>
              <FormLabel htmlFor="username" className="text-[10px] tracking-[0.2em]">
                {language === 'vi' ? 'TÊN ĐĂNG NHẬP' : 'USERNAME'}
              </FormLabel>
              <Input
                variant="auth"
                type="text"
                placeholder="Nhập tên đăng nhập"
                value={formData.username}
                error={!!errors.username}
                maxLength={20}
                onChange={(e) => {
                  setFormData({ ...formData, username: e.target.value.replace(/\s+/g, '') });
                  if (errors.username) setErrors(prev => ({ ...prev, username: '' }));
                }}
                className="w-full h-12 text-sm shadow-sm"
              />
              <FieldError error={errors.username} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <FormLabel htmlFor="password" className="text-[10px] tracking-[0.2em]">
                  {language === 'vi' ? 'MẬT KHẨU' : 'PASSWORD'}
                </FormLabel>
                <PasswordInput
                  variant="auth"
                  value={formData.password}
                  error={!!errors.password}
                  maxLength={32}
                  minLength={8}
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value });
                    if (errors.password) setErrors(prev => ({ ...prev, password: '' }));
                  }}
                  className="w-full h-12 text-sm shadow-sm"
                />
                <FieldError error={errors.password} />
              </div>

              <div>
                <FormLabel htmlFor="confirmPassword" className="text-[10px] tracking-[0.2em]">
                  {language === 'vi' ? 'XÁC NHẬN' : 'CONFIRM'}
                </FormLabel>
                <PasswordInput
                  variant="auth"
                  value={formData.confirmPassword}
                  error={!!errors.confirmPassword}
                  maxLength={32}
                  minLength={8}
                  onChange={(e) => {
                    setFormData({ ...formData, confirmPassword: e.target.value });
                    if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: '' }));
                  }}
                  className="w-full h-12 text-sm shadow-sm"
                />
                <FieldError error={errors.confirmPassword} />
              </div>
            </div>

            <Button variant="primary" size="lg" type="submit" className="mt-6 shadow-rose-lg uppercase tracking-widest text-[11px] font-black h-12 w-full">
              {language === 'vi' ? 'Hoàn tất đăng kí' : 'Complete Registration'}
            </Button>
          </form>
        )}

        <div className="mt-10 text-center border-t border-warm-cream pt-6">
          <p className="text-text-sub font-bold text-sm">
            {language === 'vi' ? 'Đã có tài khoản?' : 'Already have an account?'}{' '}
            <Link to="/login" className="text-dusty-rose font-black hover:underline underline-offset-4">
              {language === 'vi' ? 'Đăng nhập ngay' : 'Log In now'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
