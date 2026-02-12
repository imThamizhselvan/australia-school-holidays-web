import type { SchoolHolidayPeriod } from '../data/types';

interface CountdownProps {
  nextHoliday: {
    isOnHoliday: boolean;
    period: SchoolHolidayPeriod;
    daysUntil: number;
    daysLeft: number;
  } | null;
  stateColor: string;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function Countdown({ nextHoliday, stateColor }: CountdownProps) {
  if (!nextHoliday) {
    return (
      <div className="countdown-card" style={{ borderColor: stateColor }}>
        <p className="countdown-label">No upcoming holidays found</p>
      </div>
    );
  }

  const { isOnHoliday, period, daysUntil, daysLeft } = nextHoliday;

  return (
    <div className="countdown-card" style={{ borderColor: stateColor }}>
      {isOnHoliday ? (
        <>
          <div className="countdown-badge on-holiday" style={{ background: stateColor }}>
            On Holiday!
          </div>
          <p className="countdown-period">{period.termLabel}</p>
          <div className="countdown-number" style={{ color: stateColor }}>
            {daysLeft}
          </div>
          <p className="countdown-label">days remaining</p>
          <p className="countdown-dates">
            Ends {formatDate(period.endDate)}
          </p>
        </>
      ) : (
        <>
          <div className="countdown-badge upcoming">Next Holiday</div>
          <p className="countdown-period">{period.termLabel}</p>
          <div className="countdown-number" style={{ color: stateColor }}>
            {daysUntil}
          </div>
          <p className="countdown-label">days to go</p>
          <p className="countdown-dates">
            {formatDate(period.startDate)} – {formatDate(period.endDate)}
          </p>
        </>
      )}
    </div>
  );
}
