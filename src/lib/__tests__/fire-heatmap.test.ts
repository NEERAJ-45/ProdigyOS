import { describe, expect, it } from 'vitest';
import { FIRE_COLORS, fireTint } from '@/lib/fire-heatmap';

describe('fireTint', () => {
  it('leaves the cold bucket untinted', () => {
    expect(fireTint('0')).toEqual({});
  });

  it('tints active days and glows on the hottest', () => {
    for (const bucket of ['1', '2', '3', '4'] as const) {
      expect(fireTint(bucket).backgroundColor).toBeTruthy();
    }
    expect(fireTint('4').boxShadow).toContain('251,191,36');
  });

  it('orders swatches from cold ash to hot amber', () => {
    expect(FIRE_COLORS).toEqual(['#1c1917', '#451a03', '#9a3412', '#ea580c', '#fbbf24']);
  });
});
