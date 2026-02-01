import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Tag, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CartPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, updateCartItem, removeFromCart, isLoading, isItemUpdating } = useCart();
  const [couponCode, setCouponCode] = React.useState('');
  const [couponDiscount, setCouponDiscount] = React.useState(0);
  const [appliedCoupon, setAppliedCoupon] = React.useState(null);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product?.price * item.quantity), 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = (subtotal - couponDiscount) * 0.08;
  const total = subtotal - couponDiscount + shipping + tax;

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      await removeFromCart(itemId);
      toast.info('Item removed from cart');
    } else {
      await updateCartItem(itemId, newQuantity);
    }
  };

  const handleRemoveItem = async (itemId, productName) => {
    await removeFromCart(itemId);
    toast.info(`${productName} removed from cart`);
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error('Please enter a coupon code');
      return;
    }

    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_URL}/api/coupons/validate?code=${couponCode}&subtotal=${subtotal}`,
        { method: 'POST' }
      );
      
      if (!response.ok) {
        const error = await response.json();
        toast.error(error.detail || 'Invalid coupon code');
        return;
      }

      const data = await response.json();
      setCouponDiscount(data.discount_amount);
      setAppliedCoupon(data);
      toast.success(`Coupon applied! You save $${data.discount_amount.toFixed(2)}`);
    } catch (error) {
      toast.error('Failed to apply coupon');
    }
  };

  const handleRemoveCoupon = () => {
    setCouponCode('');
    setCouponDiscount(0);
    setAppliedCoupon(null);
    toast.info('Coupon removed');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f5f5f5]">
        <Header />
        <div className="flex items-center justify-center py-32">
          <div className="w-12 h-12 border-4 border-[#1a4d2e] border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-3">
          <nav className="flex items-center text-sm text-[#666666]">
            <Link to="/" className="hover:text-[#1a4d2e]">Home</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-[#2d2d2d] font-medium">Shopping Cart</span>
          </nav>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h1 className="font-['Manrope'] text-2xl md:text-3xl lg:text-4xl font-bold text-[#2d2d2d] mb-8">
            Shopping Cart
          </h1>

          {cartItems.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 md:p-16 text-center shadow-sm">
              <ShoppingBag className="w-16 h-16 mx-auto text-[#666666] mb-4" />
              <h2 className="text-xl md:text-2xl font-semibold text-[#2d2d2d] mb-2">
                Your cart is empty
              </h2>
              <p className="text-[#666666] mb-6">
                Looks like you haven't added anything to your cart yet.
              </p>
              <Button 
                onClick={() => navigate('/collections')}
                className="bg-[#1a4d2e] hover:bg-[#143d24] text-white px-8 py-6 rounded-full"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div 
                    key={item.id}
                    className="bg-white rounded-xl p-4 md:p-6 shadow-sm flex flex-col md:flex-row gap-4"
                  >
                    {/* Product Image */}
                    <Link to={`/product/${item.product?.id}`} className="flex-shrink-0">
                      <img 
                        src={item.product?.image} 
                        alt={item.product?.name}
                        className="w-full md:w-32 h-32 object-cover rounded-lg"
                      />
                    </Link>

                    {/* Product Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <Link 
                          to={`/product/${item.product?.id}`}
                          className="font-semibold text-[#2d2d2d] hover:text-[#1a4d2e] transition-colors line-clamp-1"
                        >
                          {item.product?.name}
                        </Link>
                        <p className="text-sm text-[#666666] mt-1">{item.product?.category}</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                        {/* Quantity Controls */}
                        <div className={`flex items-center border rounded-lg transition-opacity ${isItemUpdating(item.id) ? 'opacity-60' : ''}`}>
                          <button 
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={isItemUpdating(item.id)}
                            className="p-2 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 font-semibold min-w-[3rem] text-center">
                            {isItemUpdating(item.id) ? (
                              <span className="inline-block w-4 h-4 border-2 border-[#1a4d2e] border-t-transparent rounded-full animate-spin"></span>
                            ) : (
                              item.quantity
                            )}
                          </span>
                          <button 
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            disabled={isItemUpdating(item.id)}
                            className="p-2 hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className={`font-bold text-[#2d2d2d] text-lg transition-all ${isItemUpdating(item.id) ? 'opacity-60' : ''}`}>
                            ${(item.product?.price * item.quantity).toFixed(2)}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-sm text-[#666666]">
                              ${item.product?.price.toFixed(2)} each
                            </p>
                          )}
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => handleRemoveItem(item.id, item.product?.name)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Continue Shopping */}
                <Button
                  variant="ghost"
                  onClick={() => navigate('/collections')}
                  className="text-[#1a4d2e] hover:bg-[#1a4d2e]/10"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Continue Shopping
                </Button>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
                  <h2 className="font-semibold text-lg text-[#2d2d2d] mb-6">Order Summary</h2>

                  {/* Coupon Code */}
                  <div className="mb-6">
                    <label className="text-sm text-[#666666] mb-2 block">Coupon Code</label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666]" />
                        <Input
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                          placeholder="Enter code"
                          className="pl-10"
                          disabled={appliedCoupon}
                        />
                      </div>
                      {appliedCoupon ? (
                        <Button 
                          variant="outline" 
                          onClick={handleRemoveCoupon}
                          className="text-red-500 border-red-200 hover:bg-red-50"
                        >
                          Remove
                        </Button>
                      ) : (
                        <Button 
                          variant="outline" 
                          onClick={handleApplyCoupon}
                          className="border-[#1a4d2e] text-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white"
                        >
                          Apply
                        </Button>
                      )}
                    </div>
                    {appliedCoupon && (
                      <p className="text-sm text-green-600 mt-2">
                        ✓ {appliedCoupon.code} applied - {appliedCoupon.discount_value}% off
                      </p>
                    )}
                    <p className="text-xs text-[#666666] mt-2">
                      Try: WELCOME20, SAVE10, or FLAT50
                    </p>
                  </div>

                  {/* Totals */}
                  <div className="space-y-3 border-t pt-4">
                    <div className="flex justify-between text-[#666666]">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {couponDiscount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount</span>
                        <span>-${couponDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#666666]">
                      <span>Shipping</span>
                      <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-[#666666]">
                      <span>Tax (8%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg text-[#2d2d2d] pt-3 border-t">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Free Shipping Notice */}
                  {shipping > 0 && (
                    <div className="mt-4 p-3 bg-[#f5f5f5] rounded-lg text-sm">
                      <p className="text-[#666666]">
                        Add <strong className="text-[#1a4d2e]">${(100 - subtotal).toFixed(2)}</strong> more to get <strong className="text-[#1a4d2e]">FREE shipping</strong>!
                      </p>
                    </div>
                  )}

                  {/* Checkout Button */}
                  <Button 
                    onClick={() => navigate('/checkout')}
                    className="w-full bg-[#1a4d2e] hover:bg-[#143d24] text-white py-6 rounded-full mt-6 font-semibold"
                  >
                    Proceed to Checkout
                  </Button>

                  {/* Secure Checkout */}
                  <p className="text-center text-xs text-[#666666] mt-4">
                    🔒 Secure checkout powered by Stripe
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CartPage;
