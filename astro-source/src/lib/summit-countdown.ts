import type { Summit } from '../data/site';

export type CountdownEvent = Pick<Summit, 'startDate' | 'endDate' | 'timezone' | 'status'>;
export interface SummitCountdownState {
  phase: 'upcoming' | 'starts-today' | 'in-progress' | 'ended' | 'cancelled' | 'postponed' | 'unavailable';
  days: number | null;
  label: string;
}

function calendarDay(date: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const parsed = new Date(`${date}T00:00:00.000Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return null;
  return parsed.getTime() / 86_400_000;
}

/** Count calendar dates in the event's time zone, without assuming an opening hour. */
export function getSummitCountdown(event: CountdownEvent, now = new Date()): SummitCountdownState {
  if (event.status === 'cancelled') return { phase: 'cancelled', days: null, label: 'Event cancelled' };
  if (event.status === 'postponed') return { phase: 'postponed', days: null, label: 'New dates to be announced' };
  if (event.status === 'past') return { phase: 'ended', days: null, label: 'Event has ended' };

  const unavailable: SummitCountdownState = { phase: 'unavailable', days: null, label: 'Dates to be confirmed' };
  const start = calendarDay(event.startDate);
  const end = calendarDay(event.endDate);
  if (start === null || end === null || end < start || !Number.isFinite(now.getTime())) return unavailable;

  let today: number | null;
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: event.timezone, year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(now);
    const part = (type: string) => parts.find(value => value.type === type)?.value ?? '';
    today = calendarDay(`${part('year')}-${part('month')}-${part('day')}`);
  } catch {
    return unavailable;
  }
  if (today === null) return unavailable;
  if (today > end) return { phase: 'ended', days: null, label: 'Event has ended' };
  if (today === start) return { phase: 'starts-today', days: null, label: 'Starts today' };
  if (today > start) return { phase: 'in-progress', days: null, label: 'Summit in progress' };
  const days = start - today;
  return { phase: 'upcoming', days, label: days === 1 ? 'day to go' : 'days to go' };
}
