import { describe, expect, it } from 'vitest';
import Bell from '@/utils/bell';
import { pageTitle } from '@/utils/countdown';
import type { ScheduleCollection } from '@/utils/types';

const schoolDay = (start: string[], end: string[]) => [{
  name: 'Test',
  dates: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  modes: [{ name: 'Normal', start, end, periods: start.map((_, i) => `${i + 1}`) }],
}] as unknown as ScheduleCollection[];

const titleAt = (time: string, schedules = schoolDay(['8:30', '9:25'], ['9:20', '15:25'])) => {
  const date = new Date(`2026/09/16 ${time}`);
  return pageTitle(new Bell(date, schedules), date);
};

describe('pageTitle', () => {
  it('shows minutes and seconds during a period', () => {
    expect(titleAt('9:00:05')).toBe('19:55 - stevenson.space');
  });

  it('counts down during passing periods', () => {
    expect(titleAt('9:21:00')).toBe('4:00 - stevenson.space');
  });

  it('shows seconds when one hour is left and drops them above that', () => {
    expect(titleAt('14:25:00')).toBe('1:00:00 - stevenson.space');
    expect(titleAt('14:24:59')).toBe('1:00 - stevenson.space');
    expect(titleAt('14:00:00')).toBe('1:25 - stevenson.space');
    expect(titleAt('12:20:00')).toBe('3:05 - stevenson.space');
  });

  it('shows only hours when ten or more are left', () => {
    expect(titleAt('8:30:00', schoolDay(['8:00'], ['20:00']))).toBe('11h - stevenson.space');
  });

  it('shows only the site name before and after school', () => {
    expect(titleAt('7:00:00')).toBe('stevenson.space');
    expect(titleAt('15:25:00')).toBe('stevenson.space');
    // ?date= pages stop the clock at midnight
    expect(titleAt('0:00:00')).toBe('stevenson.space');
  });

  it('shows only the site name when there is no school', () => {
    const date = new Date('2026/09/19 12:00:00');
    expect(pageTitle(new Bell(date), date)).toBe('stevenson.space');
  });
});
