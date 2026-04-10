import React from 'react';
import { SizeOption } from '../../utils/sizeUtils';

interface SizeSelectorProps {
  options: SizeOption[];
  selected: SizeOption | null;
  basePrice: number;
  onSelect: (size: SizeOption) => void;
}

const SizeSelector: React.FC<SizeSelectorProps> = ({ options, selected, basePrice, onSelect }) => (
  <div className="mb-5">
    <div className="flex items-center gap-2 mb-3">
      <p className="text-sm font-medium">Ölçü:</p>
      {selected && <span className="text-sm text-gray-500">{selected.label}</span>}
    </div>
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const isSelected = selected?.label === opt.label;
        const finalPrice = basePrice * opt.priceMultiplier;
        const hasDiff = opt.priceMultiplier !== 1.00;
        return (
          <button
            key={opt.label}
            onClick={() => onSelect(opt)}
            className={`px-4 py-2 text-sm border transition-all duration-150 font-medium flex flex-col items-center gap-0.5 min-w-[56px] ${
              isSelected
                ? 'border-primary bg-primary text-white'
                : 'border-gray-200 hover:border-gray-500 text-gray-700'
            }`}
          >
            <span>{opt.label}</span>
            {hasDiff && (
              <span className={`text-[10px] leading-none ${isSelected ? 'text-white/70' : 'text-gray-400'}`}>
                ${finalPrice.toFixed(0)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  </div>
);

export default SizeSelector;
