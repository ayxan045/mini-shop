import React, { useState, useEffect, useRef } from 'react';
import { COLOR_FILTER } from '../../utils/colorUtils';

interface ImageGalleryProps {
  images: string[];
  title: string;
  selectedColor?: string;
  colorHex?: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, title, selectedColor, colorHex }) => {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const prevColorRef = useRef(selectedColor);

  useEffect(() => {
    if (selectedColor === prevColorRef.current) return;
    setVisible(false);
    const t = setTimeout(() => {
      prevColorRef.current = selectedColor;
      setVisible(true);
    }, 180);
    return () => clearTimeout(t);
  }, [selectedColor]);

  const filter = selectedColor ? (COLOR_FILTER[selectedColor] ?? undefined) : undefined;

  const imgStyle: React.CSSProperties = {
    filter,
    transition: 'filter 0.3s ease',
  };

  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = 'https://via.placeholder.com/600x700?text=No+Image';
  };

  return (
    <div className="flex flex-col-reverse md:flex-row gap-3">

      <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto md:max-h-[560px] md:w-20 flex-shrink-0">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 overflow-hidden border-2 transition-all ${
              active === i ? 'border-primary' : 'border-transparent hover:border-gray-300'
            }`}
          >
            <img
              src={img}
              alt={`${title} ${i + 1}`}
              onError={handleError}
              className="w-full h-full object-cover"
              style={imgStyle}
            />
          </button>
        ))}
      </div>

      <div className="flex-1 aspect-[4/5] bg-beige overflow-hidden relative">
        <img
          src={images[active]}
          alt={title}
          onError={handleError}
          className="w-full h-full object-cover"
          style={{
            ...imgStyle,
            opacity: visible ? 1 : 0,
            transition: 'filter 0.3s ease, opacity 0.18s ease',
          }}
        />

        {selectedColor && (
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-gray-800 rounded-full flex items-center gap-2 shadow-sm pointer-events-none">
            <span
              className="w-3 h-3 rounded-full inline-block border border-gray-200 flex-shrink-0"
              style={{ backgroundColor: colorHex ?? '#ccc' }}
            />
            {selectedColor}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGallery;
