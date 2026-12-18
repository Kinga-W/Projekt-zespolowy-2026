const StorageKeys = {
  IS_LOGGED_IN: 'IS_LOGGED_IN',
  ACTIVE_GARDENS: 'ACTIVE_GARDENS',
} as const;

export type StorageKeysType =
  (typeof StorageKeys)[keyof typeof StorageKeys];

class StorageUtility {
  static setItem<T>(
    key: StorageKeysType,
    value: T
  ): void {
    const jsonValue = JSON.stringify(value);
    localStorage.setItem(key, jsonValue);
  }

  static getItem<T>(
    key: StorageKeysType
  ): T | null {
    const jsonValue = localStorage.getItem(key);

    if (jsonValue === null) return null;

    return JSON.parse(jsonValue) as T;
  }

  static removeItem(key: StorageKeysType): void {
    localStorage.removeItem(key);
  }

  static clear(): void {
    localStorage.clear();
  }

  static getMultipleItems(
    keys: StorageKeysType[]
  ): Partial<Record<StorageKeysType, unknown>> {
    const result: Partial<
      Record<StorageKeysType, unknown>
    > = {};

    keys.forEach((key) => {
      result[key] = this.getItem(key);
    });

    return result;
  }
}

export { StorageUtility, StorageKeys };
