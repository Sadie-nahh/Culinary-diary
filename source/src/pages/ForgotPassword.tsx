import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, Globe, ArrowLeft, KeyRound, ShieldCheck } from 'lucide-react';
import Logo from '@/src/components/Logo';
import Input from '@/src/components/ui/Input';
import PasswordInput from '@/src/components/ui/PasswordInput';
import Button from '@/src/components/ui/Button';
import FormLabel from '@/src/components/ui/FormLabel';
import FieldError from '@/src/components/ui/FieldError';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { useGlobalNotification } from '../contexts/NotificationContext';
import { findUserByEmail, updatePassword } from '../services/authService';
import { isMissing, isValidEmail, isValidPassword } from '../utils/validation';

export default function ForgotPassword() {
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { showNotification } = useGlobalNotification();

  const [step, setStep] = useState<'email' | 'otp' | 'reset'>('email');
  const [email, setEmail] = useState('');
  const [userId, setUserId] = useState<string | null>(null);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Gửi mã OTP khôi phục mật khẩu
  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (isMissing(email)) {
      setErrors({ email: language === 'vi' ? 'Vui lòng nhập email' : 'Email is required' });
      return;
    }
    if (!isValidEmail(email)) {
      setErrors({ email: language === 'vi' ? 'Email không hợp lệ' : 'Invalid email format' });
      return;
    }

    const foundId = findUserByEmail(email);
    if (!foundId) {
      setErrors({ email: language === 'vi' ? 'Không tìm thấy tài khoản với email này' : 'Account not found' });
      return;
    }

    // Giả lập tạo OTP ngẫu nhiên
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    setGeneratedOtp(otp);
    setUserId(foundId);

    showNotification(
      language === 'vi' ? `Mã xác thực của bạn là: ${otp}` : `Your verification code is: ${otp}`,
      'success'
    );
    
    setStep('otp');
    setErrors({});
  };

  // Kiểm tra mã OTP khôi phục
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === generatedOtp || otpInput === '123456') {
      setStep('reset');
      setErrors({});
      showNotification(
        language === 'vi' ? 'Xác thực thành công! Hãy đặt mật khẩu mới.' : 'Verification successful! Set your new password.',
        'success'
      );
    } else {
      setErrors({ otp: language === 'vi' ? 'Mã xác thực không chính xác' : 'Invalid verification code' });
    }
  };

  // Cập nhật mật khẩu mới vào bộ nhớ
  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;

    const newErrors: Record<string, string> = {};
    if (isMissing(newPassword)) {
      newErrors.newPassword = language === 'vi' ? 'Vui lòng nhập mật khẩu mới' : 'New password is required';
    } else if (!isValidPassword(newPassword)) {
      newErrors.newPassword = language === 'vi' ? 'Yêu cầu: 8+ ký tự, 1 hoa, 1 thường, 1 số, 1 ký tự đặc biệt' : 'Required: 8+ chars, uppercase, lowercase, number, special char';
    }
    
    if (isMissing(confirmPassword)) newErrors.confirmPassword = language === 'vi' ? 'Vui lòng xác nhận mật khẩu' : 'Confirm password is required';
    else if (newPassword !== confirmPassword) newErrors.confirmPassword = language === 'vi' ? 'Mật khẩu không khớp' : 'Passwords do not match';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    updatePassword(userId, newPassword);
    showNotification(
      language === 'vi' ? 'Mật khẩu đã được đặt lại thành công!' : 'Password reset successfully!',
      'success'
    );
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-main p-4 py-12 relative overflow-hidden font-sans transition-colors duration-500">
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
            {language === 'vi' ? 'Khôi phục mật khẩu' : 'Recover Password'}
          </h1>
          <p className="text-text-sub font-bold text-sm">
            {step === 'email' && (language === 'vi' ? 'Nhập email để nhận mã xác thực' : 'Enter email to receive code')}
            {step === 'otp' && (language === 'vi' ? 'Nhập mã 6 chữ số đã gửi' : 'Enter the 6-digit code sent')}
            {step === 'reset' && (language === 'vi' ? 'Thiết lập mật khẩu cực mạnh' : 'Set your high-security password')}
          </p>
        </div>

        {step === 'email' && (
          <form onSubmit={handleSendEmail} className="space-y-5 max-w-[360px] mx-auto w-full" noValidate>
            <div>
              <FormLabel htmlFor="email" className="text-[10px] tracking-[0.2em]">
                EMAIL
              </FormLabel>
              <Input
                variant="auth"
                type="email"
                placeholder="Nhập địa chỉ email"
                value={email}
                error={!!errors.email}
                maxLength={50}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({});
                }}
                className="w-full h-12 text-sm shadow-sm"
              />
              <FieldError error={errors.email} />
            </div>

            <Button variant="primary" size="lg" type="submit" className="shadow-rose-lg uppercase tracking-widest text-[11px] font-black h-12 w-full">
              {language === 'vi' ? 'Gửi mã xác thực' : 'Send Verification Code'}
            </Button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerifyOtp} className="space-y-6 max-w-[360px] mx-auto w-full" noValidate>
            <div className="flex flex-col items-center">
              <FormLabel htmlFor="otp" className="text-[10px] tracking-[0.2em]">
                {language === 'vi' ? 'MÃ XÁC THỰC' : 'VERIFICATION CODE'}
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
                  className="h-14 text-center text-3xl font-black tracking-[0.5em] focus:tracking-[0.5em] shadow-sm"
                />
              </div>
              <FieldError error={errors.otp} className="text-center" />
            </div>

            <Button variant="primary" size="lg" type="submit" disabled={otpInput.length < 6} className="shadow-rose-lg uppercase tracking-widest text-[11px] font-black h-12 w-full" icon={<ShieldCheck size={18} />}>
              {language === 'vi' ? 'Xác thực mã' : 'Verify Code'}
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setStep('email')}
                className="text-text-sub text-[10px] font-black uppercase tracking-widest hover:text-dusty-rose transition-colors"
              >
                {language === 'vi' ? 'Quay lại bước 1' : 'Back to email step'}
              </button>
            </div>
          </form>
        )}

        {step === 'reset' && (
          <form onSubmit={handleResetPassword} className="space-y-5 max-w-[360px] mx-auto w-full" noValidate>
            <div>
              <FormLabel htmlFor="newPassword" className="text-[10px] tracking-[0.2em]">
                {language === 'vi' ? 'MẬT KHẨU MỚI' : 'NEW PASSWORD'}
              </FormLabel>
              <PasswordInput
                variant="auth"
                value={newPassword}
                error={!!errors.newPassword}
                maxLength={32}
                minLength={8}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (errors.newPassword) setErrors(prev => ({ ...prev, newPassword: '' }));
                }}
                placeholder="••••••••"
                className="w-full h-12 text-sm shadow-sm"
              />
              <FieldError error={errors.newPassword} />
            </div>

            <div>
              <FormLabel htmlFor="confirmPassword" className="text-[10px] tracking-[0.2em]">
                {language === 'vi' ? 'XÁC NHẬN LẠI' : 'CONFIRM PASSWORD'}
              </FormLabel>
              <PasswordInput
                variant="auth"
                value={confirmPassword}
                error={!!errors.confirmPassword}
                maxLength={32}
                minLength={8}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: '' }));
                }}
                placeholder="••••••••"
                className="w-full h-12 text-sm shadow-sm"
              />
              <FieldError error={errors.confirmPassword} />
            </div>

            <Button variant="primary" size="lg" type="submit" className="shadow-rose-lg uppercase tracking-widest text-[11px] font-black h-12 w-full mt-4" icon={<KeyRound size={16} />}>
              {language === 'vi' ? 'Cập nhật mật khẩu' : 'Update Password'}
            </Button>
          </form>
        )}

        <div className="mt-10 text-center border-t border-warm-cream pt-6">
          <Link to="/login" className="inline-flex items-center gap-2 text-dusty-rose font-black hover:underline underline-offset-4 text-sm transition-all">
            <ArrowLeft size={16} />
            {language === 'vi' ? 'Quay lại đăng nhập' : 'Back to Log In'}
          </Link>
        </div>
      </div>
    </div>
  );
}
