import type { SchoolHolidayPeriod, PublicHoliday } from '../data/types';

interface HolidayListProps {
  holidays: SchoolHolidayPeriod[];
  publicHolidays: PublicHoliday[];
  stateColor: string;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function getPublicHolidaysInPeriod(
  period: SchoolHolidayPeriod,
  publicHolidays: PublicHoliday[]
): PublicHoliday[] {
  return publicHolidays.filter(
    (ph) => ph.date >= period.startDate && ph.date <= period.endDate
  );
}

function getDayCount(start: string, end: string): number {
  const s = new Date(start);
  const e = new Date(end);
  return Math.ceil((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

export function HolidayList({ holidays, publicHolidays, stateColor }: HolidayListProps) {
  return (
    <div className="holiday-list">
      {holidays.map((period) => {
        const phInPeriod = getPublicHolidaysInPeriod(period, publicHolidays);
        const days = getDayCount(period.startDate, period.endDate);

        return (
          <div key={period.term} className="holiday-card" style={{ borderLeftColor: stateColor }}>
            <div className="holiday-card-header">
              <h3>{period.termLabel}</h3>
              <span className="day-count" style={{ background: stateColor }}>{days} days</span>
            </div>
            <p className="holiday-dates">
              {formatDate(period.startDate)} — {formatDate(period.endDate)}
            </p>
            {phInPeriod.length > 0 && (
              <div className="public-holidays-in-period">
                <p className="ph-label">Public holidays during this break:</p>
                <ul>
                  {phInPeriod.map((ph) => (
                    <li key={ph.date}>
                      <span className={`ph-badge ${ph.isNational ? 'national' : 'state'}`}>
                        {ph.isNational ? 'National' : 'State'}
                      </span>
                      {ph.name} — {formatDate(ph.date)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
