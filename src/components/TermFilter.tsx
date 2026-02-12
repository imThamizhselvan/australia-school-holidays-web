import type { TermName } from '../data/types';

type FilterValue = TermName | 'All';

interface TermFilterProps {
  selected: FilterValue;
  onChange: (term: FilterValue) => void;
}

const terms: { value: FilterValue; label: string }[] = [
  { value: 'All', label: 'All Terms' },
  { value: 'Autumn', label: 'Autumn' },
  { value: 'Winter', label: 'Winter' },
  { value: 'Spring', label: 'Spring' },
  { value: 'Summer', label: 'Summer' },
];

export function TermFilter({ selected, onChange }: TermFilterProps) {
  return (
    <div className="term-filter">
      {terms.map((term) => (
        <button
          key={term.value}
          className={`term-btn ${selected === term.value ? 'active' : ''}`}
          onClick={() => onChange(term.value)}
        >
          {term.label}
        </button>
      ))}
    </div>
  );
}
