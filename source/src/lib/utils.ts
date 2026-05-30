import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Hàm tiện ích để gộp các class Tailwind CSS ưu tiên
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
