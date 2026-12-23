// iCalendar (RFC 5545) output with one all-day entry per event. The route handler
// (src/pages/[locale]/upcoming.ics.ts) only returns this result.

export interface CalendarEvent {
  /** Stays the same between builds, so a calendar that subscribed updates the entry instead of adding one. */
  uid: string;
  /** "YYYY-MM-DD" */
  date: string;
  title: string;
  description: string;
  url: string;
  /** "YYYY-MM-DD" on which the entry was last changed. */
  updatedAt: string;
}

// Backslash, semicolon and comma are special in TEXT values; line breaks are written as "\n".
function escapeText(value: string): string {
  return value.replace(/[\\;,]/g, (char) => `\\${char}`).replace(/\r?\n/g, "\\n");
}

const MAX_OCTETS = 75;

// Longer lines continue on the next one after a space, and the cut must not fall inside a multi-byte character.
function fold(line: string): string {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let part = "";
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > MAX_OCTETS) {
      parts.push(part);
      part = "";
      // The leading space of the continuation counts too.
      size = 1;
    }
    part += char;
    size += bytes;
  }
  parts.push(part);
  return parts.join("\r\n ");
}

function compact(isoDate: string): string {
  return isoDate.replaceAll("-", "");
}

function nextDay(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function buildCalendar({ name, events }: { name: string; events: CalendarEvent[] }): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Service Anatomy//Upcoming changes//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(name)}`,
    ...events.flatMap((event) => [
      "BEGIN:VEVENT",
      `UID:${event.uid}`,
      `DTSTAMP:${compact(event.updatedAt)}T000000Z`,
      `DTSTART;VALUE=DATE:${compact(event.date)}`,
      // The end of an all-day entry is the first day after it.
      `DTEND;VALUE=DATE:${compact(nextDay(event.date))}`,
      `SUMMARY:${escapeText(event.title)}`,
      `DESCRIPTION:${escapeText(event.description)}`,
      `URL:${event.url}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];
  return `${lines.map(fold).join("\r\n")}\r\n`;
}
