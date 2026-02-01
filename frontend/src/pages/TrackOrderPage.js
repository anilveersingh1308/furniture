import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Package, Search, Truck, CheckCircle, Clock, MapPin, Phone, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

const TrackOrderPage = () => {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [error, setError] = useState('');

  // Mock order data for demonstration
  const mockOrders = {
    'ORD-2024-001': {
      orderNumber: 'ORD-2024-001',
      status: 'shipped',
      orderDate: '2024-01-10',
      estimatedDelivery: '2024-01-17',
      items: [
        { name: 'Modern Leather Sofa', quantity: 1, price: 1299 },
        { name: 'Oak Coffee Table', quantity: 1, price: 399 },
      ],
      shipping: {
        carrier: 'FedEx',
        trackingNumber: '1Z999AA10123456784',
        address: '123 Main Street, Apt 4B, New York, NY 10001',
      },
      timeline: [
        { status: 'Order Placed', date: '2024-01-10', time: '10:30 AM', completed: true },
        { status: 'Payment Confirmed', date: '2024-01-10', time: '10:35 AM', completed: true },
        { status: 'Processing', date: '2024-01-11', time: '09:00 AM', completed: true },
        { status: 'Shipped', date: '2024-01-13', time: '02:15 PM', completed: true },
        { status: 'Out for Delivery', date: '2024-01-17', time: '08:00 AM', completed: false },
        { status: 'Delivered', date: '', time: '', completed: false },
      ],
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOrderData(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const order = mockOrders[orderNumber.toUpperCase()];
    
    if (order) {
      setOrderData(order);
      toast.success('Order found!');
    } else {
      setError('Order not found. Please check your order number and email.');
      toast.error('Order not found');
    }

    setLoading(false);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'shipped':
        return <Truck className="w-6 h-6 text-blue-600" />;
      case 'processing':
        return <Package className="w-6 h-6 text-[#f5a623]" />;
      default:
        return <Clock className="w-6 h-6 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'text-green-600 bg-green-50';
      case 'shipped':
        return 'text-blue-600 bg-blue-50';
      case 'processing':
        return 'text-[#f5a623] bg-amber-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-[#1a4d2e] text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-['Manrope']">
              Track Your Order
            </h1>
            <p className="text-white/80 text-lg md:text-xl">
              Enter your order details to see real-time shipping updates
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#f5f5f5] to-transparent"></div>
      </section>

      {/* Track Form */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Order Number
                  </label>
                  <Input
                    type="text"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    required
                    placeholder="e.g., ORD-2024-001"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter the email used for your order"
                    className="w-full"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-[#1a4d2e] hover:bg-[#2d5a3e] text-white py-3"
                >
                  {loading ? (
                    'Searching...'
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Track Order
                    </>
                  )}
                </Button>
              </form>

              {error && (
                <div className="mt-4 p-4 bg-red-50 rounded-lg flex items-center gap-3 text-red-700">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <p className="text-center text-gray-500 text-sm mt-4">
                Can't find your order number? Check your order confirmation email.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Order Details */}
      {orderData && (
        <section className="pb-12 md:pb-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              {/* Order Status Card */}
              <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                  <div>
                    <p className="text-gray-600 text-sm">Order Number</p>
                    <p className="font-bold text-lg text-[#2d2d2d]">{orderData.orderNumber}</p>
                  </div>
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${getStatusColor(orderData.status)}`}>
                    {getStatusIcon(orderData.status)}
                    <span className="font-semibold capitalize">{orderData.status}</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-gray-600 text-sm">Order Date</p>
                    <p className="font-medium text-[#2d2d2d]">
                      {new Date(orderData.orderDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Estimated Delivery</p>
                    <p className="font-medium text-[#1a4d2e]">
                      {new Date(orderData.estimatedDelivery).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
                <h2 className="text-xl font-bold text-[#2d2d2d] mb-6 font-['Manrope']">
                  Shipping Timeline
                </h2>
                <div className="relative">
                  {orderData.timeline.map((step, index) => (
                    <div key={index} className="flex gap-4 pb-6 last:pb-0">
                      <div className="relative">
                        <div className={`w-4 h-4 rounded-full ${
                          step.completed ? 'bg-[#1a4d2e]' : 'bg-gray-200'
                        }`}></div>
                        {index < orderData.timeline.length - 1 && (
                          <div className={`absolute top-4 left-1.5 w-1 h-full ${
                            step.completed ? 'bg-[#1a4d2e]' : 'bg-gray-200'
                          }`}></div>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`font-semibold ${step.completed ? 'text-[#2d2d2d]' : 'text-gray-400'}`}>
                          {step.status}
                        </p>
                        {step.date && (
                          <p className="text-sm text-gray-500">
                            {step.date} at {step.time}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Info */}
              <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
                <h2 className="text-xl font-bold text-[#2d2d2d] mb-6 font-['Manrope']">
                  Shipping Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Truck className="w-5 h-5 text-[#1a4d2e] mt-0.5" />
                    <div>
                      <p className="font-medium text-[#2d2d2d]">{orderData.shipping.carrier}</p>
                      <p className="text-sm text-gray-600">Tracking: {orderData.shipping.trackingNumber}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1a4d2e] mt-0.5" />
                    <div>
                      <p className="font-medium text-[#2d2d2d]">Delivery Address</p>
                      <p className="text-sm text-gray-600">{orderData.shipping.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
                <h2 className="text-xl font-bold text-[#2d2d2d] mb-6 font-['Manrope']">
                  Order Items
                </h2>
                <div className="space-y-4">
                  {orderData.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b last:border-0">
                      <div>
                        <p className="font-medium text-[#2d2d2d]">{item.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-[#2d2d2d]">${item.price.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Help Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl font-bold text-[#2d2d2d] mb-4 font-['Manrope']">
            Need Help With Your Order?
          </h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Our customer support team is available to assist you with any questions about your order.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button className="bg-[#1a4d2e] hover:bg-[#2d5a3e]">
                Contact Support
              </Button>
            </Link>
            <Link to="/faq">
              <Button variant="outline" className="border-[#1a4d2e] text-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white">
                View FAQ
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TrackOrderPage;
