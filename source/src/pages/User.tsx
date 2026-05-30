
import React, { useState } from 'react';
import { User as UserIcon, Lock, UserCheck, Save } from 'lucide-react';
import { useShopData } from '@/src/hooks/useShopData';
import Input from '@/src/components/ui/Input';
import PasswordInput from '@/src/components/ui/PasswordInput';
import FormLabel from '@/src/components/ui/FormLabel';
import Button from '@/src/components/ui/Button';
import FieldError from '@/src/components/ui/FieldError';
import PageContainer from '@/src/components/layout/PageContainer';
import PageHeader from '@/src/components/layout/PageHeader';
import { useGlobalNotification } from '../contexts/NotificationContext';
import { useLanguage } from '../contexts/LanguageContext';
import { updatePassword } from '../services/authService';
import { isMissing, isValidPassword } from '../utils/validation';
import { verifyCurrentPassword } from '../services/authService';

export default function UserPage() {
  const { language } = useLanguage();
  const { currentUser, updateProfile } = useShopData();

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState('');

  React.useEffect(() => {
    if (currentUser) {
      setDisplayName(currentUser.displayName || '');
      setUsername(currentUser.username || '');
      setAvatar(currentUser.avatar || '');
    }
  }, [currentUser]);

  // State quản lý đổi password
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { showNotification } = useGlobalNotification();

  if (!currentUser) return null;

  const handleUpdateInfo = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (isMissing(displayName)) newErrors.displayName = language === 'vi' ? 'Vui lòng nhập tên hiển thị' : 'Display name is required';
    if (isMissing(username)) newErrors.username = language === 'vi' ? 'Vui lòng nhập username' : 'Username is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    updateProfile({ displayName, username, avatar });
    showNotification(language === 'vi' ? 'Cập nhật thông tin thành công!' : 'Profile updated successfully!', 'success');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (isMissing(currentPassword)) newErrors.currentPassword = language === 'vi' ? 'Vui lòng nhập mật khẩu hiện tại' : 'Current password is required';
    if (isMissing(newPassword)) {
      newErrors.newPassword = language === 'vi' ? 'Vui lòng nhập mật khẩu mới' : 'New password is required';
    } else if (!isValidPassword(newPassword)) {
      newErrors.newPassword = language === 'vi' ? 'Yêu cầu: 8+ ký tự, 1 hoa, 1 thường, 1 số, 1 ký tự đặc biệt' : 'Required: 8+ chars, uppercase, lowercase, number, special char';
    }
    if (isMissing(confirmPassword)) newErrors.confirmPassword = language === 'vi' ? 'Vui lòng xác nhận mật khẩu mới' : 'Confirm password is required';
    else if (newPassword !== confirmPassword) newErrors.confirmPassword = language === 'vi' ? 'Mật khẩu xác nhận không khớp' : 'Passwords do not match';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (!verifyCurrentPassword(currentUser.id, currentPassword)) {
      setErrors({ currentPassword: language === 'vi' ? 'Mật khẩu hiện tại không đúng' : 'Current password is incorrect' });
      return;
    }

    updatePassword(currentUser.id, newPassword);
    showNotification(language === 'vi' ? 'Đổi mật khẩu thành công!' : 'Password changed successfully!', 'success');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <PageContainer>
      <PageHeader
        title={language === 'vi' ? 'Cài Đặt Tài Khoản' : 'Account Settings'}
        subtitle={language === 'vi' ? 'Quản lý thông tin cá nhân và bảo mật' : 'Manage personal info & security'}
      />

      <div className="flex-1 pb-10 space-y-6 pt-2 overflow-y-auto lg:overflow-hidden scrollbar-hide">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10">
          {/* Khung thông tin lớn */}
          <div className="md:col-span-4 lg:col-span-4 space-y-4">
            <div className="bg-white p-5 rounded-[2.5rem] border border-dusty-rose/10 shadow-pink-soft text-center hover-lift transition-all">
              <div className="relative inline-block mb-3">
                <div className="w-20 h-20 rounded-[2rem] bg-bg-main border-4 border-dusty-rose/20 shadow-xl overflow-hidden">
                  {(avatar || currentUser.avatar) ? (
                    <img src={avatar || currentUser.avatar} alt={displayName} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-dusty-rose/10 text-dusty-rose">
                      <UserIcon size={32} />
                    </div>
                  )}
                </div>
                <label className="absolute bottom-0 right-0 p-1.5 bg-dusty-rose text-white rounded-lg shadow-rose-lg cursor-pointer hover:scale-110 transition-transform press-effect">
                  <UserIcon size={14} />
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setAvatar(URL.createObjectURL(file));
                    }}
                  />
                </label>
              </div>
              <h2 className="text-lg font-black text-text-main leading-tight">{currentUser.displayName}</h2>
              <p className="text-text-sub text-xs font-bold mb-1">@{currentUser.username}</p>
              {currentUser.email && (
                <div className="bg-white/50 border border-dusty-rose/20 rounded-full px-3 py-1 inline-block mt-1">
                  <p className="text-text-sub text-[10px] font-bold tracking-wide">{currentUser.email}</p>
                </div>
              )}
              <div className="mt-3 pt-3 border-t border-dusty-rose/20">
                <p className="text-[9px] font-black text-text-sub uppercase tracking-widest">
                  {language === 'vi' ? 'Tham gia từ' : 'Joined at'}
                </p>
                <p className="text-xs font-bold text-text-main mt-0.5">
                  {new Date(currentUser.createdAt).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                </p>
              </div>
            </div>
          </div>

          {/* Biểu mẫu cập nhật */}
          <div className="md:col-span-8 lg:col-span-8 space-y-6">
            {/* Khối thông tin cá nhân */}
            <section className="bg-white pt-3.5 px-5 pb-5 rounded-[2.5rem] border border-dusty-rose/10 shadow-pink-soft border-t-4 border-t-dusty-rose">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 bg-bg-main rounded-xl text-dusty-rose shadow-sm">
                  <UserCheck size={18} />
                </div>
                <div>
                  <h3 className="text-base font-black text-text-main">
                    {language === 'vi' ? 'Thông tin cá nhân' : 'Personal Information'}
                  </h3>
                  <p className="text-text-sub text-[9px] font-bold uppercase tracking-widest font-sans">
                    {language === 'vi' ? 'Cập nhật hồ sơ của bạn' : 'Update your profile'}
                  </p>
                </div>
              </div>

              <form onSubmit={handleUpdateInfo} className="space-y-4" noValidate>
                <div className="space-y-4">
                  <div>
                    <FormLabel>{language === 'vi' ? 'Tên hiển thị' : 'FullName'}</FormLabel>
                    <Input
                      variant="page"
                      type="text"
                      value={displayName}
                      error={!!errors.displayName}
                      placeholder="Nhập tên bạn muốn hiển thị"
                      maxLength={50}
                      onChange={(e) => {
                        setDisplayName(e.target.value);
                        if (errors.displayName) setErrors(prev => ({ ...prev, displayName: '' }));
                      }}
                    />
                    <FieldError error={errors.displayName} />
                  </div>
                  <div>
                    <FormLabel>Username</FormLabel>
                    <Input
                      variant="page"
                      type="text"
                      value={username}
                      error={!!errors.username}
                      placeholder="Nhập tên đăng nhập"
                      maxLength={20}
                      pattern="[a-zA-Z0-9_]+"
                      title={language === 'vi' ? 'Viết liền không dấu, không chứa ký tự đặc biệt ngoài dấu gạch dưới' : 'Only letters, numbers, and underscores allowed'}
                      onChange={(e) => {
                        setUsername(e.target.value.replace(/\s+/g, ''));
                        if (errors.username) setErrors(prev => ({ ...prev, username: '' }));
                      }}
                    />
                    <FieldError error={errors.username} />
                  </div>
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  icon={<Save size={16} />}
                >
                  {language === 'vi' ? 'Lưu thay đổi' : 'Save changes'}
                </Button>
              </form>
            </section>

            {/* Khối đổi mật khẩu */}
            <section className="bg-white pt-3.5 px-5 pb-5 rounded-[2.5rem] border border-dusty-rose/10 shadow-pink-soft border-t-4 border-t-sage-green">
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 bg-bg-main rounded-xl text-sage-green shadow-sm">
                  <Lock size={18} />
                </div>
                <div>
                  <h3 className="text-base font-black text-text-main">
                    {language === 'vi' ? 'Đổi mật khẩu' : 'Change Password'}
                  </h3>
                  <p className="text-text-sub text-[9px] font-bold uppercase tracking-widest">
                    {language === 'vi' ? 'Bảo mật tài khoản của bạn' : 'Secure your account'}
                  </p>
                </div>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-3" noValidate>
                <div className="space-y-3">
                  <div>
                    <FormLabel>{language === 'vi' ? 'Mật khẩu hiện tại' : 'Current password'}</FormLabel>
                    <PasswordInput
                      variant="page"
                      value={currentPassword}
                      error={!!errors.currentPassword}
                      maxLength={32}
                      onChange={(e) => {
                        setCurrentPassword(e.target.value);
                        if (errors.currentPassword) setErrors(prev => ({ ...prev, currentPassword: '' }));
                      }}
                      placeholder="••••••••"
                    />
                    <FieldError error={errors.currentPassword} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <FormLabel>{language === 'vi' ? 'Mật khẩu mới' : 'New password'}</FormLabel>
                      <PasswordInput
                        variant="page"
                        value={newPassword}
                        error={!!errors.newPassword}
                        maxLength={32}
                        minLength={8}
                        onChange={(e) => {
                          setNewPassword(e.target.value);
                          if (errors.newPassword) setErrors(prev => ({ ...prev, newPassword: '' }));
                        }}
                        placeholder="••••••••"
                      />
                      <FieldError error={errors.newPassword} />
                    </div>
                    <div>
                      <FormLabel>{language === 'vi' ? 'Xác nhận lại' : 'Confirm'}</FormLabel>
                      <PasswordInput
                        variant="page"
                        value={confirmPassword}
                        error={!!errors.confirmPassword}
                        maxLength={32}
                        minLength={8}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          if (errors.confirmPassword) setErrors(prev => ({ ...prev, confirmPassword: '' }));
                        }}
                        placeholder="••••••••"
                      />
                      <FieldError error={errors.confirmPassword} />
                    </div>
                  </div>
                </div>
                <Button
                  type="submit"
                  variant="sage"
                  size="md"
                  icon={<Lock size={16} />}
                >
                  {language === 'vi' ? 'Cập nhật mật khẩu' : 'Update password'}
                </Button>
              </form>
            </section>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
