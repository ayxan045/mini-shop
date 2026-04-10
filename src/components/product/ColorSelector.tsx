import React from 'react';
import { ColorOption } from '../../utils/colorUtils';

interface ColorSelectorProps {
  colors: ColorOption[];
  selected: ColorOption | null;
  onSelect: (color: ColorOption) => void;
}

const ColorSelector: React.FC<ColorSelectorProps> = ({ colors, selected, onSelect }) => {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-3">
        <p className="text-sm font-medium">Rəng:</p>
        {selected && (
          <span className="text-sm text-gray-500 flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full inline-block border border-gray-200"
              style={{ backgroundColor: selected.hex }}
            />
            {selected.name}
            {selected.outOfStock && (
              <span className="text-xs text-red-500 font-medium">(Tükənib)</span>
            )}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {colors.map((color) => {
          const isSelected = selected?.name === color.name;
          const isLight = color.name === 'White' || color.name === 'Yellow' || color.name === 'Beige';

          return (
            <div key={color.name} className="relative group/swatch">
              <button
                onClick={() => onSelect(color)}
                title={color.outOfStock ? `${color.name} — Tükənib` : color.name}
                style={{ backgroundColor: color.hex }}
                className={[
                  'w-9 h-9 rounded-full transition-all duration-200 relative flex items-center justify-center',
                  isLight ? 'border border-gray-300' : '',
                  isSelected
                    ? 'ring-2 ring-offset-2 ring-primary scale-110 shadow-md'
                    : color.outOfStock
                    ? 'opacity-50 cursor-pointer hover:opacity-70'
                    : 'hover:scale-110 hover:ring-2 hover:ring-offset-2 hover:ring-gray-400 cursor-pointer',
                ].join(' ')}
                aria-label={color.name}
                aria-pressed={isSelected}
              >
                {color.outOfStock && (
                  <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 36 36"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <line
                      x1="6" y1="30" x2="30" y2="6"
                      stroke={isLight ? '#555' : '#fff'}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                )}

                {isSelected && !color.outOfStock && (
                  <span className={`text-xs font-bold ${isLight ? 'text-gray-700' : 'text-white'}`}>
                    ✓
                  </span>
                )}
              </button>

              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[11px] rounded whitespace-nowrap opacity-0 group-hover/swatch:opacity-100 transition-opacity duration-150 pointer-events-none z-10">
                {color.outOfStock ? `${color.name} — Tükənib` : color.name}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
              </div>
            </div>
          );
        })}
      </div>

      {selected?.outOfStock && (
        <div className="mt-3 flex items-center gap-2 bg-orange-50 border border-orange-200 rounded px-3 py-2">
          <svg className="w-4 h-4 text-orange-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
          <p className="text-xs text-orange-700">
            <span className="font-semibold">{selected.name}</span> rəngi hazırda stokda yoxdur.
            Digər rəng seçin və ya sonra yenidən yoxlayın.
          </p>
        </div>
      )}
    </div>
  );
};

export default ColorSelector;
