/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { CHAPLET_SEQUENCE } from '../data/chapletData';
import useBoundStore, { sanitizeBeadingIndex } from './useBoundStore';

describe('useBoundStore localStorage helpers', () => {
  beforeEach(() => {
    localStorage.clear();
    useBoundStore.setState({ beadingIndex: 0 }); // reset store
  });

  it('initializes with beadingIndex 0', () => {
    const { beadingIndex } = useBoundStore.getState();
    expect(beadingIndex).toBe(0);
  });

  it('updates beadingIndex and persists to localStorage', () => {
    const { setBeadingIndex } = useBoundStore.getState();
    setBeadingIndex(15);
    
    expect(useBoundStore.getState().beadingIndex).toBe(15);
    
    const storedState = JSON.parse(localStorage.getItem('divine-mercy-storage') || '{}');
    expect(storedState.state.beadingIndex).toBe(15);
  });

  it('sanitizes invalid and out-of-range progress values', () => {
    const { setBeadingIndex } = useBoundStore.getState();
    setBeadingIndex(-5);
    expect(useBoundStore.getState().beadingIndex).toBe(0);

    setBeadingIndex(999);
    expect(useBoundStore.getState().beadingIndex).toBe(CHAPLET_SEQUENCE.length - 1);

    expect(sanitizeBeadingIndex(Number.NaN)).toBe(0);
    expect(sanitizeBeadingIndex(2.9)).toBe(2);
  });

  it('resets progress back to 0', () => {
    const { setBeadingIndex, resetProgress } = useBoundStore.getState();
    setBeadingIndex(42);
    expect(useBoundStore.getState().beadingIndex).toBe(42);
    
    resetProgress();
    expect(useBoundStore.getState().beadingIndex).toBe(0);
    
    const storedState = JSON.parse(localStorage.getItem('divine-mercy-storage') || '{}');
    expect(storedState.state.beadingIndex).toBe(0);
  });
});
