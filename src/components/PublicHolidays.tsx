import type { PublicHoliday } from '../data/types';

interface PublicHolidaysProps {
  holidays: PublicHoliday[];
  stateColor: string;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' });
}

export function PublicHolidaysList({ holidays, stateColor }: PublicHolidaysProps) {
  const national = holidays.filter((h) => h.isNational);
  const stateSpecific = holidays.filter((h) => !h.isNational);

  return (
    <div className="public-holidays-section">
      <h3>Public Holidays 2026</h3>

      <div className="ph-group">
        <h4>National Holidays</h4>
        <div className="ph-list">
          {national.map((h) => (
            <div key={h.date + h.name} className="ph-item">
              <span className="ph-date">{formatDate(h.date)}</span>
              <span className="ph-name">{h.name}</span>
              <span className="ph-type national">National</span>
            </div>
          ))}
        </div>
      </div>

      {stateSpecific.length > 0 && (
        <div className="ph-group">
          <h4>State Holidays</h4>
          <div className="ph-list">
            {stateSpecific.map((h) => (
              <div key={h.date + h.name} className="ph-item">
                <span className="ph-date">{formatDate(h.date)}</span>
                <span className="ph-name">{h.name}</span>
                <span className="ph-type state" style={{ background: stateColor }}> State</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
