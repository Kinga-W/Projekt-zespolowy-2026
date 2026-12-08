const StorageKeys = {
  IS_LOGGED_IN: 'IS_LOGGED_IN',
  ACTIVE_GARDENS: 'ACTIVE_GARDENS'
} as const;

export type StorageKeysType = (typeof StorageKeys)[keyof typeof StorageKeys];

class StorageUtility {
  static setItem<T>(key: StorageKeysType, value: T): void {
    try {
      const jsonValue = JSON.stringify(value);
      localStorage.setItem(key, jsonValue);
    } catch (e) {}
  }

  static getItem<T>(key: StorageKeysType): T | null {
    try {
      const jsonValue = localStorage.getItem(key);
      const value = jsonValue != null ? JSON.parse(jsonValue) : null;
      return value;
    } catch (e) {
      return null;
    }
  }

  static removeItem(key: StorageKeysType): void {
    try {
      localStorage.removeItem(key);
    } catch (e) {}
  }

  static clear(): void {
    try {
      localStorage.clear();
    } catch (error) {}
  }

  
  static getMultipleItems(
    keys: StorageKeysType[]
  ): Partial<Record<StorageKeysType, any>> {
    const result: Partial<Record<StorageKeysType, any>> = {};

    keys.forEach((key) => {
      result[key] = this.getItem(key);
    });

    return result;
  }

}

export { StorageUtility, StorageKeys };