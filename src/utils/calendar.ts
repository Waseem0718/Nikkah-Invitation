import { weddingData } from '../data/weddingData';

const EVENT_TITLE = `Nikkah & Valima — ${weddingData.groom.name} & ${weddingData.bride.name}`;
const EVENT_LOCATION = `${weddingData.venue.name}, ${weddingData.venue.location}`;
const EVENT_DESCRIPTION = [
  `With the blessings of Almighty Allah, you are cordially invited to the wedding of ${weddingData.groom.name} & ${weddingData.bride.name}.`,
  '',
  'Wedding Date: Thursday, 14 January 2027',
  'Nikkah: 11:30 AM – 12:30 PM',
  'Valima: 1:00 PM – 3:00 PM',
  `Venue: ${EVENT_LOCATION}`,
  `Google Maps: ${weddingData.venue.mapsUrl}`,
].join('\n');

// 14 January 2027, 11:30 AM – 3:00 PM Asia/Kolkata (IST, UTC+05:30)
export function getGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: EVENT_TITLE,
    dates: '20270114T113000/20270114T150000',
    ctz: 'Asia/Kolkata',
    details: EVENT_DESCRIPTION,
    location: EVENT_LOCATION,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadWeddingIcs(): void {
  const escapedDesc = EVENT_DESCRIPTION.replace(/\n/g, '\\n');
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nikkah Invitation//Irfan & Naziya//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    'UID:nikkah-irfan-naziya-20270114@nikkah-invitation',
    'DTSTAMP:20261211T000000Z',
    'DTSTART;TZID=Asia/Kolkata:20270114T113000',
    'DTEND;TZID=Asia/Kolkata:20270114T150000',
    `SUMMARY:${EVENT_TITLE}`,
    `LOCATION:${EVENT_LOCATION}`,
    `DESCRIPTION:${escapedDesc}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Irfan-Naziya-Nikkah-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
