import Bell from '@/utils/bell';
import { intoCountdownString } from '@/utils/countdown';
import { dateToSeconds, periodToSeconds } from '@/utils/util';

const OPENS = '7:00';
const REGULAR_DAYS = ['Standard Schedule', 'Activity Period', 'PM Assembly'];

export function isSummerBreak(date: Date): boolean {
  const monthAndDay = (date.getMonth() + 1) * 100 + date.getDate();
  return monthAndDay >= 527 && monthAndDay <= 812;
}

function nextDayLabel(date: Date, nextDate: Date): string {
  const daysAway = Math.round((new Date(nextDate).setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / 86400000);
  return nextDate.toLocaleDateString('en-US', daysAway < 7
    ? { weekday: 'short' }
    : { weekday: 'short', month: 'short', day: 'numeric' });
}

export function libraryStatus(bell: Bell, closes: string): { status: string, detail: string } | null {
  if (!REGULAR_DAYS.includes(bell.type)) return null;

  const now = dateToSeconds(bell.date);
  if (now < periodToSeconds(OPENS)) {
    return { status: 'Closed', detail: `Opens ${OPENS} am` };
  }

  const secondsLeft = periodToSeconds(closes) - now;
  if (secondsLeft > 0) {
    return { status: intoCountdownString(secondsLeft), detail: 'until close' };
  }

  if (isSummerBreak(bell.nextSchoolDay)) {
    return { status: 'Closed', detail: 'for the summer' };
  }

  const nextDay = nextDayLabel(bell.date, bell.nextSchoolDay);
  const nextType = Bell.getScheduleType(bell.nextSchoolDay, bell.schedules).name;
  return {
    status: 'Closed',
    detail: REGULAR_DAYS.includes(nextType) ? `Opens ${nextDay} ${OPENS} am` : `Hours vary ${nextDay}`,
  };
}
