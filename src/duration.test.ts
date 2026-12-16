import { describe, expect, it } from 'vitest';
import { accuracyRecord, durationKey, summarize } from './engine';

describe('duration records', () => {
  it('preserves the classic key and separates 30-second records', () => {
    expect(durationKey('best', 60)).toBe('best');
    expect(durationKey('best', 30)).toBe('best:30');
  });
  it('does not reward an empty or one-answer accuracy record', () => {
    expect(accuracyRecord(null, summarize(0, 0, 0, 30))).toBeNull();
    expect(accuracyRecord(null, summarize(1, 0, 0, 30))).toBeNull();
  });
  it('compares accuracy first, then answered count, within one duration', () => {
    const precise = accuracyRecord(null, summarize(10, 0, 2, 30))!;
    expect(accuracyRecord(JSON.stringify(precise), summarize(20, 1, 3, 30))).toEqual(precise);
    expect(accuracyRecord(JSON.stringify(precise), summarize(12, 0, 3, 30))?.answered).toBe(12);
    expect(accuracyRecord(JSON.stringify(precise), summarize(9, 1, 3, 60))?.seconds).toBe(60);
  });
});
