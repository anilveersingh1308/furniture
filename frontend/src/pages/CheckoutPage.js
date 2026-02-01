import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, CreditCard, Truck, Check, ArrowLeft, Lock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, fetchCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  
  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: user?.first_name || '',
    lastName: user?.last_name || '',
    phone: user?.phone || '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    sameAsBilling: true,
    notes: ''
  });

  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product?.price * item.quantity), 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = (subtotal - couponDiscount) * 0.08;
  const total = subtotal - couponDiscount + shipping + tax;

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        email: user.email || '',
        firstName: user.first_name || '',
        lastName: user.last_name || '',
        phone: user.phone || ''
      }));
    }
  }, [user]);

  useEffect(() => {
    if (cartItems.length === 0 && !orderComplete) {
      navigate('/cart');
    }
  }, [cartItems, navigate, orderComplete]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validateStep = (currentStep) => {
    if (currentStep === 1) {
      if (!formData.email || !formData.firstName || !formData.lastName) {
        toast.error('Please fill in all required contact fields');
        return false;
      }
      if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
        toast.error('Please enter a valid email address');
        return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.address1 || !formData.city || !formData.state || !formData.zipCode) {
        toast.error('Please fill in all required shipping fields');
        return false;
      }
    }
    return true;
  };

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmitOrder = async () => {
    if (!validateStep(3)) return;

    setIsProcessing(true);
    
    try {
      const sessionId = localStorage.getItem('furniture_session_id');
      
      const orderData = {
        session_id: sessionId,
        shipping_address: {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          address_line1: formData.address1,
          address_line2: formData.address2,
          city: formData.city,
          state: formData.state,
          zip_code: formData.zipCode,
          country: formData.country
        },
        payment_method: formData.paymentMethod,
        coupon_code: couponCode || null,
        notes: formData.notes
      };

      const response = await axios.post(`${API}/orders`, orderData);
      
      setOrderNumber(response.data.order.order_number);
      setOrderComplete(true);
      
      // Refresh cart
      await fetchCart();
      
      toast.success('Order placed successfully!');
    } catch (error) {
      console.error('Order error:', error);
      toast.error(error.response?.data?.detail || 'Failed to place order');
    } finally {
      setIsProcessing(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-[#f5f5f5]">
        <Header />
        <section className="py-16 md:py-24">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="font-['Manrope'] text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-4">
                Thank You for Your Order!
              </h1>
              <p className="text-[#666666] mb-6">
                Your order has been placed successfully. We've sent a confirmation email to <strong>{formData.email}</strong>.
              </p>
              <div className="bg-[#f5f5f5] rounded-lg p-4 mb-6">
                <p className="text-sm text-[#666666]">Order Number</p>
                <p className="font-bold text-[#1a4d2e] text-lg">{orderNumber}</p>
              </div>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate('/account/orders')}
                  className="bg-[#1a4d2e] hover:bg-[#143d24] text-white px-8 py-6 rounded-full"
                >
                  View Order Details
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate('/')}
                  className="border-[#1a4d2e] text-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white px-8 py-6 rounded-full"
                >
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        </section>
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
            <Link to="/cart" className="hover:text-[#1a4d2e]">Cart</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-[#2d2d2d] font-medium">Checkout</span>
          </nav>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {[
              { num: 1, label: 'Contact' },
              { num: 2, label: 'Shipping' },
              { num: 3, label: 'Payment' }
            ].map((s, idx) => (
              <React.Fragment key={s.num}>
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    step >= s.num 
                      ? 'bg-[#1a4d2e] text-white' 
                      : 'bg-gray-200 text-[#666666]'
                  }`}>
                    {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                  </div>
                  <span className={`ml-2 hidden md:block ${step >= s.num ? 'text-[#2d2d2d] font-medium' : 'text-[#666666]'}`}>
                    {s.label}
                  </span>
                </div>
                {idx < 2 && (
                  <div className={`w-12 md:w-24 h-1 mx-2 md:mx-4 rounded ${
                    step > s.num ? 'bg-[#1a4d2e]' : 'bg-gray-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
                {/* Step 1: Contact Information */}
                {step === 1 && (
                  <div>
                    <h2 className="font-semibold text-xl text-[#2d2d2d] mb-6">Contact Information</h2>
                    
                    {!isAuthenticated && (
                      <div className="bg-[#f5f5f5] rounded-lg p-4 mb-6">
                        <p className="text-sm text-[#666666]">
                          Already have an account? <Link to="/login" className="text-[#1a4d2e] font-semibold hover:underline">Log in</Link> for faster checkout.
                        </p>
                      </div>
                    )}

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                          className="mt-1"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            placeholder="John"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            placeholder="Doe"
                            className="mt-1"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="(555) 123-4567"
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Shipping Address */}
                {step === 2 && (
                  <div>
                    <h2 className="font-semibold text-xl text-[#2d2d2d] mb-6">Shipping Address</h2>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="address1">Street Address *</Label>
                        <Input
                          id="address1"
                          name="address1"
                          value={formData.address1}
                          onChange={handleInputChange}
                          placeholder="123 Main Street"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="address2">Apartment, Suite, etc.</Label>
                        <Input
                          id="address2"
                          name="address2"
                          value={formData.address2}
                          onChange={handleInputChange}
                          placeholder="Apt 4B"
                          className="mt-1"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="city">City *</Label>
                          <Input
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            placeholder="New York"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State *</Label>
                          <Input
                            id="state"
                            name="state"
                            value={formData.state}
                            onChange={handleInputChange}
                            placeholder="NY"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="zipCode">ZIP Code *</Label>
                          <Input
                            id="zipCode"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleInputChange}
                            placeholder="10001"
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Shipping Options */}
                    <div className="mt-8">
                      <h3 className="font-semibold text-[#2d2d2d] mb-4">Shipping Method</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-4 border rounded-lg bg-[#f5f5f5]">
                          <div className="flex items-center gap-3">
                            <Truck className="w-5 h-5 text-[#1a4d2e]" />
                            <div>
                              <p className="font-medium text-[#2d2d2d]">Standard Shipping</p>
                              <p className="text-sm text-[#666666]">5-7 business days</p>
                            </div>
                          </div>
                          <span className="font-semibold text-[#1a4d2e]">
                            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <div>
                    <h2 className="font-semibold text-xl text-[#2d2d2d] mb-6">Payment Method</h2>
                    
                    <RadioGroup 
                      value={formData.paymentMethod} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, paymentMethod: value }))}
                      className="space-y-3 mb-6"
                    >
                      <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:border-[#1a4d2e]">
                        <RadioGroupItem value="card" id="card" />
                        <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer">
                          <CreditCard className="w-5 h-5" />
                          Credit / Debit Card
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:border-[#1a4d2e]">
                        <RadioGroupItem value="paypal" id="paypal" />
                        <Label htmlFor="paypal" className="cursor-pointer">PayPal</Label>
                      </div>
                    </RadioGroup>

                    {formData.paymentMethod === 'card' && (
                      <div className="space-y-4 bg-[#f5f5f5] p-4 rounded-lg">
                        <div>
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            placeholder="1234 5678 9012 3456"
                            className="mt-1 bg-white"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="cardExpiry">Expiry Date</Label>
                            <Input
                              id="cardExpiry"
                              name="cardExpiry"
                              value={formData.cardExpiry}
                              onChange={handleInputChange}
                              placeholder="MM/YY"
                              className="mt-1 bg-white"
                            />
                          </div>
                          <div>
                            <Label htmlFor="cardCvc">CVC</Label>
                            <Input
                              id="cardCvc"
                              name="cardCvc"
                              value={formData.cardCvc}
                              onChange={handleInputChange}
                              placeholder="123"
                              className="mt-1 bg-white"
                            />
                          </div>
                        </div>
                        <p className="text-xs text-[#666666] flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          Your payment info is secure and encrypted
                        </p>
                      </div>
                    )}

                    {/* Order Notes */}
                    <div className="mt-6">
                      <Label htmlFor="notes">Order Notes (optional)</Label>
                      <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Any special instructions..."
                        rows={3}
                        className="mt-1 w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1a4d2e]"
                      />
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  {step > 1 ? (
                    <Button
                      variant="ghost"
                      onClick={() => setStep(step - 1)}
                      className="text-[#666666]"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      onClick={() => navigate('/cart')}
                      className="text-[#666666]"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Return to Cart
                    </Button>
                  )}

                  {step < 3 ? (
                    <Button
                      onClick={handleNextStep}
                      className="bg-[#1a4d2e] hover:bg-[#143d24] text-white px-8 py-6 rounded-full"
                    >
                      Continue
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmitOrder}
                      disabled={isProcessing}
                      className="bg-[#1a4d2e] hover:bg-[#143d24] text-white px-8 py-6 rounded-full"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                          Processing...
                        </>
                      ) : (
                        <>Place Order - ${total.toFixed(2)}</>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
                <h2 className="font-semibold text-lg text-[#2d2d2d] mb-6">Order Summary</h2>
                
                {/* Cart Items */}
                <div className="space-y-4 max-h-64 overflow-y-auto mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="relative">
                        <img 
                          src={item.product?.image} 
                          alt={item.product?.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#1a4d2e] text-white text-xs rounded-full flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-[#2d2d2d] text-sm line-clamp-1">
                          {item.product?.name}
                        </p>
                        <p className="text-[#666666] text-sm">
                          ${item.product?.price.toFixed(2)} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-semibold text-[#2d2d2d]">
                        ${(item.product?.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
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
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
