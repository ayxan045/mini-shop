import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import StarRating from '../components/common/StarRating';
import { COLOR_FILTER } from '../utils/colorUtils';

const WishlistPage: React.FC = () => {
  const { wishlistItems, toggleWishlist } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="container-main py-20 text-center">
        <div className="text-6xl mb-6">♡</div>
        <h1 className="text-3xl font-display mb-3">Bəyəndikləriniz boşdur</h1>
        <p className="text-gray-400 mb-8">Bəyəndiyiniz məhsulları buraya əlavə edin.</p>
        <Link to="/category/all" className="btn-primary inline-block">Məhsullara bax</Link>
      </div>
    );
  }

  return (
    <div className="container-main py-10">
      <h1 className="text-3xl font-display mb-8">Bəyəndiklərim ({wishlistItems.length})</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {wishlistItems.map((item) => {
          const { product, selectedColor, selectedColorHex, selectedSize, priceMultiplier } = item;
          const price = product.price * (1 - product.discountPercentage / 100) * (priceMultiplier ?? 1);
          const productLink = `/product/${product.id}?color=${encodeURIComponent(selectedColor)}&size=${encodeURIComponent(selectedSize)}`;
          const filter = selectedColor ? (COLOR_FILTER[selectedColor] ?? undefined) : undefined;

          return (
            <div key={`${product.id}-${selectedColor}-${selectedSize}`} className="group relative bg-white">
              <Link to={productLink} className="block relative overflow-hidden aspect-[3/4] bg-beige">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ filter }}
                  onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/400x500?text=No+Image'; }}
                />
                {product.discountPercentage > 5 && (
                  <span className="absolute top-3 left-3 bg-danger text-white text-xs font-medium px-2 py-1 z-10">
                    -{Math.round(product.discountPercentage)}%
                  </span>
                )}
              </Link>

              <button
                onClick={() => toggleWishlist(product, selectedSize, selectedColor, selectedColorHex, priceMultiplier)}
                className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow text-danger hover:scale-110 transition-transform z-10"
                aria-label="Remove from wishlist"
              >♥</button>

              <div className="p-3">
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{product.brand}</p>
                <Link to={productLink} className="text-sm font-medium hover:underline line-clamp-2">
                  {product.title}
                </Link>
                <StarRating rating={product.rating} />

                <div className="flex items-center gap-1.5 mt-1.5">
                  <span className="w-3 h-3 rounded-full border border-gray-200 flex-shrink-0"
                    style={{ backgroundColor: selectedColorHex ?? '#ccc' }} />
                  <span className="text-xs text-gray-400">{selectedColor} · {selectedSize}</span>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <span className="font-semibold text-primary">${price.toFixed(2)}</span>
                  {product.discountPercentage > 5 && (
                    <span className="text-xs text-gray-400 line-through">
                      ${(product.price * (priceMultiplier ?? 1)).toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WishlistPage;
