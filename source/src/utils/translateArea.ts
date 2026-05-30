import { Language } from '../types/index';

// Dịch tên khu vực (Nguồn dữ liệu duy nhất)
export function translateArea(area: string | undefined, language: Language): string {
  if (!area) return language === 'vi' ? 'Chưa xác định' : 'Unknown';
  if (language === 'vi') return area;

  if (area.startsWith('Quận ')) {
    const num = area.split(' ')[1];
    return `District ${num}`;
  }

  const map: Record<string, string> = {
    'Bình Thạnh':  'Binh Thanh Dist.',
    'Thủ Đức':     'Thu Duc City',
    'Phú Nhuận':   'Phu Nhuan Dist.',
    'Gò Vấp':      'Go Vap Dist.',
    'Bình Dương':  'Binh Duong',
    'Khác':        'Other',
  };

  return map[area] ?? area;
}

// Trả về danh sách khu vực theo ngôn ngữ hiện tại
export function getAreaOptions(areas: string[], language: Language) {
  return areas.map(area => ({
    value: area,
    label: translateArea(area, language),
  }));
}
