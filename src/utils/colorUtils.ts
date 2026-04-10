export interface ColorOption {
  name: string;
  hex: string;       
  outOfStock: boolean;
}

const ALL_COLORS: Omit<ColorOption, 'outOfStock'>[] = [
  { name: 'Black',  hex: '#111111' },
  { name: 'White',  hex: '#ffffff' },
  { name: 'Navy',   hex: '#1e3a5f' },
  { name: 'Grey',   hex: '#9ca3af' },
  { name: 'Beige',  hex: '#c8b99a' },
  { name: 'Red',    hex: '#e63946' },
  { name: 'Yellow', hex: '#f59e0b' },
  { name: 'Green',  hex: '#16a34a' },
  { name: 'Purple', hex: '#7c3aed' },
  { name: 'Pink',   hex: '#f472b6' },
  { name: 'Brown',  hex: '#92400e' },
  { name: 'Orange', hex: '#f97316' },
  { name: 'Blue',   hex: '#2563eb' },
];

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function getProductColors(productId: number): ColorOption[] {
  const rand = seededRandom(productId * 37 + 13);
  const count = 3 + Math.floor(rand() * 3);
  const shuffled = [...ALL_COLORS].sort(() => rand() - 0.5);
  const picked = shuffled.slice(0, count);
  const result: ColorOption[] = picked.map((c) => ({
    ...c,
    outOfStock: rand() < 0.25,
  }));
  if (result.every((c) => c.outOfStock)) result[0].outOfStock = false;
  return result;
}

export const COLOR_FILTER: Record<string, string> = {
  Black:  'brightness(0.15) saturate(0.1)',
  White:  'brightness(1.6)  saturate(0.15)',
  Grey:   'brightness(0.65) saturate(0.1)',
  Beige:  'brightness(1.05) saturate(0.5) sepia(0.4)',
  Brown:  'brightness(0.52) saturate(0.8) sepia(0.6)',

  Navy:   'brightness(0.38) saturate(1.5) hue-rotate(210deg)',
  Blue:   'brightness(0.78) saturate(1.4) hue-rotate(200deg)',
  Red:    'brightness(0.82) saturate(1.6) hue-rotate(350deg)',
  Orange: 'brightness(0.88) saturate(1.6) hue-rotate(25deg)',
  Yellow: 'brightness(1.02) saturate(1.5) hue-rotate(50deg)',
  Green:  'brightness(0.68) saturate(1.4) hue-rotate(115deg)',
  Purple: 'brightness(0.62) saturate(1.4) hue-rotate(265deg)',
  Pink:   'brightness(0.92) saturate(1.5) hue-rotate(308deg)',
};
