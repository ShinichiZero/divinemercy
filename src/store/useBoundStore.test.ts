/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach } from 'vitest';
import useBoundStore from './useBoundStore';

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
