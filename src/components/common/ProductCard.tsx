import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { useWishlist } from '../../context/WishlistContext';
import StarRating from './StarRating';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = 'https://via.placeholder.com/400x500?text=No+Image';
  };

  return (
    <div className="product-card group">
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden aspect-[3/4] bg-beige">
          <img
            src={product.thumbnail}
            alt={product.title}
            onError={handleImageError}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.discountPercentage > 5 && (
            <span className="absolute top-3 left-3 bg-danger text-white text-xs font-medium px-2 py-1">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
        </div>
      </Link>

      <button
        onClick={() => toggleWishlist(product, 'Default', 'Default', '#000000', 1)}
        className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white rounded-full shadow transition-all duration-200 hover:scale-110"
        aria-label="Toggle wishlist"
      >
        <span className={wishlisted ? 'text-danger' : 'text-gray-400'}>
          {wishlisted ? '♥' : '♡'}
        </span>
      </button>

      <div className="p-3">
        <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{product.brand}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-medium text-primary line-clamp-2 hover:underline leading-snug">
            {product.title}
          </h3>
        </Link>
        <StarRating rating={product.rating} />
        <div className="flex items-center gap-2 mt-2">
          <span className="font-semibold text-primary">${discountedPrice.toFixed(2)}</span>
          {product.discountPercentage > 5 && (
            <span className="text-xs text-gray-400 line-through">${product.price.toFixed(2)}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
