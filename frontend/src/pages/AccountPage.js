import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { 
  User, Package, Heart, MapPin, LogOut, ChevronRight,
  Edit2, Trash2, Plus, Eye
} from 'lucide-react';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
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

const AccountPage = () => {
  const { section = 'profile' } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading: authLoading, logout, updateProfile } = useAuth();
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    first_name: '',
    last_name: '',
    phone: ''
  });
  
  // Address form state
  const [showAddressDialog, setShowAddressDialog] = useState(false);
  const [addressFormData, setAddressFormData] = useState({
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
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (user) {
      setProfileData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        phone: user.phone || ''
      });
    }
  }, [user]);

  useEffect(() => {
    if (isAuthenticated) {
      if (section === 'orders') {
        fetchOrders();
      } else if (section === 'addresses') {
        fetchAddresses();
      }
    }
  }, [section, isAuthenticated]);

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API}/orders`);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAddresses = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API}/addresses`);
      setAddresses(response.data);
    } catch (error) {
      console.error('Error fetching addresses:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetAddressForm = () => {
    setAddressFormData({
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
      is_default: addresses.length === 0
    });
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!addressFormData.first_name || !addressFormData.last_name || 
        !addressFormData.address_line1 || !addressFormData.city || 
        !addressFormData.state || !addressFormData.zip_code || !addressFormData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setIsAddingAddress(true);
    try {
      const response = await axios.post(`${API}/addresses`, addressFormData);
      setAddresses(prev => [...prev, response.data]);
      toast.success('Address added successfully!');
      setShowAddressDialog(false);
      resetAddressForm();
    } catch (error) {
      console.error('Error adding address:', error);
      toast.error(error.response?.data?.detail || 'Failed to add address');
    } finally {
      setIsAddingAddress(false);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      await axios.delete(`${API}/addresses/${addressId}`);
      setAddresses(prev => prev.filter(addr => addr.id !== addressId));
      toast.success('Address deleted successfully');
    } catch (error) {
      console.error('Error deleting address:', error);
      toast.error('Failed to delete address');
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    const result = await updateProfile(profileData);
    if (result.success) {
      toast.success('Profile updated successfully');
      setEditingProfile(false);
    } else {
      toast.error(result.error);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleMoveToCart = async (product) => {
    const success = await addToCart(product.id);
    if (success) {
      await removeFromWishlist(product.id);
      toast.success(`${product.name} moved to cart!`);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-700';
      case 'shipped': return 'bg-blue-100 text-blue-700';
      case 'processing': return 'bg-yellow-100 text-yellow-700';
      case 'confirmed': return 'bg-purple-100 text-purple-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
  ];

  if (authLoading) {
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
            <span className="text-[#2d2d2d] font-medium">My Account</span>
          </nav>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-[#1a4d2e] rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-white">
                      {user?.first_name?.[0]}{user?.last_name?.[0]}
                    </span>
                  </div>
                  <h2 className="font-semibold text-[#2d2d2d]">
                    {user?.first_name} {user?.last_name}
                  </h2>
                  <p className="text-sm text-[#666666]">{user?.email}</p>
                </div>

                <nav className="space-y-1">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.id}
                        to={`/account/${item.id}`}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                          section === item.id
                            ? 'bg-[#1a4d2e] text-white'
                            : 'text-[#666666] hover:bg-gray-100'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        {item.label}
                      </Link>
                    );
                  })}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 transition-colors w-full"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <main className="lg:col-span-3">
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
                {/* Profile Section */}
                {section === 'profile' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h1 className="text-xl font-semibold text-[#2d2d2d]">Profile Information</h1>
                      <Button
                        variant="outline"
                        onClick={() => setEditingProfile(!editingProfile)}
                        className="border-[#1a4d2e] text-[#1a4d2e]"
                      >
                        <Edit2 className="w-4 h-4 mr-2" />
                        {editingProfile ? 'Cancel' : 'Edit'}
                      </Button>
                    </div>

                    {editingProfile ? (
                      <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="first_name">First Name</Label>
                            <Input
                              id="first_name"
                              value={profileData.first_name}
                              onChange={(e) => setProfileData(prev => ({ ...prev, first_name: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor="last_name">Last Name</Label>
                            <Input
                              id="last_name"
                              value={profileData.last_name}
                              onChange={(e) => setProfileData(prev => ({ ...prev, last_name: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            value={profileData.phone}
                            onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        <Button type="submit" className="bg-[#1a4d2e] hover:bg-[#143d24] text-white">
                          Save Changes
                        </Button>
                      </form>
                    ) : (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-[#666666]">First Name</p>
                            <p className="font-medium text-[#2d2d2d]">{user?.first_name}</p>
                          </div>
                          <div>
                            <p className="text-sm text-[#666666]">Last Name</p>
                            <p className="font-medium text-[#2d2d2d]">{user?.last_name}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-[#666666]">Email</p>
                          <p className="font-medium text-[#2d2d2d]">{user?.email}</p>
                        </div>
                        <div>
                          <p className="text-sm text-[#666666]">Phone</p>
                          <p className="font-medium text-[#2d2d2d]">{user?.phone || 'Not provided'}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Orders Section */}
                {section === 'orders' && (
                  <div>
                    <h1 className="text-xl font-semibold text-[#2d2d2d] mb-6">My Orders</h1>
                    
                    {isLoading ? (
                      <div className="flex justify-center py-8">
                        <div className="w-8 h-8 border-4 border-[#1a4d2e] border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    ) : orders.length === 0 ? (
                      <div className="text-center py-8">
                        <Package className="w-16 h-16 mx-auto text-[#666666] mb-4" />
                        <p className="text-[#666666] mb-4">You haven't placed any orders yet.</p>
                        <Button onClick={() => navigate('/collections')} className="bg-[#1a4d2e] text-white">
                          Start Shopping
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {orders.map((order) => (
                          <div key={order.id} className="border rounded-lg p-4">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                              <div>
                                <p className="text-sm text-[#666666]">Order #{order.order_number}</p>
                                <p className="text-xs text-[#666666]">
                                  {new Date(order.created_at).toLocaleDateString()}
                                </p>
                              </div>
                              <Badge className={getStatusColor(order.status)}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </Badge>
                            </div>
                            
                            <div className="flex flex-wrap gap-2 mb-4">
                              {order.items.slice(0, 3).map((item, idx) => (
                                <img 
                                  key={idx}
                                  src={item.product_image} 
                                  alt={item.product_name}
                                  className="w-16 h-16 object-cover rounded"
                                />
                              ))}
                              {order.items.length > 3 && (
                                <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-sm text-[#666666]">
                                  +{order.items.length - 3}
                                </div>
                              )}
                            </div>

                            <div className="flex items-center justify-between">
                              <p className="font-semibold text-[#2d2d2d]">
                                ${order.total.toFixed(2)}
                              </p>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-[#1a4d2e]"
                                onClick={() => navigate(`/order/${order.id}`)}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View Details
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Wishlist Section */}
                {section === 'wishlist' && (
                  <div>
                    <h1 className="text-xl font-semibold text-[#2d2d2d] mb-6">My Wishlist</h1>
                    
                    {wishlistItems.length === 0 ? (
                      <div className="text-center py-8">
                        <Heart className="w-16 h-16 mx-auto text-[#666666] mb-4" />
                        <p className="text-[#666666] mb-4">Your wishlist is empty.</p>
                        <Button onClick={() => navigate('/collections')} className="bg-[#1a4d2e] text-white">
                          Discover Products
                        </Button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {wishlistItems.map((item) => (
                          <div key={item.id} className="border rounded-lg p-4 flex gap-4">
                            <Link to={`/product/${item.product?.id}`}>
                              <img 
                                src={item.product?.image} 
                                alt={item.product?.name}
                                className="w-24 h-24 object-cover rounded"
                              />
                            </Link>
                            <div className="flex-1">
                              <Link 
                                to={`/product/${item.product?.id}`}
                                className="font-semibold text-[#2d2d2d] hover:text-[#1a4d2e] line-clamp-1"
                              >
                                {item.product?.name}
                              </Link>
                              <p className="text-[#1a4d2e] font-bold mt-1">
                                ${item.product?.price.toFixed(2)}
                              </p>
                              <div className="flex gap-2 mt-3">
                                <Button 
                                  size="sm" 
                                  onClick={() => handleMoveToCart(item.product)}
                                  className="bg-[#1a4d2e] text-white text-xs"
                                >
                                  Add to Cart
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => removeFromWishlist(item.product?.id)}
                                  className="text-red-500 border-red-200 text-xs"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Addresses Section */}
                {section === 'addresses' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h1 className="text-xl font-semibold text-[#2d2d2d]">Saved Addresses</h1>
                      <Dialog open={showAddressDialog} onOpenChange={(open) => {
                        setShowAddressDialog(open);
                        if (open) resetAddressForm();
                      }}>
                        <DialogTrigger asChild>
                          <Button className="bg-[#1a4d2e] text-white hover:bg-[#143d24]">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Address
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Add New Address</DialogTitle>
                          </DialogHeader>
                          <form onSubmit={handleAddAddress} className="space-y-4 mt-4">
                            {/* Address Type */}
                            <div>
                              <Label htmlFor="type">Address Type</Label>
                              <Select 
                                value={addressFormData.type} 
                                onValueChange={(value) => setAddressFormData(prev => ({ ...prev, type: value }))}
                              >
                                <SelectTrigger className="mt-1">
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="shipping">Shipping</SelectItem>
                                  <SelectItem value="billing">Billing</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            {/* Name Fields */}
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="addr_first_name">First Name *</Label>
                                <Input
                                  id="addr_first_name"
                                  value={addressFormData.first_name}
                                  onChange={(e) => setAddressFormData(prev => ({ ...prev, first_name: e.target.value }))}
                                  className="mt-1"
                                  required
                                />
                              </div>
                              <div>
                                <Label htmlFor="addr_last_name">Last Name *</Label>
                                <Input
                                  id="addr_last_name"
                                  value={addressFormData.last_name}
                                  onChange={(e) => setAddressFormData(prev => ({ ...prev, last_name: e.target.value }))}
                                  className="mt-1"
                                  required
                                />
                              </div>
                            </div>

                            {/* Address Lines */}
                            <div>
                              <Label htmlFor="address_line1">Address Line 1 *</Label>
                              <Input
                                id="address_line1"
                                value={addressFormData.address_line1}
                                onChange={(e) => setAddressFormData(prev => ({ ...prev, address_line1: e.target.value }))}
                                placeholder="Street address, P.O. box"
                                className="mt-1"
                                required
                              />
                            </div>
                            <div>
                              <Label htmlFor="address_line2">Address Line 2</Label>
                              <Input
                                id="address_line2"
                                value={addressFormData.address_line2}
                                onChange={(e) => setAddressFormData(prev => ({ ...prev, address_line2: e.target.value }))}
                                placeholder="Apartment, suite, unit, etc. (optional)"
                                className="mt-1"
                              />
                            </div>

                            {/* City, State, ZIP */}
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="city">City *</Label>
                                <Input
                                  id="city"
                                  value={addressFormData.city}
                                  onChange={(e) => setAddressFormData(prev => ({ ...prev, city: e.target.value }))}
                                  className="mt-1"
                                  required
                                />
                              </div>
                              <div>
                                <Label htmlFor="state">State *</Label>
                                <Select 
                                  value={addressFormData.state} 
                                  onValueChange={(value) => setAddressFormData(prev => ({ ...prev, state: value }))}
                                >
                                  <SelectTrigger className="mt-1">
                                    <SelectValue placeholder="Select state" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {US_STATES.map((state) => (
                                      <SelectItem key={state} value={state}>{state}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label htmlFor="zip_code">ZIP Code *</Label>
                                <Input
                                  id="zip_code"
                                  value={addressFormData.zip_code}
                                  onChange={(e) => setAddressFormData(prev => ({ ...prev, zip_code: e.target.value }))}
                                  className="mt-1"
                                  required
                                />
                              </div>
                              <div>
                                <Label htmlFor="phone">Phone Number *</Label>
                                <Input
                                  id="phone"
                                  value={addressFormData.phone}
                                  onChange={(e) => setAddressFormData(prev => ({ ...prev, phone: e.target.value }))}
                                  placeholder="(xxx) xxx-xxxx"
                                  className="mt-1"
                                  required
                                />
                              </div>
                            </div>

                            {/* Default Address Checkbox */}
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                id="is_default"
                                checked={addressFormData.is_default}
                                onChange={(e) => setAddressFormData(prev => ({ ...prev, is_default: e.target.checked }))}
                                className="w-4 h-4 rounded border-gray-300 text-[#1a4d2e] focus:ring-[#1a4d2e]"
                              />
                              <Label htmlFor="is_default" className="cursor-pointer">Set as default address</Label>
                            </div>

                            {/* Buttons */}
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
                                className="flex-1 bg-[#1a4d2e] hover:bg-[#143d24] text-white"
                                disabled={isAddingAddress}
                              >
                                {isAddingAddress ? 'Adding...' : 'Add Address'}
                              </Button>
                            </div>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </div>
                    
                    {isLoading ? (
                      <div className="flex justify-center py-8">
                        <div className="w-8 h-8 border-4 border-[#1a4d2e] border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    ) : addresses.length === 0 ? (
                      <div className="text-center py-8">
                        <MapPin className="w-16 h-16 mx-auto text-[#666666] mb-4" />
                        <p className="text-[#666666] mb-4">You haven't saved any addresses yet.</p>
                        <Button 
                          onClick={() => {
                            resetAddressForm();
                            setShowAddressDialog(true);
                          }}
                          className="bg-[#1a4d2e] text-white hover:bg-[#143d24]"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add Your First Address
                        </Button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {addresses.map((address) => (
                          <div key={address.id} className="border rounded-lg p-4 relative">
                            {address.is_default && (
                              <Badge className="absolute top-2 right-2 bg-[#1a4d2e] text-white">
                                Default
                              </Badge>
                            )}
                            <Badge variant="outline" className="mb-2 text-xs">
                              {address.type === 'billing' ? 'Billing' : 'Shipping'}
                            </Badge>
                            <p className="font-semibold text-[#2d2d2d]">
                              {address.first_name} {address.last_name}
                            </p>
                            <p className="text-sm text-[#666666] mt-1">
                              {address.address_line1}
                              {address.address_line2 && `, ${address.address_line2}`}
                            </p>
                            <p className="text-sm text-[#666666]">
                              {address.city}, {address.state} {address.zip_code}
                            </p>
                            <p className="text-sm text-[#666666]">{address.country}</p>
                            <p className="text-sm text-[#666666]">{address.phone}</p>
                            
                            <div className="flex gap-2 mt-3">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-red-500 border-red-200 hover:bg-red-50"
                                onClick={() => handleDeleteAddress(address.id)}
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AccountPage;
