/**
 * Local Storage Hook
 * Persist data to local storage automatically
 */
import { useEffect, useCallback } from 'react';

export const useLocalStoragePersist = (key, data, shouldPersist = true) => {
  useEffect(() => {
    if (shouldPersist && data) {
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch (error) {
        console.error(`Error saving to localStorage:`, error);
      }
    }
  }, [key, data, shouldPersist]);
};

export const useLocalStorageLoad = (key, defaultValue) => {
  return useCallback(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error loading from localStorage:`, error);
      return defaultValue;
    }
  }, [key, defaultValue]);
};

export default useLocalStoragePersist;
