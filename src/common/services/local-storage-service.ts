export const LocalStorageServiceKeys = {
  THEME: 'theme',
} as const;

export type LocalStorageServiceKeys = (typeof LocalStorageServiceKeys)[keyof typeof LocalStorageServiceKeys];

class LocalStorageService {
  get<T>(key: LocalStorageServiceKeys | string): T | null {
    try {
      const item = localStorage.getItem(key);

      return item === null ? null : JSON.parse(item);
    } catch {
      // Storage unavailable (disabled, sandboxed, privacy mode) or the stored
      // value is corrupt — fall back to a missing value instead of crashing.
      return null;
    }
  }

  set<T>(key: LocalStorageServiceKeys | string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Write failed (quota or disabled storage) — the app must not crash;
      // the value simply won't persist.
    }
  }

  remove(key: LocalStorageServiceKeys | string): void {
    try {
      localStorage.removeItem(key);
    } catch {
      // Storage unavailable — nothing to remove.
    }
  }

  clear(): void {
    try {
      localStorage.clear();
    } catch {
      // Storage unavailable — nothing to clear.
    }
  }
}

export default new LocalStorageService();
