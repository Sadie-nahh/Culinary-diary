// Tiện ích lưu trữ LocalStorage an toàn (chống crash JSON)

export function safeParseJSON<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    console.warn('[Storage] Corrupt localStorage data, using fallback. Raw (first 100 chars):', raw.slice(0, 100));
    return fallback;
  }
}

export function safeSetItem(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('[Storage] Failed to write to localStorage:', key, e);
    return false;
  }
}
