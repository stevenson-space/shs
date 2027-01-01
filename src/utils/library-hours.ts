import Bell from '@/utils/bell';
import { intoCountdownString } from '@/utils/countdown';
import { dateToSeconds, periodToSeconds } from '@/utils/util';

const OPENS = '7:00';
const REGULAR_DAYS = ['Standard Schedule', 'Activity Period', 'PM Assembly'];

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

  const nextDay = bell.nextSchoolDay.toLocaleDateString('en-US', { weekday: 'short' });
  const nextType = Bell.getScheduleType(bell.nextSchoolDay, bell.schedules).name;
  return {
    status: 'Closed',
    detail: REGULAR_DAYS.includes(nextType) ? `Opens ${nextDay} ${OPENS} am` : `Hours vary ${nextDay}`,
  };
}
