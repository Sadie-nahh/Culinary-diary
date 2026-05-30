export type Language = 'vi' | 'en';

export const translations = {
  vi: {
    sidebar: {
      home: 'Khám Phá',
      diary: 'Nhật Ký',
      stats: 'Thống Kê',
      user: 'Cài Đặt',
      logout: 'Đăng Xuất',
      collapse: 'Thu hẹp'
    },
    common: {
      search: 'Tìm kiếm...',
      save: 'Lưu',
      cancel: 'Hủy',
      delete: 'Xóa',
      edit: 'Chỉnh sửa'
    },
    home: {
      title: 'Khám Phá',
      subtitle: 'Tìm kiếm địa điểm mới',
      featured: 'Nổi bật',
      trending: 'Xu hướng',
      empty: 'Chưa có dữ liệu'
    },
    diary: {
      title: 'Nhật Ký Trải Nghiệm',
      subtitle: 'Lưu giữ những khoảnh khắc ẩm thực',
      add_new: 'Viết nhật ký',
      filter_all: 'Tất cả',
      empty_title: 'Chưa có kỷ niệm nào',
      empty_sub: 'Hãy bắt đầu viết nhật ký cho những lần ghé thăm của bạn!',
      space: 'Không gian',
      taste: 'Hương vị',
      price: 'Chi phí',
      note: 'Cảm nhận'
    },
    stats: {
      title: 'Thống kê',
      subtitle: 'Tổng quan hành trình ẩm thực',
      total_shops: 'Tổng số quán',
      visited: 'Đã trải nghiệm',
      total_visits: 'Tổng lượt đi',
      favorites: 'Yêu thích',
      missing_reviews: 'Góc Khuyết',
      missing_reviews_count: 'quán chưa đánh giá',
      completion_rate: 'Tiến độ hoàn thành nhật ký',
      top_shops: 'Quán ruột',
      ratio: 'Tỉ lệ quán',
      review_now: 'Đánh giá ngay'
    },
    user: {
      title: 'Cài đặt tài khoản',
      subtitle: 'Quản lý thông tin',
      personal_info: 'Thông tin cá nhân',
      display_name: 'Tên hiển thị',
      username: 'Tên đăng nhập',
      member_since: 'Thành viên từ'
    }
  },
  en: {
    sidebar: {
      home: 'Explore',
      diary: 'Diary',
      stats: 'Stats',
      user: 'Settings',
      logout: 'Logout',
      collapse: 'Collapse'
    },
    common: {
      search: 'Search...',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit'
    },
    home: {
      title: 'Explore',
      subtitle: 'Discover new places',
      featured: 'Featured',
      trending: 'Trending',
      empty: 'No data available'
    },
    diary: {
      title: 'Experience Diary',
      subtitle: 'Preserve your culinary moments',
      add_new: 'Write diary',
      filter_all: 'All',
      empty_title: 'No memories yet',
      empty_sub: 'Start writing diaries for your visits!',
      space: 'Space',
      taste: 'Taste',
      price: 'Cost',
      note: 'Note'
    },
    stats: {
      title: 'Statistics',
      subtitle: 'Culinary journey overview',
      total_shops: 'Total shops',
      visited: 'Visited',
      total_visits: 'Total visits',
      favorites: 'Favorites',
      missing_reviews: 'Missing Corner',
      missing_reviews_count: 'unreviewed shops',
      completion_rate: 'Diary completion rate',
      top_shops: 'Top shops',
      ratio: 'Shop ratio',
      review_now: 'Review now'
    },
    user: {
      title: 'Account Settings',
      subtitle: 'Manage information',
      personal_info: 'Personal Information',
      display_name: 'Display Name',
      username: 'Username',
      member_since: 'Member since'
    }
  }
};

type DeepKeys<T> = T extends object
  ? {
      [K in keyof T]-?: K extends string | number
        ? `${K}` | Join<K, DeepKeys<T[K]>>
        : never;
    }[keyof T]
  : never;

type Join<K, P> = K extends string | number
  ? P extends string | number
    ? `${K}.${P}`
    : never
  : never;

export type TranslationKey = DeepKeys<typeof translations.vi>;
