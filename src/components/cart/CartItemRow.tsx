import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../../types';
import { useCart } from '../../context/CartContext';
import { COLOR_FILTER } from '../../utils/colorUtils';

interface CartItemRowProps { item: CartItem }

const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity, selectedSize, selectedColor, selectedColorHex, priceMultiplier } = item;
  const price = product.price * (1 - product.discountPercentage / 100) * (priceMultiplier ?? 1);
  const productLink = `/product/${product.id}?color=${encodeURIComponent(selectedColor)}&size=${encodeURIComponent(selectedSize)}`;
  const filter = selectedColor ? (COLOR_FILTER[selectedColor] ?? undefined) : undefined;

  return (
    <div className="flex gap-4 py-5 border-b border-gray-100">
      <Link to={productLink} className="flex-shrink-0">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-20 h-24 object-cover bg-beige"
          style={{ filter }}
          onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/80x96?text=No+Image'; }}
        />
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider">{product.brand}</p>
            <Link to={productLink} className="font-medium text-sm hover:underline line-clamp-2">
              {product.title}
            </Link>
            <div className="flex items-center gap-1.5 mt-1">
              <span
                className="w-3 h-3 rounded-full border border-gray-200 flex-shrink-0"
                style={{ backgroundColor: selectedColorHex ?? '#ccc' }}
              />
              <span className="text-xs text-gray-400">{selectedColor} · {selectedSize}</span>
            </div>
          </div>
          <button
            onClick={() => removeFromCart(product.id, selectedSize, selectedColor)}
            className="text-gray-300 hover:text-danger transition-colors flex-shrink-0"
            aria-label="Remove item"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center border border-gray-200">
            <button onClick={() => updateQuantity(product.id, selectedSize, selectedColor, quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-50 transition-colors">−</button>
            <span className="w-8 text-center text-sm">{quantity}</span>
            <button onClick={() => updateQuantity(product.id, selectedSize, selectedColor, quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-50 transition-colors">+</button>
          </div>
          <p className="font-semibold">${(price * quantity).toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default CartItemRow;
