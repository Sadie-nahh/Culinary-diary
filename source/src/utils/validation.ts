// Kiểm tra dữ liệu rỗng
export const isMissing = (value: string | undefined | null) => {
  if (value === undefined || value === null) return true;
  return value.toString().trim() === '';
};

export const isValidEmail = (email: string) => {
  const emailRegex = /^\S+@\S+\.\S+$/;
  return emailRegex.test(email.trim());
};

// Kiểm tra mật khẩu mạnh (8+ ký tự, đủ loại ký tự)
export const isValidPassword = (password: string) => {
  const hasMinLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  
  return hasMinLength && hasUpper && hasLower && hasNumber && hasSpecial;
};


