import React from 'react';

interface VariantSelectorProps {
  label: string;
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
  type?: 'size' | 'color';
}

const COLOR_MAP: Record<string, string> = {
  Black: '#111111',
  White: '#ffffff',
  Navy: '#1e3a5f',
  Beige: '#c8a96e',
  Grey: '#9ca3af',
  Gray: '#9ca3af',
  Red: '#e63946',
  Blue: '#3b82f6',
  Green: '#22c55e',
  Pink: '#f472b6',
  Brown: '#92400e',
  Orange: '#f97316',
  Yellow: '#fbbf24',
  Purple: '#a855f7',
};

const VariantSelector: React.FC<VariantSelectorProps> = ({
  options,
  selected,
  onSelect,
  type = 'size',
}) => {
  if (type === 'color') {
    return (
      <div className="mb-5">
        <p className="text-sm font-medium mb-3">
          Color: <span className="font-normal text-gray-500">{selected}</span>
        </p>
        <div className="flex flex-wrap gap-3">
          {options.map((opt) => {
            const hex = COLOR_MAP[opt] ?? '#cccccc';
            const isSelected = selected === opt;
            const isLight = opt === 'White' || opt === 'Beige' || opt === 'Yellow';
            return (
              <button
                key={opt}
                onClick={() => onSelect(opt)}
                title={opt}
                style={{ backgroundColor: hex }}
                className={`
                  w-8 h-8 rounded-full transition-all duration-150 relative
                  ${isLight ? 'border border-gray-300' : ''}
                  ${isSelected
                    ? 'ring-2 ring-offset-2 ring-primary scale-110 shadow-md'
                    : 'hover:scale-110 hover:ring-2 hover:ring-offset-2 hover:ring-gray-400'}
                `}
                aria-label={opt}
                aria-pressed={isSelected}
              >
                {isSelected && (
                  <span
                    className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${
                      isLight ? 'text-gray-700' : 'text-white'
                    }`}
                  >
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-5">
      <p className="text-sm font-medium mb-3">
        Size: <span className="font-normal text-gray-500">{selected}</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className={`w-12 h-10 text-sm border transition-all duration-150 font-medium ${
              selected === opt
                ? 'border-primary bg-primary text-white'
                : 'border-gray-200 hover:border-gray-500 text-gray-700'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default VariantSelector;
