import { useState } from 'react';
import type { StateName, TermName } from './data/types';
import { states } from './data/holidays';
import { useHolidays } from './hooks/useHolidays';
import { Header } from './components/Header';
import { StateSelector } from './components/StateSelector';
import { TermFilter } from './components/TermFilter';
import { Countdown } from './components/Countdown';
import { CalendarView } from './components/CalendarView';
import { HolidayList } from './components/HolidayList';
import { PublicHolidaysList } from './components/PublicHolidays';
import './App.css';

type ViewMode = 'calendar' | 'list';

function App() {
  const [selectedState, setSelectedState] = useState<StateName>('NSW');
  const [selectedTerm, setSelectedTerm] = useState<TermName | 'All'>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('calendar');

  const stateInfo = states.find((s) => s.code === selectedState)!;
  const {
    holidays,
    publicHolidays,
    allHolidayDates,
    filteredHolidayDates,
    publicHolidayDates,
    nextHoliday,
  } = useHolidays(selectedState, selectedTerm);

  return (
    <div className="app">
      <Header title="Australia School Holidays" />

      <main className="main-content">
        <StateSelector selected={selectedState} onChange={setSelectedState} />

        <div className="state-name-display" style={{ color: stateInfo.color }}>
          {stateInfo.fullName}
        </div>

        <Countdown nextHoliday={nextHoliday} stateColor={stateInfo.color} />

        <div className="controls-row">
          <TermFilter selected={selectedTerm} onChange={setSelectedTerm} />
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'calendar' ? 'active' : ''}`}
              onClick={() => setViewMode('calendar')}
            >
              Calendar
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
          </div>
        </div>

        {viewMode === 'calendar' ? (
          <CalendarView
            holidayDates={selectedTerm === 'All' ? allHolidayDates : filteredHolidayDates}
            publicHolidayDates={publicHolidayDates}
            stateColor={stateInfo.color}
          />
        ) : (
          <HolidayList
            holidays={holidays}
            publicHolidays={publicHolidays}
            stateColor={stateInfo.color}
          />
        )}

        <PublicHolidaysList holidays={publicHolidays} stateColor={stateInfo.color} />
      </main>

      <footer className="footer">
        <p>Data sourced for 2026 school year. Dates may vary for individual schools.</p>
      </footer>
    </div>
  );
}

export default App;
