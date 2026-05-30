import { User, StoredUser } from '../types/index';

const STORAGE_KEYS = {
  USERS: 'users',
  CURRENT_USER: 'currentUser',
  LANGUAGE: 'language',
} as const;


function getUsers(): StoredUser[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]): void {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}


export function getCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER); // Lấy user hiện tại từ storage
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

// Xử lý đăng nhập và giải mã mật khẩu btoa
export function login(username: string, password: string): User | null {
  const users = getUsers();
  const match = users.find(u => {
    if (u.username.toLowerCase() !== username.toLowerCase()) return false;
    try {
      return atob(u.password) === password;
    } catch {
      return u.password === password; // Hỗ trợ data cũ chưa mã hóa
    }
  });
  if (!match) return null;

  const sessionUser: User = {
    id: match.id,
    username: match.username,
    email: match.email,
    displayName: match.displayName,
    avatar: match.avatar,
    createdAt: match.createdAt,
  };
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
  window.dispatchEvent(new Event('storage'));
  return sessionUser;
}

// Xử lý đăng ký và mã hóa mật khẩu btoa
export function register(data: {
  displayName: string;
  username: string;
  email?: string;
  password: string;
}): { success: true; user: User } | { success: false; error: string } {
  const users = getUsers();

  if (users.some(u => u.username.toLowerCase() === data.username.toLowerCase())) {
    return { success: false, error: 'username_taken' };
  }

  const newUser: StoredUser = {
    id: `user_${Date.now()}`,
    displayName: data.displayName,
    username: data.username,
    email: data.email,
    password: btoa(data.password),
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.username}`,
    createdAt: new Date().toISOString(),
  };

  saveUsers([...users, newUser]);

  const sessionUser: User = {
    id: newUser.id,
    username: newUser.username,
    email: newUser.email,
    displayName: newUser.displayName,
    avatar: newUser.avatar,
    createdAt: newUser.createdAt,
  };
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
  window.dispatchEvent(new Event('storage'));
  return { success: true, user: sessionUser };
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  window.dispatchEvent(new Event('storage'));
}

export function updatePassword(userId: string, newPassword: string): void {
  const users = getUsers();
  const updated = users.map(u => (u.id === userId ? { ...u, password: btoa(newPassword) } : u));
  saveUsers(updated);
}

export function updateUserProfile(userId: string, patch: Partial<Pick<StoredUser, 'displayName' | 'avatar' | 'username' | 'email'>>): User | null {
  const users = getUsers();
  const updated = users.map(u => (u.id === userId ? { ...u, ...patch } : u));
  saveUsers(updated);

  const current = getCurrentUser();
  if (!current) return null;
  const newSession: User = { ...current, ...patch } as User;
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newSession));
  window.dispatchEvent(new Event('storage'));
  return newSession;
}

// Khởi tạo tài khoản mẫu và xóa dữ liệu thừa
export function seedDemoUser(): void {
  const users = getUsers();
  const hasDemo = users.some(u => u.username === 'demo');

  if (!hasDemo) {
    const defaultDemo: StoredUser = {
      id: 'demo_user',
      username: 'demo',
      email: 'demo@quanquen.web',
      password: btoa('Demo@123'),
      displayName: 'User Demo',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
      createdAt: new Date().toISOString(),
    };

    saveUsers([defaultDemo]);

    // Đăng xuất nếu đang có session
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    // Xóa shop data cũ để re-seed
    localStorage.removeItem('shops');
  }
}



export function findUserByEmail(email: string): string | null {
  const users = getUsers();
  const found = users.find(u => u.email?.toLowerCase() === email.toLowerCase());
  return found ? found.id : null;
}

// Kiểm tra mật khẩu (hỗ trợ cả dữ liệu chưa mã hóa btoa)
export function verifyCurrentPassword(userId: string, plainPassword: string): boolean {
  const users = getUsers();
  const user = users.find(u => u.id === userId);
  if (!user) return false;
  try {
    return atob(user.password) === plainPassword;
  } catch {
    return user.password === plainPassword; // Hỗ trợ data cũ chưa mã hóa
  }
}
