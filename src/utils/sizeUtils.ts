export interface SizeOption {
  label: string;
  priceMultiplier: number;
}

export type SizeType =
  | 'clothing'      
  | 'shoes'         
  | 'fragrance'      
  | 'skincare'       
  | 'watch_jewelry'  
  | 'furniture'     
  | 'bag'            
  | 'electronics'   
  | 'sports'        
  | 'sunglasses'    
  | 'grocery'        
  | 'vehicle'        
  | 'none';         

const CATEGORY_MAP: Record<string, SizeType> = {
  'tops':               'clothing',
  'mens-shirts':        'clothing',
  'womens-dresses':     'clothing',
  'mens-shoes':         'shoes',
  'womens-shoes':       'shoes',
  'fragrances':         'fragrance',
  'skin-care':          'skincare',
  'beauty':             'skincare',
  'mens-watches':       'watch_jewelry',
  'womens-watches':     'watch_jewelry',
  'womens-jewellery':   'watch_jewelry',
  'furniture':          'furniture',
  'home-decoration':    'furniture',
  'womens-bags':        'bag',
  'laptops':            'electronics',
  'smartphones':        'electronics',
  'tablets':            'electronics',
  'mobile-accessories': 'electronics',
  'sports-accessories': 'sports',
  'sunglasses':         'sunglasses',
  'groceries':          'grocery',
  'kitchen-accessories':'grocery',
  'vehicle':            'vehicle',
  'motorcycle':         'vehicle',
};

export function getSizeType(category: string): SizeType {
  return CATEGORY_MAP[category.toLowerCase()] ?? 'clothing';
}

export function getSizeOptions(type: SizeType): SizeOption[] {
  switch (type) {

    case 'clothing':
      return [
        { label: 'XS',  priceMultiplier: 0.95 },
        { label: 'S',   priceMultiplier: 0.97 },
        { label: 'M',   priceMultiplier: 1.00 },
        { label: 'L',   priceMultiplier: 1.00 },
        { label: 'XL',  priceMultiplier: 1.03 },
        { label: 'XXL', priceMultiplier: 1.05 },
      ];

    case 'shoes':
      return [
        { label: '36', priceMultiplier: 1.00 },
        { label: '37', priceMultiplier: 1.00 },
        { label: '38', priceMultiplier: 1.00 },
        { label: '39', priceMultiplier: 1.00 },
        { label: '40', priceMultiplier: 1.00 },
        { label: '41', priceMultiplier: 1.00 },
        { label: '42', priceMultiplier: 1.00 },
        { label: '43', priceMultiplier: 1.02 },
        { label: '44', priceMultiplier: 1.02 },
        { label: '45', priceMultiplier: 1.02 },
      ];

    case 'fragrance':
      return [
        { label: '30 ml',  priceMultiplier: 0.50 },
        { label: '50 ml',  priceMultiplier: 0.75 },
        { label: '100 ml', priceMultiplier: 1.00 },
        { label: '150 ml', priceMultiplier: 1.35 },
        { label: '200 ml', priceMultiplier: 1.65 },
      ];

    case 'skincare':
      return [
        { label: '30 ml',  priceMultiplier: 0.65 },
        { label: '50 ml',  priceMultiplier: 0.85 },
        { label: '75 ml',  priceMultiplier: 1.00 },
        { label: '100 ml', priceMultiplier: 1.30 },
      ];

    case 'watch_jewelry':
      return [
        { label: 'S',  priceMultiplier: 1.00 },
        { label: 'M',  priceMultiplier: 1.00 },
        { label: 'L',  priceMultiplier: 1.00 },
      ];

    case 'furniture':
      return [
        { label: 'Single',  priceMultiplier: 0.70 },
        { label: 'Double',  priceMultiplier: 0.90 },
        { label: 'Queen',   priceMultiplier: 1.00 },
        { label: 'King',    priceMultiplier: 1.20 },
      ];

    case 'bag':
      return [
        { label: 'Mini',   priceMultiplier: 0.75 },
        { label: 'Small',  priceMultiplier: 0.90 },
        { label: 'Medium', priceMultiplier: 1.00 },
        { label: 'Large',  priceMultiplier: 1.20 },
      ];

    case 'electronics':
      return [
        { label: '64 GB',  priceMultiplier: 0.80 },
        { label: '128 GB', priceMultiplier: 1.00 },
        { label: '256 GB', priceMultiplier: 1.25 },
        { label: '512 GB', priceMultiplier: 1.55 },
      ];

    case 'sports':
      return [
        { label: 'XS', priceMultiplier: 0.95 },
        { label: 'S',  priceMultiplier: 0.97 },
        { label: 'M',  priceMultiplier: 1.00 },
        { label: 'L',  priceMultiplier: 1.00 },
        { label: 'XL', priceMultiplier: 1.03 },
      ];

    case 'sunglasses':
      return [
        { label: 'Narrow', priceMultiplier: 1.00 },
        { label: 'Medium', priceMultiplier: 1.00 },
        { label: 'Wide',   priceMultiplier: 1.00 },
      ];

    case 'grocery':
      return [
        { label: '250 g', priceMultiplier: 0.55 },
        { label: '500 g', priceMultiplier: 0.85 },
        { label: '1 kg',  priceMultiplier: 1.00 },
        { label: '2 kg',  priceMultiplier: 1.75 },
      ];

    case 'vehicle':
      return [
        { label: 'Standard', priceMultiplier: 1.00 },
      ];

    default:
      return [
        { label: 'S',   priceMultiplier: 0.90 },
        { label: 'M',   priceMultiplier: 1.00 },
        { label: 'L',   priceMultiplier: 1.10 },
        { label: 'XL',  priceMultiplier: 1.20 },
      ];
  }
}

export function getDefaultSize(type: SizeType, options: SizeOption[]): SizeOption {
  switch (type) {
    case 'clothing':
    case 'sports':
      return options.find((o) => o.label === 'M') ?? options[2];
    case 'shoes':
      return options.find((o) => o.label === '41') ?? options[5];
    case 'fragrance':
      return options.find((o) => o.label === '100 ml') ?? options[2];
    case 'skincare':
      return options.find((o) => o.label === '75 ml') ?? options[2];
    case 'furniture':
      return options.find((o) => o.label === 'Queen') ?? options[2];
    case 'bag':
      return options.find((o) => o.label === 'Medium') ?? options[2];
    case 'electronics':
      return options.find((o) => o.label === '128 GB') ?? options[1];
    case 'watch_jewelry':
      return options.find((o) => o.label === 'M') ?? options[1];
    case 'sunglasses':
      return options.find((o) => o.label === 'Medium') ?? options[1];
    case 'grocery':
      return options.find((o) => o.label === '1 kg') ?? options[2];
    default:
      return options[Math.floor(options.length / 2)];
  }
}
