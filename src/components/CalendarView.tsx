import { useMemo, useState } from 'react';

interface CalendarViewProps {
  holidayDates: Set<string>;
  publicHolidayDates: Map<string, string>;
  stateColor: string;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1; // Convert to Monday-start
}

function MonthCalendar({
  year,
  month,
  holidayDates,
  publicHolidayDates,
  stateColor,
}: {
  year: number;
  month: number;
  holidayDates: Set<string>;
  publicHolidayDates: Map<string, string>;
  stateColor: string;
}) {
  const days = useMemo(() => {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const cells: (number | null)[] = [];

    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    return cells;
  }, [year, month]);

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  return (
    <div className="month-calendar">
      <h3 className="month-title">{MONTH_NAMES[month]}</h3>
      <div className="calendar-grid">
        {DAY_NAMES.map((d) => (
          <div key={d} className="calendar-header">{d}</div>
        ))}
        {days.map((day, i) => {
          if (day === null) return <div key={`empty-${i}`} className="calendar-cell empty" />;

          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const isHoliday = holidayDates.has(dateStr);
          const publicHolidayName = publicHolidayDates.get(dateStr);
          const isToday = dateStr === todayStr;

          let className = 'calendar-cell';
          if (isHoliday) className += ' school-holiday';
          if (publicHolidayName) className += ' public-holiday';
          if (isToday) className += ' today';

          return (
            <div
              key={dateStr}
              className={className}
              style={isHoliday ? { '--holiday-color': stateColor } as React.CSSProperties : undefined}
              title={publicHolidayName || (isHoliday ? 'School Holiday' : undefined)}
            >
              <span className="day-number">{day}</span>
              {publicHolidayName && <span className="holiday-dot" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CalendarView({ holidayDates, publicHolidayDates, stateColor }: CalendarViewProps) {
  const [displayYear] = useState(2026);

  return (
    <div className="calendar-view">
      <div className="calendar-legend">
        <span className="legend-item">
          <span className="legend-swatch school" style={{ background: stateColor }} />
          School Holiday
        </span>
        <span className="legend-item">
          <span className="legend-swatch public" />
          Public Holiday
        </span>
        <span className="legend-item">
          <span className="legend-swatch today-legend" />
          Today
        </span>
      </div>
      <div className="months-grid">
        {Array.from({ length: 12 }, (_, i) => (
          <MonthCalendar
            key={i}
            year={displayYear}
            month={i}
            holidayDates={holidayDates}
            publicHolidayDates={publicHolidayDates}
            stateColor={stateColor}
          />
        ))}
      </div>
    </div>
  );
}
