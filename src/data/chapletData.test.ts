import { describe, it, expect } from 'vitest';
import { CHAPLET_SEQUENCE } from './chapletData';

describe('chapletData sequence', () => {
  it('should have exactly 64 beads/steps', () => {
    expect(CHAPLET_SEQUENCE.length).toBe(64);
  });

  it('should start with Sign of the Cross and Opening Prayers', () => {
    expect(CHAPLET_SEQUENCE[0].id).toBe('sign_of_cross');
    expect(CHAPLET_SEQUENCE[1].id).toBe('opening_1');
    expect(CHAPLET_SEQUENCE[2].id).toBe('opening_2');
    expect(CHAPLET_SEQUENCE[3].id).toBe('our_father');
    expect(CHAPLET_SEQUENCE[4].id).toBe('hail_mary');
    expect(CHAPLET_SEQUENCE[5].id).toBe('creed');
  });

  it('should have 5 decades, each starting with Eternal Father and followed by 10 Sorrowful Passions', () => {
    for (let decade = 0; decade < 5; decade++) {
      const startIndex = 6 + (decade * 11);
      expect(CHAPLET_SEQUENCE[startIndex].id).toBe('eternal_father');
      for (let i = 1; i <= 10; i++) {
        expect(CHAPLET_SEQUENCE[startIndex + i].id).toBe('sorrowful_passion');
      }
    }
  });

  it('should conclude with Holy God, Closing Prayer, and Sign of the Cross', () => {
    expect(CHAPLET_SEQUENCE[61].id).toBe('holy_god');
    expect(CHAPLET_SEQUENCE[62].id).toBe('closing');
    expect(CHAPLET_SEQUENCE[63].id).toBe('sign_of_cross');
  });
});
