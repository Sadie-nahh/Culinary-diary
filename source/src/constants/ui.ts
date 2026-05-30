// Bộ biến trung tâm thiết kế (Design Tokens) - Chỉnh style toàn cục ở đây

// Cấu hình bo góc
export const RADIUS = {
  sm: 'rounded-lg',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  xl: 'rounded-3xl',
  card: 'rounded-[2rem]',
  full: 'rounded-full',
} as const;

// Cấu hình khoảng cách
export const SPACING = {
  xs:  'p-2',
  sm:  'p-3',
  md:  'p-4',
  lg:  'p-5',
  xl:  'p-6',
  gap: {
    xs: 'gap-1',
    sm: 'gap-2',
    md: 'gap-3',
    lg: 'gap-4',
    xl: 'gap-6',
  },
} as const;

// Cấu hình phông chữ
export const TEXT = {
  pageTitle:    'text-3xl font-black text-text-main tracking-tight',
  pageSubtitle: 'text-text-sub text-sm font-bold uppercase tracking-widest',
  label:        'text-[10px] font-black text-muted-sub uppercase tracking-widest opacity-80',
  labelModal:   'text-xs font-black text-coffee-brown uppercase tracking-widest flex items-center gap-2',
  sectionTitle: 'text-base font-black text-text-main tracking-tight',
  body:         'text-sm font-medium text-text-main',
  caption:      'text-xs font-bold text-text-sub',
  micro:        'text-[9px] font-black uppercase tracking-widest',
} as const;

// Cấu hình ô nhập liệu
// Các kiểu ô nhập (auth, modal, page, search) & trạng thái (normal, error)
export const INPUT = {
  base:   'w-full px-4 py-2.5 focus:outline-none focus:ring-4 transition-all font-bold text-sm text-text-main placeholder:text-text-sub/55',
  auth:   'bg-warm-cream rounded-xl border border-warm-cream shadow-sm',
  modal:  'bg-warm-cream rounded-xl border border-warm-cream shadow-sm',
  page:   'bg-warm-cream rounded-xl border border-warm-cream shadow-sm',
  search: 'bg-white rounded-xl border border-white pl-9 pr-4 py-2.5 text-xs shadow-sm',
  normal: 'border-dusty-rose/30 focus:ring-dusty-rose/10 focus:border-dusty-rose focus:shadow-[0_0_15px_rgba(224,138,153,0.2)]',
  error:  'border-red-500 focus:ring-red-500/10 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]',
} as const;

// Cấu hình thẻ Select
export const SELECT = {
  base:   'w-full px-5 py-3 focus:outline-none focus:ring-4 transition-all font-bold text-sm text-text-main appearance-none cursor-pointer',
  modal:  'bg-warm-cream rounded-xl border border-warm-cream shadow-sm',
  normal: 'border-dusty-rose/30 focus:ring-dusty-rose/10 focus:border-dusty-rose',
  error:  'border-red-500 focus:ring-red-500/10 focus:border-red-500',
} as const;

// Cấu hình khung Textarea
export const TEXTAREA = {
  base:   'w-full px-5 py-3 focus:outline-none focus:ring-4 transition-all font-bold text-sm text-text-main placeholder:text-text-sub/55 resize-none',
  modal:  'bg-warm-cream rounded-xl border border-warm-cream shadow-sm min-h-[100px]',
  normal: 'border-dusty-rose/30 focus:ring-dusty-rose/10 focus:border-dusty-rose focus:shadow-[0_0_15px_rgba(224,138,153,0.2)]',
  error:  'border-red-500 focus:ring-red-500/10 focus:border-red-500',
} as const;

// Cấu hình Nút bấm
export const BUTTON = {
  primary:   'bg-dusty-rose hover:bg-dusty-rose/90 text-white font-black rounded-xl shadow-2xl shadow-dusty-rose/30 transition-all active:scale-[0.98] press-effect',
  secondary: 'bg-white border border-warm-cream text-text-sub hover:text-dusty-rose hover:border-dusty-rose transition-all rounded-xl press-effect',
  sage:      'bg-sage-green hover:bg-sage-green/90 text-white font-black rounded-xl shadow-lg shadow-sage-green/20 transition-all active:scale-[0.98] press-effect',
  danger:    'bg-red-500 hover:bg-red-600 text-white font-black rounded-xl transition-all active:scale-[0.98] press-effect',
  ghost:     'text-text-sub hover:text-dusty-rose hover:bg-bg-main transition-all rounded-xl press-effect',
  dark:      'bg-text-main text-white font-black rounded-xl shadow-lg transition-all active:scale-[0.95] press-effect',
  size: {
    xs: 'px-4 py-1.5 text-[10px] uppercase tracking-widest border-2 border-white',
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2 text-xs',
    lg: 'w-full py-3.5 text-sm uppercase tracking-widest',
  },
} as const;

// Cấu hình nhóm màu
export const COLORS = {
  primary:      'text-dusty-rose',
  primaryBg:    'bg-dusty-rose',
  primaryLight: 'bg-dusty-rose/10',
  success:      'text-sage-green',
  error:        'text-red-500',
  muted:        'text-text-sub',
  border:       'border-dusty-rose/10',
  borderLight:  'border-warm-cream',
} as const;

// Cấu hình Thẻ hiển thị
export const CARD = {
  base:    'bg-white rounded-[2rem] border border-dusty-rose/10 shadow-pink-soft',
  hover:   'hover-lift transition-all duration-300 cursor-pointer',
  padding: 'p-4 md:p-5',
} as const;

// Cấu hình Modal Pop-up
export const MODAL = {
  width:       'max-w-lg w-full',
  formPadding: 'px-6 py-6 pb-12',
  background:  'bg-soft-pink/20',
  header:      'text-xl font-bold text-text-main',
  footer:      'flex gap-3 justify-end mt-6',
  labelDot: {
    rose:   'w-2 h-2 rounded-full bg-dusty-rose shrink-0',
    green:  'w-2 h-2 rounded-full bg-sage-green shrink-0',
    brown:  'w-2 h-2 rounded-full bg-coffee-brown shrink-0',
  },
} as const;
