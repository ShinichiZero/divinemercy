/**
 * @vitest-environment jsdom
 */
import { renderHook } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useHourOfMercy } from './useHourOfMercy';

describe('useHourOfMercy', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('identifies when it is exactly the Hour of Mercy (3:00 PM - 3:59 PM)', () => {
    // Set time to 3:30 PM
    const date = new Date();
    date.setHours(15, 30, 0, 0);
    vi.setSystemTime(date);

    const { result } = renderHook(() => useHourOfMercy());
    
    expect(result.current.isHourOfMercy).toBe(true);
    expect(result.current.timeUntil3PM).toBe('23h 30m 0s'); // countdown continues to tomorrow
  });

  it('correctly calculates time until 3 PM from earlier in the day', () => {
    // Set time to 1:00 PM
    const date = new Date();
    date.setHours(13, 0, 0, 0);
    vi.setSystemTime(date);

    const { result } = renderHook(() => useHourOfMercy());
    
    expect(result.current.isHourOfMercy).toBe(false);
    expect(result.current.timeUntil3PM).toBe('2h 0m 0s');
  });

  it('correctly calculates time until 3 PM the next day when it is past 4 PM', () => {
    // Set time to 5:00 PM (17:00)
    const date = new Date();
    date.setHours(17, 30, 0, 0); // 17:30
    vi.setSystemTime(date);

    const { result } = renderHook(() => useHourOfMercy());
    
    expect(result.current.isHourOfMercy).toBe(false);
    // Until next day's 15:00. Time from 17:30 to next day 15:00 is 21 hours and 30 minutes.
    expect(result.current.timeUntil3PM).toBe('21h 30m 0s');
  });
});
