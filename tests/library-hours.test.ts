import { describe, expect, it } from 'vitest';
import Bell from '@/utils/bell';
import { isSummerBreak, libraryStatus } from '@/utils/library-hours';
import type { ScheduleCollection } from '@/utils/types';

const modes = [{ name: 'Normal', start: ['8:30'], end: ['15:25'], periods: ['1'] }];
const schedules = [
  { name: 'Standard Schedule', dates: ['weekdays'], modes },
  { name: 'Late Arrival', dates: ['9/17/2026'], modes },
  { name: 'No School', dates: ['12/21/2026-1/5/2027', '5/27/2027'], modes: [] },
  { name: 'No School (Weekend)', dates: ['weekends'], modes: [] },
] as unknown as ScheduleCollection[];

const statusAt = (time: string) => libraryStatus(new Bell(new Date(time), schedules), '16:00');

describe('libraryStatus', () => {
  it('shows the opening time before opening', () => {
    expect(statusAt('2026/09/16 6:59:59')).toEqual({ status: 'Closed', detail: 'Opens 7:00 am' });
  });

  it('counts down to closing while open', () => {
    expect(statusAt('2026/09/16 7:00:00')).toEqual({ status: '9:00:00', detail: 'until close' });
    expect(statusAt('2026/09/16 15:59:59')).toEqual({ status: '0:01', detail: 'until close' });
  });

  it('shows the next school day after closing', () => {
    expect(statusAt('2026/09/15 16:00:00')).toEqual({ status: 'Closed', detail: 'Opens Wed 7:00 am' });
  });

  it('skips the weekend', () => {
    expect(statusAt('2026/09/18 16:00:00')).toEqual({ status: 'Closed', detail: 'Opens Mon 7:00 am' });
  });

  it('does not promise an opening time when hours vary on the next school day', () => {
    expect(statusAt('2026/09/16 16:00:00')).toEqual({ status: 'Closed', detail: 'Hours vary Thu' });
  });

  it('includes the date when the next school day is a week or more away', () => {
    expect(statusAt('2026/12/18 16:00:00')).toEqual({ status: 'Closed', detail: 'Opens Wed, Jan 6 7:00 am' });
  });

  it('does not promise an opening time after the last day of school', () => {
    expect(statusAt('2027/05/26 16:00:00')).toEqual({ status: 'Closed', detail: 'for the summer' });
  });

  it('has no status on days when hours vary', () => {
    expect(statusAt('2026/09/17 12:00:00')).toBeNull();
  });
});

describe('isSummerBreak', () => {
  it('covers the days between summer school and the first day of school', () => {
    expect(isSummerBreak(new Date('2026/07/24 12:00:00'))).toBe(true);
    expect(isSummerBreak(new Date('2026/08/12 12:00:00'))).toBe(true);
    expect(isSummerBreak(new Date('2027/05/28 12:00:00'))).toBe(true);
  });

  it('excludes the first and last days of school', () => {
    expect(isSummerBreak(new Date('2026/08/13 12:00:00'))).toBe(false);
    expect(isSummerBreak(new Date('2027/05/26 12:00:00'))).toBe(false);
  });
});
