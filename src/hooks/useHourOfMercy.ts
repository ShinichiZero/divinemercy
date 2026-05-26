import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'divine-mercy-notifications';

export function useHourOfMercy() {
  const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(() => {
    if (typeof localStorage === 'undefined') return false;
    return localStorage.getItem(STORAGE_KEY) === 'true';
  });

  const [timeUntil3PM, setTimeUntil3PM] = useState<string>('');
  const [isHourOfMercy, setIsHourOfMercy] = useState<boolean>(false);
  const [hasAlertedToday, setHasAlertedToday] = useState(false);

  const toggleNotifications = useCallback(async () => {
    if (!isNotificationsEnabled) {
      if (typeof window !== 'undefined' && 'Notification' in window) {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          setIsNotificationsEnabled(true);
          localStorage.setItem(STORAGE_KEY, 'true');
        } else {
          alert('Notification permission denied by your browser. In-app alerts will still work when open.');
        }
      } else {
        alert('Your browser does not support system notifications. In-app alerts will be used.');
      }
    } else {
      setIsNotificationsEnabled(false);
      localStorage.setItem(STORAGE_KEY, 'false');
    }
  }, [isNotificationsEnabled]);

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      
      // Calculate target 3PM
      const target = new Date(now);
      target.setHours(15, 0, 0, 0);

      // If it's past 3 PM, target tomorrow
      if (now.getTime() > target.getTime()) {
        target.setDate(target.getDate() + 1);
      }

      const diffMs = target.getTime() - now.getTime();
      
      const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      setTimeUntil3PM(`${hours}h ${minutes}m ${seconds}s`);

      // Check if it IS exactly the hour of mercy (3:00 - 3:01 PM window for alert)
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      if (currentHour === 15) {
        setIsHourOfMercy(true);

        if (currentMinute === 0 && !hasAlertedToday) {
          triggerAlert();
          setHasAlertedToday(true);
        }
      } else {
        setIsHourOfMercy(false);
        if (currentHour === 0) { // reset at midnight
           setHasAlertedToday(false);
        }
      }
    };

    const triggerAlert = () => {
      const message = "It is the Hour of Mercy. Jesus, I trust in You.";
      
      if (isNotificationsEnabled && 'Notification' in window && Notification.permission === 'granted') {
        new Notification("Hour of Mercy", {
          body: message,
          icon: `${import.meta.env.BASE_URL}icons/icon.svg`
        });
      } else {
        // Fallback to polite in-app alert if screen is active
        alert(message);
      }
    };

    checkTime();
    const interval = setInterval(checkTime, 1000);
    return () => clearInterval(interval);
  }, [isNotificationsEnabled, hasAlertedToday]);

  return {
    timeUntil3PM,
    isHourOfMercy,
    isNotificationsEnabled,
    toggleNotifications
  };
}
