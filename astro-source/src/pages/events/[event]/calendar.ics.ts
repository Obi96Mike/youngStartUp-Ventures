import type { APIRoute } from 'astro';
import { getSummit, isUpcoming } from '../../../data/site';
const escape = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
export const GET: APIRoute = ({ params }) => {
  const event = getSummit(params.event);
  if (!event || !isUpcoming(event)) return new Response('Calendar dates are not available for this event.', { status:404 });
  const end = new Date(`${event.endDate}T00:00:00Z`); end.setUTCDate(end.getUTCDate()+1);
  const ymd = (s: string) => s.replaceAll('-','');
  const stamp = new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//youngStartup Ventures//Summit Dates//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:${event.id}@youngstartup.com`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${ymd(event.startDate)}`,`DTEND;VALUE=DATE:${ymd(end.toISOString().slice(0,10))}`,`SUMMARY:${escape(event.name)}`,`LOCATION:${escape(`${event.venue}, ${event.address || event.city}`)}`,`DESCRIPTION:${escape('Event date reminder. Check the official programme for session and check-in times. '+event.source)}`,`URL:${event.source}`,'END:VEVENT','END:VCALENDAR'];
  return new Response(lines.join('\r\n')+'\r\n',{headers:{'Content-Type':'text/calendar; charset=utf-8','Content-Disposition':`attachment; filename="${event.id}.ics"`,'Cache-Control':'no-store'}});
};
