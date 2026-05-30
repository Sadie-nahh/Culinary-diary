// Dữ liệu mẫu khởi tạo cho ứng dụng (Demo Data)

export interface TagDefinition {
  id: string;
  labelVi: string;
  labelEn: string;
  icon: string | null;
}

export const TAG_DEFINITIONS: TagDefinition[] = [
  { id: 'hocbai',        labelVi: 'Học bài',        labelEn: 'Study',      icon: '📚' },
  { id: 'dichoi',        labelVi: 'Đi chơi',        labelEn: 'Hangout',    icon: '🛵' },
  { id: 'songao',        labelVi: 'Sống ảo',        labelEn: 'Photoshoot', icon: '📸' },
  { id: 'anvat',         labelVi: 'Ăn vặt',         labelEn: 'Snacks',     icon: '🍡' },
  { id: 'dohan',         labelVi: 'Đồ Hàn',         labelEn: 'Korean',     icon: '🥘' },
  { id: 'donhat',        labelVi: 'Đồ Nhật',        labelEn: 'Japanese',   icon: '🍣' },
  { id: 'cafe',          labelVi: 'Cafe',           labelEn: 'Cafe',       icon: '☕' },
  { id: 'an-uong',       labelVi: 'Món chính',      labelEn: 'Dining',     icon: '🍜' },
];

// Nhãn hiển thị trong bộ lọc (FilterBar)
export const FILTER_TAGS: TagDefinition[] = TAG_DEFINITIONS.slice(0, 4);

// Danh sách Nhãn dùng khi thêm quán mới (AddShopModal)
export const AVAILABLE_TAG_IDS = TAG_DEFINITIONS.map(t => t.id);


export const AREAS_VI = [
  'Quận 1', 'Quận 3', 'Quận 7', 'Quận 10',
  'Bình Thạnh', 'Phú Nhuận', 'Thủ Đức', 'Gò Vấp', 'Khác',
] as const;

// Bao gồm tùy chọn 'Tất cả' để dùng trong bộ lọc Area dropdown
export const FILTER_AREAS = ['all', ...AREAS_VI] as string[];
