import { business } from '../data/business';

const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const DAY_LONG = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;
const SCHEMA_DAY = [
  'https://schema.org/Sunday',
  'https://schema.org/Monday',
  'https://schema.org/Tuesday',
  'https://schema.org/Wednesday',
  'https://schema.org/Thursday',
  'https://schema.org/Friday',
  'https://schema.org/Saturday',
] as const;

const SHORT_TO_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export interface OpeningRange {
  opens: string;
  closes: string;
  label: string;
}

export interface DayHours {
  dayIndex: number;
  dayShort: string;
  dayLong: string;
  closed: boolean;
  allDay: boolean;
  ranges: OpeningRange[];
  label: string;
}

export function absoluteUrl(path = '/'): string {
  return new URL(path, `${business.siteUrl}/`).toString();
}

export function truncate(text: string, maxLength = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : maxLength - 1).trimEnd()}…`;
}

export function formatPhone(phone: string): string {
  if (!phone) return '';
  const plus = phone.match(/^\+(\d{1,3})\s?\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})$/);
  if (plus) return `+${plus[1]} (${plus[2]}) ${plus[3]}-${plus[4]}`;
  const local = phone.match(/^\(?(\d{3})\)?[\s.-]?(\d{3})[\s.-]?(\d{4})$/);
  if (local) return `(${local[1]}) ${local[2]}-${local[3]}`;
  return phone;
}

export function phoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

export function whatsappHref(phone: string, text?: string): string {
  let digits = phone.replace(/\D/g, '');
  if (digits.length === 10) digits = `1${digits}`;
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

function to24Hour(hour: string, minute: string | undefined, meridiem: string | undefined): string {
  let h = Number(hour);
  const m = Number(minute || '0');
  const suffix = (meridiem || '').toUpperCase();

  if (suffix === 'PM' && h !== 12) h += 12;
  if (suffix === 'AM' && h === 12) h = 0;

  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function parseRanges(value: string): OpeningRange[] {
  const cleaned = value
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return [];
  if (/closed/i.test(cleaned)) return [];
  if (/open 24 hours|24 hours|24\/7/i.test(cleaned)) {
    return [{ opens: '00:00', closes: '23:59', label: 'Open 24 hours' }];
  }

  const ranges: OpeningRange[] = [];
  const parts = cleaned.split(/\s*,\s*(?=\d)/);

  for (const part of parts) {
    const match = part.match(
      /(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?\s*-\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?/i,
    );
    if (!match) continue;

    const [, startHour, startMin, startMeridiem, endHour, endMin, endMeridiem] = match;
    const startSuffix = startMeridiem || endMeridiem;
    const endSuffix = endMeridiem || startMeridiem;

    ranges.push({
      opens: to24Hour(startHour, startMin, startSuffix),
      closes: to24Hour(endHour, endMin, endSuffix),
      label: part.replace(/\s+/g, ' ').trim(),
    });
  }

  return ranges;
}

/**
 * Parses the free-form hours string generated from Google Maps into a
 * predictable weekly structure. Falls back to an empty array when the input
 * cannot be interpreted.
 */
export function parseWeeklyHours(hours: string): DayHours[] {
  if (!hours) return [];

  const normalized = hours.replace(/[–—]/g, '-');
  const segments = normalized.split(/,\s*(?=(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b)/);
  const byDay = new Map<number, { closed: boolean; allDay: boolean; ranges: OpeningRange[]; raw: string }>();

  for (const segment of segments) {
    const match = segment.match(
      /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:\s*-\s*(Mon|Tue|Wed|Thu|Fri|Sat|Sun))?:?\s*(.*)$/,
    );
    if (!match) continue;

    const [, startDay, endDay, value] = match;
    const startIndex = SHORT_TO_INDEX[startDay];
    const endIndex = endDay ? SHORT_TO_INDEX[endDay] : startIndex;
    const range = parseRanges(value);
    const closed = /closed/i.test(value) || (!range.length && !/24/i.test(value));
    const allDay = range.some((r) => r.opens === '00:00' && r.closes === '23:59');

    for (let i = startIndex; i <= endIndex; i++) {
      byDay.set(i, { closed, allDay, ranges: range, raw: value.trim() });
    }
  }

  if (byDay.size === 0) {
    // Handle compact formats such as "Mon-Fri 9:00-17:00" that were not split.
    const match = normalized.match(
      /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:\s*-\s*(Mon|Tue|Wed|Thu|Fri|Sat|Sun))?\s+(.+)$/,
    );
    if (match) {
      const [, startDay, endDay, value] = match;
      const startIndex = SHORT_TO_INDEX[startDay];
      const endIndex = endDay ? SHORT_TO_INDEX[endDay] : startIndex;
      const range = parseRanges(value);
      const closed = /closed/i.test(value) || !range.length;
      const allDay = range.some((r) => r.opens === '00:00' && r.closes === '23:59');
      for (let i = startIndex; i <= endIndex; i++) {
        byDay.set(i, { closed, allDay, ranges: range, raw: value.trim() });
      }
    }
  }

  return Array.from({ length: 7 }, (_, dayIndex) => {
    const entry = byDay.get(dayIndex);
    if (!entry) {
      return {
        dayIndex,
        dayShort: DAY_SHORT[dayIndex],
        dayLong: DAY_LONG[dayIndex],
        closed: true,
        allDay: false,
        ranges: [],
        label: 'Closed',
      };
    }
    return {
      dayIndex,
      dayShort: DAY_SHORT[dayIndex],
      dayLong: DAY_LONG[dayIndex],
      closed: entry.closed,
      allDay: entry.allDay,
      ranges: entry.ranges,
      label: entry.closed ? 'Closed' : entry.allDay ? 'Open 24 hours' : entry.raw || 'See business',
    };
  });
}

export function openingHoursSchema(hours: string) {
  const week = parseWeeklyHours(hours);
  return week.flatMap((day) => {
    if (day.closed || day.ranges.length === 0) return [];
    return day.ranges.map((range) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: SCHEMA_DAY[day.dayIndex],
      opens: range.opens,
      closes: range.closes,
    }));
  });
}

export function schemaTypeForCategory(categorySlug: string): string {
  switch (categorySlug) {
    case 'real-estate-agency':
    case 'real-estate-agent':
    case 'vacation-home-rental':
      return 'RealEstateAgent';
    case 'real-estate-developer':
      return 'HomeAndConstructionBusiness';
    case 'property-management':
    case 'real-estate-consultant':
    case 'real-estate-appraiser':
      return 'ProfessionalService';
    case 'apartment-complex':
      return 'ApartmentComplex';
    case 'home-builder':
      return 'GeneralContractor';
    case 'real-estate-attorney':
      return 'Attorney';
    default:
      return 'LocalBusiness';
  }
}

export function isOpenNow(hours: string, now = new Date()): boolean {
  // Samana uses AST (UTC-4) all year.
  const santoDomingo = new Date(now.toLocaleString('en-US', { timeZone: 'America/Santo_Domingo' }));
  const day = santoDomingo.getDay();
  const minutes = santoDomingo.getHours() * 60 + santoDomingo.getMinutes();
  const week = parseWeeklyHours(hours);
  const today = week.find((d) => d.dayIndex === day);
  if (!today || today.closed) return false;
  return today.ranges.some((range) => {
    const [openH, openM] = range.opens.split(':').map(Number);
    const [closeH, closeM] = range.closes.split(':').map(Number);
    return minutes >= openH * 60 + openM && minutes <= closeH * 60 + closeM;
  });
}
