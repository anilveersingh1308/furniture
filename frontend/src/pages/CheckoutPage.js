import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, CreditCard, Truck, Check, ArrowLeft, Lock, MapPin, Plus, Edit2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

// US States list
const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
  'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
  'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
  'Wisconsin', 'Wyoming'
];

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, fetchCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  
  // Saved addresses state
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(false);
  const [selectedShippingAddressId, setSelectedShippingAddressId] = useState(null);
  const [selectedBillingAddressId, setSelectedBillingAddressId] = useState(null);
  const [useNewShippingAddress, setUseNewShippingAddress] = useState(false);
  const [useNewBillingAddress, setUseNewBillingAddress] = useState(false);
  const [showAddressDialog, setShowAddressDialog] = useState(false);
  const [addressDialogType, setAddressDialogType] = useState('shipping'); // 'shipping' or 'billing'
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  
  // New address form state
  const [newAddressForm, setNewAddressForm] = useState({
    type: 'shipping',
    first_name: '',
    last_name: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    zip_code: '',
    country: 'United States',
    phone: '',
    is_default: false
  });
  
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
    // Billing address fields
    billingFirstName: '',
    billingLastName: '',
    billingAddress1: '',
    billingAddress2: '',
    billingCity: '',
    billingState: '',
    billingZipCode: '',
    billingCountry: 'United States',
    billingPhone: '',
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
      setNewAddressForm(prev => ({
        ...prev,
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        phone: user.phone || ''
      }));
    }
  }, [user]);

  // Fetch saved addresses for logged-in users
  useEffect(() => {
    const fetchSavedAddresses = async () => {
      if (isAuthenticated) {
        setIsLoadingAddresses(true);
        try {
          const response = await axios.get(`${API}/addresses`);
          setSavedAddresses(response.data);
          
          // Auto-select default addresses
          const defaultShipping = response.data.find(addr => addr.is_default && addr.type === 'shipping');
          const defaultBilling = response.data.find(addr => addr.is_default && addr.type === 'billing');
          const anyDefault = response.data.find(addr => addr.is_default);
          
          if (defaultShipping) {
            setSelectedShippingAddressId(defaultShipping.id);
            populateFormFromAddress(defaultShipping, 'shipping');
          } else if (anyDefault) {
            setSelectedShippingAddressId(anyDefault.id);
            populateFormFromAddress(anyDefault, 'shipping');
          } else if (response.data.length > 0) {
            setSelectedShippingAddressId(response.data[0].id);
            populateFormFromAddress(response.data[0], 'shipping');
          } else {
            setUseNewShippingAddress(true);
          }
          
          if (defaultBilling) {
            setSelectedBillingAddressId(defaultBilling.id);
          } else if (anyDefault) {
            setSelectedBillingAddressId(anyDefault.id);
          } else if (response.data.length > 0) {
            setSelectedBillingAddressId(response.data[0].id);
          }
        } catch (error) {
          console.error('Error fetching addresses:', error);
        } finally {
          setIsLoadingAddresses(false);
        }
      } else {
        setUseNewShippingAddress(true);
        setUseNewBillingAddress(true);
      }
    };
    
    fetchSavedAddresses();
  }, [isAuthenticated]);

  useEffect(() => {
    if (cartItems.length === 0 && !orderComplete) {
      navigate('/cart');
    }
  }, [cartItems, navigate, orderComplete]);

  // Populate form from selected address
  const populateFormFromAddress = (address, type) => {
    if (type === 'shipping') {
      setFormData(prev => ({
        ...prev,
        firstName: address.first_name || prev.firstName,
        lastName: address.last_name || prev.lastName,
        phone: address.phone || prev.phone,
        address1: address.address_line1 || '',
        address2: address.address_line2 || '',
        city: address.city || '',
        state: address.state || '',
        zipCode: address.zip_code || '',
        country: address.country || 'United States'
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        billingFirstName: address.first_name || '',
        billingLastName: address.last_name || '',
        billingPhone: address.phone || '',
        billingAddress1: address.address_line1 || '',
        billingAddress2: address.address_line2 || '',
        billingCity: address.city || '',
        billingState: address.state || '',
        billingZipCode: address.zip_code || '',
        billingCountry: address.country || 'United States'
      }));
    }
  };

  // Handle selecting a saved address
  const handleSelectAddress = (addressId, type) => {
    const address = savedAddresses.find(a => a.id === addressId);
    if (address) {
      if (type === 'shipping') {
        setSelectedShippingAddressId(addressId);
        setUseNewShippingAddress(false);
        populateFormFromAddress(address, 'shipping');
      } else {
        setSelectedBillingAddressId(addressId);
        setUseNewBillingAddress(false);
        populateFormFromAddress(address, 'billing');
      }
    }
  };

  // Handle adding a new address
  const handleAddNewAddress = async (e) => {
    e.preventDefault();
    
    if (!newAddressForm.first_name || !newAddressForm.last_name || 
        !newAddressForm.address_line1 || !newAddressForm.city || 
        !newAddressForm.state || !newAddressForm.zip_code || !newAddressForm.phone) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setIsAddingAddress(true);
    try {
      const addressData = {
        ...newAddressForm,
        type: addressDialogType,
        is_default: savedAddresses.length === 0
      };
      
      const response = await axios.post(`${API}/addresses`, addressData);
      const newAddress = response.data;
      
      setSavedAddresses(prev => [...prev, newAddress]);
      
      // Auto-select the new address
      if (addressDialogType === 'shipping') {
        setSelectedShippingAddressId(newAddress.id);
        setUseNewShippingAddress(false);
        populateFormFromAddress(newAddress, 'shipping');
      } else {
        setSelectedBillingAddressId(newAddress.id);
        setUseNewBillingAddress(false);
        populateFormFromAddress(newAddress, 'billing');
      }
      
      toast.success('Address added successfully!');
      setShowAddressDialog(false);
      resetNewAddressForm();
    } catch (error) {
      console.error('Error adding address:', error);
      toast.error(error.response?.data?.detail || 'Failed to add address');
    } finally {
      setIsAddingAddress(false);
    }
  };

  const resetNewAddressForm = () => {
    setNewAddressForm({
      type: 'shipping',
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      address_line1: '',
      address_line2: '',
      city: '',
      state: '',
      zip_code: '',
      country: 'United States',
      phone: user?.phone || '',
      is_default: false
    });
  };

  const openAddAddressDialog = (type) => {
    setAddressDialogType(type);
    resetNewAddressForm();
    setShowAddressDialog(true);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNewAddressInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewAddressForm(prev => ({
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
      // Check if using new address or saved address
      if (useNewShippingAddress || !selectedShippingAddressId) {
        if (!formData.address1 || !formData.city || !formData.state || !formData.zipCode) {
          toast.error('Please fill in all required shipping fields');
          return false;
        }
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
                    
                    {/* Saved Addresses Section for Logged-in Users */}
                    {isAuthenticated && savedAddresses.length > 0 && !useNewShippingAddress && (
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-4">
                          <p className="text-sm text-[#666666]">Select from your saved addresses</p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openAddAddressDialog('shipping')}
                            className="text-[#1a4d2e] hover:bg-[#1a4d2e]/10"
                          >
                            <Plus className="w-4 h-4 mr-1" />
                            Add New
                          </Button>
                        </div>
                        
                        <div className="space-y-3">
                          {savedAddresses.map((address) => (
                            <div
                              key={address.id}
                              onClick={() => handleSelectAddress(address.id, 'shipping')}
                              className={`p-4 border rounded-lg cursor-pointer transition-all ${
                                selectedShippingAddressId === address.id
                                  ? 'border-[#1a4d2e] bg-[#1a4d2e]/5 ring-2 ring-[#1a4d2e]/20'
                                  : 'border-gray-200 hover:border-[#1a4d2e]/50'
                              }`}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex items-start gap-3">
                                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                                    selectedShippingAddressId === address.id
                                      ? 'border-[#1a4d2e] bg-[#1a4d2e]'
                                      : 'border-gray-300'
                                  }`}>
                                    {selectedShippingAddressId === address.id && (
                                      <Check className="w-3 h-3 text-white" />
                                    )}
                                  </div>
                                  <div>
                                    <p className="font-medium text-[#2d2d2d]">
                                      {address.first_name} {address.last_name}
                                      {address.is_default && (
                                        <span className="ml-2 text-xs bg-[#1a4d2e]/10 text-[#1a4d2e] px-2 py-0.5 rounded">
                                          Default
                                        </span>
                                      )}
                                    </p>
                                    <p className="text-sm text-[#666666]">
                                      {address.address_line1}
                                      {address.address_line2 && `, ${address.address_line2}`}
                                    </p>
                                    <p className="text-sm text-[#666666]">
                                      {address.city}, {address.state} {address.zip_code}
                                    </p>
                                    {address.phone && (
                                      <p className="text-sm text-[#666666]">{address.phone}</p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        
                        <button
                          onClick={() => {
                            setUseNewShippingAddress(true);
                            setSelectedShippingAddressId(null);
                            setFormData(prev => ({
                              ...prev,
                              address1: '',
                              address2: '',
                              city: '',
                              state: '',
                              zipCode: ''
                            }));
                          }}
                          className="mt-4 text-sm text-[#1a4d2e] hover:underline flex items-center gap-1"
                        >
                          <Edit2 className="w-4 h-4" />
                          Enter a different address
                        </button>
                      </div>
                    )}
                    
                    {/* New Address Form */}
                    {(useNewShippingAddress || !isAuthenticated || savedAddresses.length === 0) && (
                      <div className="space-y-4">
                        {isAuthenticated && savedAddresses.length > 0 && (
                          <button
                            onClick={() => {
                              setUseNewShippingAddress(false);
                              if (savedAddresses.length > 0) {
                                const defaultAddr = savedAddresses.find(a => a.is_default) || savedAddresses[0];
                                handleSelectAddress(defaultAddr.id, 'shipping');
                              }
                            }}
                            className="text-sm text-[#1a4d2e] hover:underline flex items-center gap-1 mb-4"
                          >
                            <MapPin className="w-4 h-4" />
                            Use a saved address instead
                          </button>
                        )}
                        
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
                            <Select
                              value={formData.state}
                              onValueChange={(value) => setFormData(prev => ({ ...prev, state: value }))}
                            >
                              <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Select State" />
                              </SelectTrigger>
                              <SelectContent>
                                {US_STATES.map(state => (
                                  <SelectItem key={state} value={state}>{state}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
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
                    )}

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

                    {/* Billing Address Section */}
                    <div className="mt-8 pt-6 border-t">
                      <h3 className="font-semibold text-[#2d2d2d] mb-4">Billing Address</h3>
                      
                      {/* Same as Shipping Checkbox */}
                      <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:border-[#1a4d2e] mb-4">
                        <input
                          type="checkbox"
                          name="sameAsBilling"
                          checked={formData.sameAsBilling}
                          onChange={handleInputChange}
                          className="w-5 h-5 text-[#1a4d2e] border-gray-300 rounded focus:ring-[#1a4d2e]"
                        />
                        <span className="text-[#2d2d2d]">Same as shipping address</span>
                      </label>

                      {/* Billing Address Selection - Only show if different from shipping */}
                      {!formData.sameAsBilling && (
                        <div className="space-y-4">
                          {/* Saved Billing Addresses for Logged-in Users */}
                          {isAuthenticated && savedAddresses.length > 0 && !useNewBillingAddress && (
                            <div>
                              <div className="flex items-center justify-between mb-4">
                                <p className="text-sm text-[#666666]">Select from your saved addresses</p>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => openAddAddressDialog('billing')}
                                  className="text-[#1a4d2e] hover:bg-[#1a4d2e]/10"
                                >
                                  <Plus className="w-4 h-4 mr-1" />
                                  Add New
                                </Button>
                              </div>
                              
                              <div className="space-y-3">
                                {savedAddresses.map((address) => (
                                  <div
                                    key={address.id}
                                    onClick={() => handleSelectAddress(address.id, 'billing')}
                                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                                      selectedBillingAddressId === address.id
                                        ? 'border-[#1a4d2e] bg-[#1a4d2e]/5 ring-2 ring-[#1a4d2e]/20'
                                        : 'border-gray-200 hover:border-[#1a4d2e]/50'
                                    }`}
                                  >
                                    <div className="flex items-start justify-between">
                                      <div className="flex items-start gap-3">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                                          selectedBillingAddressId === address.id
                                            ? 'border-[#1a4d2e] bg-[#1a4d2e]'
                                            : 'border-gray-300'
                                        }`}>
                                          {selectedBillingAddressId === address.id && (
                                            <Check className="w-3 h-3 text-white" />
                                          )}
                                        </div>
                                        <div>
                                          <p className="font-medium text-[#2d2d2d]">
                                            {address.first_name} {address.last_name}
                                            {address.is_default && (
                                              <span className="ml-2 text-xs bg-[#1a4d2e]/10 text-[#1a4d2e] px-2 py-0.5 rounded">
                                                Default
                                              </span>
                                            )}
                                          </p>
                                          <p className="text-sm text-[#666666]">
                                            {address.address_line1}
                                            {address.address_line2 && `, ${address.address_line2}`}
                                          </p>
                                          <p className="text-sm text-[#666666]">
                                            {address.city}, {address.state} {address.zip_code}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                              
                              <button
                                onClick={() => {
                                  setUseNewBillingAddress(true);
                                  setSelectedBillingAddressId(null);
                                }}
                                className="mt-4 text-sm text-[#1a4d2e] hover:underline flex items-center gap-1"
                              >
                                <Edit2 className="w-4 h-4" />
                                Enter a different billing address
                              </button>
                            </div>
                          )}

                          {/* New Billing Address Form */}
                          {(useNewBillingAddress || !isAuthenticated || savedAddresses.length === 0) && (
                            <div className="space-y-4">
                              {isAuthenticated && savedAddresses.length > 0 && (
                                <button
                                  onClick={() => {
                                    setUseNewBillingAddress(false);
                                    if (savedAddresses.length > 0) {
                                      const defaultAddr = savedAddresses.find(a => a.is_default) || savedAddresses[0];
                                      handleSelectAddress(defaultAddr.id, 'billing');
                                    }
                                  }}
                                  className="text-sm text-[#1a4d2e] hover:underline flex items-center gap-1 mb-4"
                                >
                                  <MapPin className="w-4 h-4" />
                                  Use a saved address instead
                                </button>
                              )}
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="billingFirstName">First Name *</Label>
                                  <Input
                                    id="billingFirstName"
                                    name="billingFirstName"
                                    value={formData.billingFirstName}
                                    onChange={handleInputChange}
                                    placeholder="John"
                                    className="mt-1"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="billingLastName">Last Name *</Label>
                                  <Input
                                    id="billingLastName"
                                    name="billingLastName"
                                    value={formData.billingLastName}
                                    onChange={handleInputChange}
                                    placeholder="Doe"
                                    className="mt-1"
                                  />
                                </div>
                              </div>
                              <div>
                                <Label htmlFor="billingAddress1">Street Address *</Label>
                                <Input
                                  id="billingAddress1"
                                  name="billingAddress1"
                                  value={formData.billingAddress1}
                                  onChange={handleInputChange}
                                  placeholder="123 Main Street"
                                  className="mt-1"
                                />
                              </div>
                              <div>
                                <Label htmlFor="billingAddress2">Apartment, Suite, etc.</Label>
                                <Input
                                  id="billingAddress2"
                                  name="billingAddress2"
                                  value={formData.billingAddress2}
                                  onChange={handleInputChange}
                                  placeholder="Apt 4B"
                                  className="mt-1"
                                />
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                  <Label htmlFor="billingCity">City *</Label>
                                  <Input
                                    id="billingCity"
                                    name="billingCity"
                                    value={formData.billingCity}
                                    onChange={handleInputChange}
                                    placeholder="New York"
                                    className="mt-1"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="billingState">State *</Label>
                                  <Select
                                    value={formData.billingState}
                                    onValueChange={(value) => setFormData(prev => ({ ...prev, billingState: value }))}
                                  >
                                    <SelectTrigger className="mt-1">
                                      <SelectValue placeholder="Select State" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {US_STATES.map(state => (
                                        <SelectItem key={state} value={state}>{state}</SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label htmlFor="billingZipCode">ZIP Code *</Label>
                                  <Input
                                    id="billingZipCode"
                                    name="billingZipCode"
                                    value={formData.billingZipCode}
                                    onChange={handleInputChange}
                                    placeholder="10001"
                                    className="mt-1"
                                  />
                                </div>
                              </div>
                              <div>
                                <Label htmlFor="billingPhone">Phone Number</Label>
                                <Input
                                  id="billingPhone"
                                  name="billingPhone"
                                  type="tel"
                                  value={formData.billingPhone}
                                  onChange={handleInputChange}
                                  placeholder="(555) 123-4567"
                                  className="mt-1"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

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

      {/* Add New Address Dialog */}
      <Dialog open={showAddressDialog} onOpenChange={setShowAddressDialog}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Add New {addressDialogType === 'shipping' ? 'Shipping' : 'Billing'} Address
            </DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleAddNewAddress} className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="new_first_name">First Name *</Label>
                <Input
                  id="new_first_name"
                  name="first_name"
                  value={newAddressForm.first_name}
                  onChange={handleNewAddressInputChange}
                  placeholder="John"
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="new_last_name">Last Name *</Label>
                <Input
                  id="new_last_name"
                  name="last_name"
                  value={newAddressForm.last_name}
                  onChange={handleNewAddressInputChange}
                  placeholder="Doe"
                  className="mt-1"
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="new_address_line1">Street Address *</Label>
              <Input
                id="new_address_line1"
                name="address_line1"
                value={newAddressForm.address_line1}
                onChange={handleNewAddressInputChange}
                placeholder="123 Main Street"
                className="mt-1"
                required
              />
            </div>
            
            <div>
              <Label htmlFor="new_address_line2">Apartment, Suite, etc.</Label>
              <Input
                id="new_address_line2"
                name="address_line2"
                value={newAddressForm.address_line2}
                onChange={handleNewAddressInputChange}
                placeholder="Apt 4B"
                className="mt-1"
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="new_city">City *</Label>
                <Input
                  id="new_city"
                  name="city"
                  value={newAddressForm.city}
                  onChange={handleNewAddressInputChange}
                  placeholder="New York"
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="new_state">State *</Label>
                <Select
                  value={newAddressForm.state}
                  onValueChange={(value) => setNewAddressForm(prev => ({ ...prev, state: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="State" />
                  </SelectTrigger>
                  <SelectContent>
                    {US_STATES.map(state => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="new_zip_code">ZIP Code *</Label>
                <Input
                  id="new_zip_code"
                  name="zip_code"
                  value={newAddressForm.zip_code}
                  onChange={handleNewAddressInputChange}
                  placeholder="10001"
                  className="mt-1"
                  required
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="new_phone">Phone Number *</Label>
              <Input
                id="new_phone"
                name="phone"
                type="tel"
                value={newAddressForm.phone}
                onChange={handleNewAddressInputChange}
                placeholder="(555) 123-4567"
                className="mt-1"
                required
              />
            </div>
            
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="is_default"
                checked={newAddressForm.is_default}
                onChange={handleNewAddressInputChange}
                className="w-4 h-4 text-[#1a4d2e] border-gray-300 rounded focus:ring-[#1a4d2e]"
              />
              <span className="text-sm text-[#666666]">Set as default address</span>
            </label>
            
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowAddressDialog(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isAddingAddress}
                className="flex-1 bg-[#1a4d2e] hover:bg-[#143d24] text-white"
              >
                {isAddingAddress ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Adding...
                  </>
                ) : (
                  'Add Address'
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default CheckoutPage;
