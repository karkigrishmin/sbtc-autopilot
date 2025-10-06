import { useEffect, useRef } from 'react';

/**
 * Hook to auto-refresh data at regular intervals
 * @param callback - Function to call on each refresh
 * @param interval - Refresh interval in milliseconds (default: 60000 = 1 minute)
 * @param enabled - Whether auto-refresh is enabled (default: true)
 */
export function useAutoRefresh(
  callback: () => void,
  interval: number = 60000,
  enabled: boolean = true
): void {
  const savedCallback = useRef(callback);

  // Update ref when callback changes
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up interval
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const tick = (): void => {
      savedCallback.current();
    };

    const id = setInterval(tick, interval);

    return () => {
      clearInterval(id);
    };
  }, [interval, enabled]);
}

/**
 * Hook to refresh data when window gains focus
 * @param callback - Function to call when window gains focus
 */
export function useRefreshOnFocus(callback: () => void): void {
  const savedCallback = useRef(callback);

  // Update ref when callback changes
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up event listener
  useEffect(() => {
    const handleFocus = (): void => {
      savedCallback.current();
    };

    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
    };
  }, []);
}
