import type { Summit } from '../data/site';

export type CountdownEvent = Pick<Summit, 'startDate' | 'endDate' | 'timezone' | 'status' | 'countdownStart'>;
export interface SummitCountdownState {
  phase: 'upcoming' | 'starts-today' | 'in-progress' | 'ended' | 'cancelled' | 'postponed' | 'unavailable';
  days: number | null;
  hours: number | null;
  minutes: number | null;
  seconds: number | null;
  label: string;
}

function calendarDay(date: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const parsed = new Date(`${date}T00:00:00.000Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return null;
  return parsed.getTime() / 86_400_000;
}

function status(phase: SummitCountdownState['phase'], label: string): SummitCountdownState {
  return { phase, days: null, hours: null, minutes: null, seconds: null, label };
}

/** A supplied timed target is explicit; editions without one retain a date-only counter. */
export function getSummitCountdown(event: CountdownEvent, now = new Date()): SummitCountdownState {
  if (event.status === 'cancelled') return status('cancelled', 'Event cancelled');
  if (event.status === 'postponed') return status('postponed', 'New dates to be announced');
  if (event.status === 'past') return status('ended', 'Event has ended');

  const unavailable = status('unavailable', 'Dates to be confirmed');
  const start = calendarDay(event.startDate);
  const end = calendarDay(event.endDate);
  if (start === null || end === null || end < start || !Number.isFinite(now.getTime())) return unavailable;

  let today: number | null;
  let eventDay: (value: Date) => number | null;
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: event.timezone, year: 'numeric', month: '2-digit', day: '2-digit',
    });
    eventDay = (value: Date) => {
      const parts = formatter.formatToParts(value);
      const part = (type: string) => parts.find(item => item.type === type)?.value ?? '';
      return calendarDay(`${part('year')}-${part('month')}-${part('day')}`);
    };
    today = eventDay(now);
  } catch {
    return unavailable;
  }
  if (today === null) return unavailable;
  if (today > end) return status('ended', 'Event has ended');

  if (event.countdownStart !== undefined) {
    // Require an explicit UTC offset and valid date/time components, not a host-local timestamp.
    const timestamp = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):(\d{2})(Z|[+-]\d{2}:\d{2})$/.exec(event.countdownStart);
    if (!timestamp || calendarDay(timestamp[1]) === null || Number(timestamp[2]) > 23 || Number(timestamp[3]) > 59 || Number(timestamp[4]) > 59) return unavailable;
    const target = new Date(event.countdownStart);
    if (!Number.isFinite(target.getTime()) || eventDay(target) !== start) return unavailable;
    const remaining = Math.ceil((target.getTime() - now.getTime()) / 1000);
    if (remaining <= 0) return status('in-progress', 'Summit in progress');
    return {
      phase: 'upcoming', days: Math.floor(remaining / 86_400),
      hours: Math.floor(remaining % 86_400 / 3600),
      minutes: Math.floor(remaining % 3600 / 60), seconds: remaining % 60,
      label: 'to go',
    };
  }

  if (today === start) return status('starts-today', 'Starts today');
  if (today > start) return status('in-progress', 'Summit in progress');
  const days = start - today;
  return { phase: 'upcoming', days, hours: null, minutes: null, seconds: null, label: days === 1 ? 'day to go' : 'days to go' };
}
