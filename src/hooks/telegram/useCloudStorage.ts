import { useState, useCallback, useEffect } from 'react';

interface UseCloudStorageResult<T> {
  value: T;
  isLoading: boolean;
  error: Error | null;
  save: (newValue: T) => Promise<void>;
  remove: () => Promise<void>;
  refresh: () => Promise<void>;
}

export function useCloudStorage<T>(
  key: string,
  defaultValue: T
): UseCloudStorageResult<T> {
  const [value, setValue] = useState<T>(defaultValue);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const cloudStorage = window.Telegram?.WebApp?.CloudStorage;

  const load = useCallback(async () => {
    if (!cloudStorage) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    return new Promise<void>((resolve) => {
      cloudStorage.getItem(key, (err, stored) => {
        if (err) {
          setError(err);
        } else if (stored) {
          try {
            setValue(JSON.parse(stored));
          } catch {
            // Invalid JSON, use default
          }
        }
        setIsLoading(false);
        resolve();
      });
    });
  }, [cloudStorage, key]);

  // Load initial value
  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (newValue: T) => {
      setValue(newValue);

      if (!cloudStorage) return;

      return new Promise<void>((resolve, reject) => {
        cloudStorage.setItem(key, JSON.stringify(newValue), (err) => {
          if (err) {
            setError(err);
            reject(err);
          } else {
            resolve();
          }
        });
      });
    },
    [cloudStorage, key]
  );

  const remove = useCallback(async () => {
    setValue(defaultValue);

    if (!cloudStorage) return;

    return new Promise<void>((resolve, reject) => {
      cloudStorage.removeItem(key, (err) => {
        if (err) {
          setError(err);
          reject(err);
        } else {
          resolve();
        }
      });
    });
  }, [cloudStorage, key, defaultValue]);

  return {
    value,
    isLoading,
    error,
    save,
    remove,
    refresh: load,
  };
}

// Batch operations helper
export function useCloudStorageBatch() {
  const cloudStorage = window.Telegram?.WebApp?.CloudStorage;

  const getMultiple = useCallback(
    async <T extends Record<string, unknown>>(keys: string[]): Promise<Partial<T>> => {
      if (!cloudStorage) return {};

      return new Promise((resolve) => {
        cloudStorage.getItems(keys, (err, values) => {
          if (err || !values) {
            resolve({});
            return;
          }

          const result: Partial<T> = {};
          for (const [key, value] of Object.entries(values)) {
            if (value) {
              try {
                result[key as keyof T] = JSON.parse(value);
              } catch {
                // Skip invalid JSON
              }
            }
          }
          resolve(result);
        });
      });
    },
    [cloudStorage]
  );

  const deleteMultiple = useCallback(
    async (keys: string[]): Promise<void> => {
      if (!cloudStorage) return;

      return new Promise((resolve) => {
        cloudStorage.removeItems(keys, () => {
          resolve();
        });
      });
    },
    [cloudStorage]
  );

  return {
    getMultiple,
    deleteMultiple,
  };
}
