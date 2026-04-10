import React, { useState, useEffect } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { getProductById } from "../api/productService";
import { Product } from "../types";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import ImageGallery from "../components/product/ImageGallery";
import SizeSelector from "../components/product/SizeSelector";
import ColorSelector from "../components/product/ColorSelector";
import StarRating from "../components/common/StarRating";
import ErrorMessage from "../components/common/ErrorMessage";
import { getProductColors, ColorOption } from "../utils/colorUtils";
import {
  getSizeType,
  getSizeOptions,
  getDefaultSize,
  SizeOption,
} from "../utils/sizeUtils";

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [colors, setColors] = useState<ColorOption[]>([]);
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [sizeOptions, setSizeOptions] = useState<SizeOption[]>([]);
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    const urlColor = searchParams.get("color");
    const urlSize = searchParams.get("size");

    getProductById(Number(id))
      .then((p) => {
        setProduct(p);

        const productColors = getProductColors(p.id);
        setColors(productColors);

        const colorToSelect = urlColor
          ? (productColors.find((c) => c.name === urlColor) ??
            productColors.find((c) => !c.outOfStock) ??
            productColors[0])
          : (productColors.find((c) => !c.outOfStock) ?? productColors[0]);
        setSelectedColor(colorToSelect);

        const sizeType = getSizeType(p.category);
        const sizes = getSizeOptions(sizeType);
        setSizeOptions(sizes);

        const sizeToSelect = urlSize
          ? (sizes.find((s) => s.label === urlSize) ??
            getDefaultSize(sizeType, sizes))
          : getDefaultSize(sizeType, sizes);
        setSelectedSize(sizeToSelect);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id, searchParams]);

  const handleAddToCart = () => {
    if (!product || !selectedColor || !selectedSize) return;
    if (selectedColor.outOfStock) return;
    addToCart(
      product,
      selectedSize.label,
      selectedColor.name,
      selectedColor.hex,
      selectedSize.priceMultiplier,
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleToggleWishlist = () => {
    if (!product || !selectedColor || !selectedSize) return;
    toggleWishlist(
      product,
      selectedSize.label,
      selectedColor.name,
      selectedColor.hex,
      selectedSize.priceMultiplier,
    );
  };

  if (loading) {
    return (
      <div className="container-main py-10">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="skeleton aspect-[4/5] w-full" />
          <div className="space-y-4 pt-4">
            <div className="skeleton h-4 w-1/4" />
            <div className="skeleton h-8 w-3/4" />
            <div className="skeleton h-4 w-1/3" />
            <div className="skeleton h-6 w-1/4 mt-6" />
            <div className="skeleton h-12 w-full mt-8" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container-main py-10">
        <ErrorMessage message={error || "Product not found"} />
      </div>
    );
  }

  const baseDiscountedPrice =
    product.price * (1 - product.discountPercentage / 100);
  const finalPrice = baseDiscountedPrice * (selectedSize?.priceMultiplier ?? 1);
  const wishlisted = isWishlisted(product.id);
  const isOutOfStock = selectedColor?.outOfStock ?? false;

  return (
    <div className="container-main py-10">
      <nav className="text-xs text-gray-400 mb-8 flex gap-2 flex-wrap">
        <Link to="/" className="hover:text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          to={`/category/${product.category}`}
          className="hover:text-primary transition-colors capitalize"
        >
          {product.category.replace(/-/g, " ")}
        </Link>
        <span>/</span>
        <span className="text-gray-600 truncate max-w-[200px]">
          {product.title}
        </span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        <ImageGallery
          images={
            product.images.length > 0 ? product.images : [product.thumbnail]
          }
          title={product.title}
          selectedColor={selectedColor?.name}
          colorHex={selectedColor?.hex}
        />

        <div className="py-2">
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-2">
            {product.brand}
          </p>
          <h1 className="text-3xl font-display mb-3">{product.title}</h1>
          <StarRating rating={product.rating} size="md" />

          <div className="flex items-baseline gap-3 mt-5 mb-6">
            <span className="text-3xl font-semibold">
              ${finalPrice.toFixed(2)}
            </span>
            {product.discountPercentage > 5 && (
              <>
                <span className="text-gray-400 line-through text-lg">
                  $
                  {(
                    product.price * (selectedSize?.priceMultiplier ?? 1)
                  ).toFixed(2)}
                </span>
                <span className="bg-danger/10 text-danger text-sm px-2 py-0.5 font-medium">
                  -{Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed text-sm mb-8">
            {product.description}
          </p>

          <ColorSelector
            colors={colors}
            selected={selectedColor}
            onSelect={setSelectedColor}
          />

          <SizeSelector
            options={sizeOptions}
            selected={selectedSize}
            basePrice={baseDiscountedPrice}
            onSelect={setSelectedSize}
          />

          {!isOutOfStock && (
            <p
              className={`text-sm mb-6 ${product.stock < 10 ? "text-danger" : "text-green-600"}`}
            >
              {product.stock < 10
                ? `Yalnız ${product.stock} ədəd qalıb!`
                : `Stokda var (${product.stock} ədəd)`}
            </p>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`flex-1 py-4 font-medium text-sm tracking-wider uppercase transition-all duration-200 ${
                isOutOfStock
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                  : added
                    ? "bg-green-600 text-white"
                    : "btn-primary"
              }`}
            >
              {isOutOfStock
                ? "Bu rəng stokda yoxdur"
                : added
                  ? "✓ Səbətə əlavə edildi"
                  : "Səbətə əlavə et"}
            </button>
            <button
              onClick={handleToggleWishlist}
              className={`w-14 flex items-center justify-center border transition-all duration-200 text-xl ${
                wishlisted
                  ? "border-danger text-danger bg-danger/5"
                  : "border-gray-200 text-gray-400 hover:border-gray-400"
              }`}
              aria-label="Toggle wishlist"
            >
              {wishlisted ? "♥" : "♡"}
            </button>
          </div>

          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-8">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-beige px-3 py-1 text-gray-500"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
