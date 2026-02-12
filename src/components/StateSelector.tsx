import { states } from '../data/holidays';
import type { StateName } from '../data/types';

interface StateSelectorProps {
  selected: StateName;
  onChange: (state: StateName) => void;
}

export function StateSelector({ selected, onChange }: StateSelectorProps) {
  return (
    <div className="state-selector">
      {states.map((state) => (
        <button
          key={state.code}
          className={`state-btn ${selected === state.code ? 'active' : ''}`}
          style={{
            '--state-color': state.color,
            '--state-bg': selected === state.code ? state.color : 'transparent',
            '--state-text': selected === state.code ? '#fff' : state.color,
          } as React.CSSProperties}
          onClick={() => onChange(state.code)}
        >
          {state.code}
        </button>
      ))}
    </div>
  );
}
