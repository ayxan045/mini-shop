import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItemRow from '../components/cart/CartItemRow';

const CartPage: React.FC = () => {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container-main py-20 text-center">
        <div className="text-6xl mb-6">🛍</div>
        <h1 className="text-3xl font-display mb-3">Your cart is empty</h1>
        <p className="text-gray-400 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/category/all" className="btn-primary inline-block">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container-main py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display">Shopping Cart</h1>
        <span className="text-sm text-gray-400">{totalItems} {totalItems === 1 ? 'item' : 'items'}</span>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2">
          {items.map((item) => (
            <CartItemRow
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
              item={item}
            />
          ))}
          <button
            onClick={clearCart}
            className="text-sm text-gray-400 hover:text-danger transition-colors mt-4"
          >
            Clear cart
          </button>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-beige p-6 sticky top-24">
            <h2 className="font-display text-xl mb-5">Order Summary</h2>

            <div className="space-y-3 text-sm mb-5">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between font-semibold text-base">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button className="btn-primary w-full text-center py-4">
              Proceed to Checkout
            </button>

            <Link
              to="/category/all"
              className="block text-center text-sm text-gray-400 hover:text-primary mt-4 transition-colors"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
