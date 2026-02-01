import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, Download, Package, Truck, CheckCircle, Clock, 
  MapPin, CreditCard, Phone, Mail, MessageSquare, RefreshCcw,
  Star, HelpCircle, FileText, Share2, Copy, AlertCircle,
  ChevronRight, ShoppingBag, Headphones, ThumbsUp, ThumbsDown
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const OrderDetailPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { addToCart } = useCart();
  
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false);
  const [showSupportDialog, setShowSupportDialog] = useState(false);
  const [showReturnDialog, setShowReturnDialog] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [supportType, setSupportType] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [returnReason, setReturnReason] = useState('');
  const [returnItems, setReturnItems] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      
      setIsLoading(true);
      try {
        const response = await axios.get(`${API}/orders/${orderId}`);
        setOrder(response.data);
      } catch (error) {
        console.error('Error fetching order:', error);
        toast.error('Failed to load order details');
        navigate('/account/orders');
      } finally {
        setIsLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchOrder();
    }
  }, [orderId, isAuthenticated, navigate]);

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      processing: 'bg-purple-100 text-purple-800',
      shipped: 'bg-indigo-100 text-indigo-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      refunded: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <Clock className="w-5 h-5" />;
      case 'confirmed': return <CheckCircle className="w-5 h-5" />;
      case 'processing': return <Package className="w-5 h-5" />;
      case 'shipped': return <Truck className="w-5 h-5" />;
      case 'delivered': return <CheckCircle className="w-5 h-5" />;
      default: return <Package className="w-5 h-5" />;
    }
  };

  // Generate and download invoice as PDF
  const handleDownloadInvoice = () => {
    if (!order) return;

    // Get billing address (use billing_address if available, otherwise use shipping_address)
    const billingAddr = order.billing_address || order.shipping_address;
    const shippingAddr = order.shipping_address;

    // Create invoice HTML content
    const invoiceContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice - ${order.order_number}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; line-height: 1.6; }
          .invoice { max-width: 800px; margin: 0 auto; padding: 40px; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 30px; border-bottom: 3px solid #1a4d2e; padding-bottom: 20px; }
          .company-info { max-width: 350px; }
          .logo { font-size: 28px; font-weight: bold; color: #1a4d2e; margin-bottom: 8px; }
          .logo span { color: #f5a623; }
          .company-details { font-size: 11px; color: #666; line-height: 1.5; }
          .company-details p { margin-bottom: 2px; }
          .company-details .highlight { color: #1a4d2e; font-weight: 600; }
          .invoice-title { text-align: right; }
          .invoice-title h1 { font-size: 32px; color: #1a4d2e; margin-bottom: 5px; }
          .invoice-title p { color: #666; font-size: 13px; }
          .invoice-title .invoice-no { font-size: 16px; font-weight: 600; color: #333; }
          .info-section { display: flex; justify-content: space-between; margin-bottom: 25px; gap: 20px; }
          .info-box { flex: 1; }
          .info-box h3 { font-size: 14px; color: #1a4d2e; text-transform: uppercase; margin-bottom: 10px; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
          .info-box p { font-size: 14px; color: #555; margin-bottom: 3px; }
          .address-section { display: flex; gap: 20px; margin-bottom: 25px; }
          .address-box { flex: 1; background: #f9f9f9; padding: 15px; border-radius: 8px; border-left: 4px solid #1a4d2e; }
          .address-box h3 { font-size: 12px; color: #1a4d2e; text-transform: uppercase; margin-bottom: 10px; font-weight: 700; letter-spacing: 0.5px; }
          .address-box p { font-size: 12px; color: #555; margin-bottom: 2px; }
          .address-box .name { font-weight: 600; color: #333; font-size: 13px; margin-bottom: 5px; }
          .address-box .contact { margin-top: 8px; padding-top: 8px; border-top: 1px dashed #ddd; }
          .items-table { width: 100%; border-collapse: collapse; margin-bottom: 25px; }
          .items-table th { background: #1a4d2e; color: white; padding: 12px; text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
          .items-table td { padding: 12px; border-bottom: 1px solid #eee; font-size: 13px; }
          .items-table tr:nth-child(even) { background: #f9f9f9; }
          .totals { width: 320px; margin-left: auto; background: #f9f9f9; padding: 15px; border-radius: 8px; }
          .totals-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e0e0e0; font-size: 13px; }
          .totals-row:last-child { border-bottom: none; }
          .totals-row.total { font-weight: bold; font-size: 16px; color: #1a4d2e; border-top: 2px solid #1a4d2e; border-bottom: none; padding-top: 12px; margin-top: 5px; }
          .footer { margin-top: 40px; text-align: center; padding-top: 20px; border-top: 2px solid #1a4d2e; }
          .footer p { color: #666; font-size: 11px; margin-bottom: 3px; }
          .footer .thanks { font-size: 14px; font-weight: 600; color: #1a4d2e; margin-bottom: 10px; }
          .status-badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: bold; text-transform: uppercase; }
          .status-delivered { background: #d4edda; color: #155724; }
          .status-pending { background: #fff3cd; color: #856404; }
          .status-shipped { background: #cce5ff; color: #004085; }
          .status-confirmed { background: #d1ecf1; color: #0c5460; }
          .status-processing { background: #e2d5f1; color: #563d7c; }
          .order-info { background: #fff; border: 1px solid #e0e0e0; border-radius: 8px; padding: 15px; margin-bottom: 25px; }
          .order-info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .order-info-item { display: flex; justify-content: space-between; }
          .order-info-item .label { color: #666; font-size: 12px; }
          .order-info-item .value { font-weight: 600; color: #333; font-size: 12px; }
          .terms { margin-top: 30px; padding: 15px; background: #f5f5f5; border-radius: 8px; font-size: 10px; color: #666; }
          .terms h4 { font-size: 11px; color: #333; margin-bottom: 8px; text-transform: uppercase; }
          .terms ul { margin-left: 15px; }
          .terms li { margin-bottom: 3px; }
          @media print { body { print-color-adjust: exact; -webkit-print-color-adjust: exact; } }
        </style>
      </head>
      <body>
        <div class="invoice">
          <!-- Header with Company Info -->
          <div class="header">
            <div class="company-info">
              <div class="logo">Shop<span>E</span>more</div>
              <div class="company-details">
                <p><strong>ShopEmore Furniture Pvt. Ltd.</strong></p>
                <p>123 Commerce Street, Suite 500</p>
                <p>New York, NY 10001, United States</p>
                <p class="highlight">GSTIN: 27AABCS1234F1ZG</p>
                <p>CIN: U52100MH2020PTC123456</p>
                <p>Phone: 1-800-SHOP-MORE (1-800-746-7667)</p>
                <p>Email: billing@shopemore.com</p>
                <p>Website: www.shopemore.com</p>
              </div>
            </div>
            <div class="invoice-title">
              <h1>TAX INVOICE</h1>
              <p class="invoice-no">#${order.order_number}</p>
              <p>Invoice Date: ${new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p>Due Date: ${new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>

          <!-- Order Information -->
          <div class="order-info">
            <div class="order-info-grid">
              <div class="order-info-item">
                <span class="label">Order Number:</span>
                <span class="value">${order.order_number}</span>
              </div>
              <div class="order-info-item">
                <span class="label">Order Date:</span>
                <span class="value">${new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
              </div>
              <div class="order-info-item">
                <span class="label">Payment Method:</span>
                <span class="value">${order.payment_method?.replace('_', ' ').toUpperCase() || 'Card'}</span>
              </div>
              <div class="order-info-item">
                <span class="label">Payment Status:</span>
                <span class="value" style="color: #28a745;">PAID</span>
              </div>
              <div class="order-info-item">
                <span class="label">Order Status:</span>
                <span class="value"><span class="status-badge status-${order.status}">${order.status.toUpperCase()}</span></span>
              </div>
              <div class="order-info-item">
                <span class="label">Delivery Method:</span>
                <span class="value">Standard Shipping</span>
              </div>
            </div>
          </div>

          <!-- Billing & Shipping Addresses -->
          <div class="address-section">
            <div class="address-box">
              <h3>Bill To</h3>
              <p class="name">${billingAddr?.first_name || ''} ${billingAddr?.last_name || ''}</p>
              <p>${billingAddr?.address_line1 || ''}</p>
              ${billingAddr?.address_line2 ? `<p>${billingAddr.address_line2}</p>` : ''}
              <p>${billingAddr?.city || ''}, ${billingAddr?.state || ''} ${billingAddr?.zip_code || ''}</p>
              <p>${billingAddr?.country || ''}</p>
              <div class="contact">
                ${billingAddr?.phone ? `<p>Phone: ${billingAddr.phone}</p>` : ''}
                ${billingAddr?.email ? `<p>Email: ${billingAddr.email}</p>` : ''}
              </div>
            </div>
            <div class="address-box">
              <h3>Ship To</h3>
              <p class="name">${shippingAddr?.first_name || ''} ${shippingAddr?.last_name || ''}</p>
              <p>${shippingAddr?.address_line1 || ''}</p>
              ${shippingAddr?.address_line2 ? `<p>${shippingAddr.address_line2}</p>` : ''}
              <p>${shippingAddr?.city || ''}, ${shippingAddr?.state || ''} ${shippingAddr?.zip_code || ''}</p>
              <p>${shippingAddr?.country || ''}</p>
              <div class="contact">
                ${shippingAddr?.phone ? `<p>Phone: ${shippingAddr.phone}</p>` : ''}
              </div>
            </div>
          </div>

          <table class="items-table">
            <thead>
              <tr>
                <th style="width: 10%">#</th>
                <th style="width: 40%">Item Description</th>
                <th style="text-align: center; width: 15%">Qty</th>
                <th style="text-align: right; width: 15%">Unit Price</th>
                <th style="text-align: right; width: 20%">Total</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map((item, index) => `
                <tr>
                  <td>${index + 1}</td>
                  <td>${item.product_name}</td>
                  <td style="text-align: center;">${item.quantity}</td>
                  <td style="text-align: right;">$${item.price.toFixed(2)}</td>
                  <td style="text-align: right;">$${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="totals">
            <div class="totals-row">
              <span>Subtotal</span>
              <span>$${(order.subtotal || order.total).toFixed(2)}</span>
            </div>
            <div class="totals-row">
              <span>Shipping & Handling</span>
              <span>${order.shipping_cost === 0 ? 'FREE' : `$${(order.shipping_cost || 0).toFixed(2)}`}</span>
            </div>
            ${order.tax ? `
            <div class="totals-row">
              <span>Tax (GST)</span>
              <span>$${order.tax.toFixed(2)}</span>
            </div>
            ` : ''}
            ${order.discount && order.discount > 0 ? `
            <div class="totals-row" style="color: #28a745;">
              <span>Discount</span>
              <span>-$${order.discount.toFixed(2)}</span>
            </div>
            ` : ''}
            <div class="totals-row total">
              <span>Grand Total</span>
              <span>$${order.total.toFixed(2)}</span>
            </div>
          </div>

          <!-- Terms & Conditions -->
          <div class="terms">
            <h4>Terms & Conditions</h4>
            <ul>
              <li>All prices are in USD and inclusive of applicable taxes unless stated otherwise.</li>
              <li>Returns accepted within 30 days of delivery in original condition with tags attached.</li>
              <li>Warranty claims are subject to manufacturer's terms and conditions.</li>
              <li>For any queries, contact our customer support at support@shopemore.com</li>
            </ul>
          </div>

          <div class="footer">
            <p class="thanks">Thank you for shopping with ShopEmore!</p>
            <p><strong>ShopEmore Furniture Pvt. Ltd.</strong></p>
            <p>Customer Support: 1-800-SHOP-MORE | Email: support@shopemore.com</p>
            <p>Website: www.shopemore.com | Working Hours: Mon-Sat, 9AM-8PM EST</p>
            <p style="margin-top: 10px; font-size: 10px; color: #999;">This is a computer-generated invoice and does not require a physical signature.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Create blob and download
    const blob = new Blob([invoiceContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    // Open in new window for printing
    const printWindow = window.open(url, '_blank');
    if (printWindow) {
      printWindow.onload = () => {
        printWindow.print();
      };
    }
    
    toast.success('Invoice opened for download/print');
  };

  const handleCopyOrderNumber = () => {
    navigator.clipboard.writeText(order.order_number);
    toast.success('Order number copied to clipboard');
  };

  const handleReorder = async () => {
    try {
      for (const item of order.items) {
        await addToCart(item.product_id, item.quantity);
      }
      toast.success('Items added to cart');
      navigate('/cart');
    } catch (error) {
      toast.error('Failed to add items to cart');
    }
  };

  const handleSubmitFeedback = async () => {
    if (feedbackRating === 0) {
      toast.error('Please select a rating');
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Thank you for your feedback!');
      setShowFeedbackDialog(false);
      setFeedbackRating(0);
      setFeedbackComment('');
    } catch (error) {
      toast.error('Failed to submit feedback');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitSupport = async () => {
    if (!supportType || !supportMessage.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Support request submitted. We\'ll get back to you soon!');
      setShowSupportDialog(false);
      setSupportType('');
      setSupportMessage('');
    } catch (error) {
      toast.error('Failed to submit support request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitReturn = async () => {
    if (!returnReason || returnItems.length === 0) {
      toast.error('Please select items and reason for return');
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Return request submitted. Check your email for instructions.');
      setShowReturnDialog(false);
      setReturnReason('');
      setReturnItems([]);
    } catch (error) {
      toast.error('Failed to submit return request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShareOrder = () => {
    if (navigator.share) {
      navigator.share({
        title: `Order ${order.order_number}`,
        text: `Check out my order from ShopEmore - Order #${order.order_number}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Order link copied to clipboard');
    }
  };

  const toggleReturnItem = (itemId) => {
    setReturnItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  if (isLoading || authLoading) {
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

  if (!order) {
    return (
      <div className="min-h-screen bg-[#f5f5f5]">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <AlertCircle className="w-16 h-16 mx-auto text-red-500 mb-4" />
          <h1 className="text-2xl font-bold text-[#2d2d2d] mb-2">Order Not Found</h1>
          <p className="text-[#666666] mb-6">We couldn't find the order you're looking for.</p>
          <Button onClick={() => navigate('/account/orders')} className="bg-[#1a4d2e] text-white">
            View All Orders
          </Button>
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
            <Link to="/account/orders" className="hover:text-[#1a4d2e]">Orders</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-[#2d2d2d] font-medium">#{order.order_number}</span>
          </nav>
        </div>
      </div>

      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Back Button & Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <Button
                variant="ghost"
                onClick={() => navigate('/account/orders')}
                className="text-[#666666] mb-2 -ml-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Orders
              </Button>
              <h1 className="font-['Manrope'] text-2xl md:text-3xl font-bold text-[#2d2d2d]">
                Order Details
              </h1>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={handleDownloadInvoice}
                className="bg-[#1a4d2e] hover:bg-[#143d24] text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Invoice
              </Button>
              <Button
                variant="outline"
                onClick={handleShareOrder}
                className="border-[#1a4d2e] text-[#1a4d2e]"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Status Card */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm text-[#666666]">Order Number</p>
                      <button onClick={handleCopyOrderNumber} className="text-[#1a4d2e] hover:text-[#143d24]">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="font-bold text-[#2d2d2d] text-lg">#{order.order_number}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#666666] mb-1">Order Date</p>
                    <p className="font-medium text-[#2d2d2d]">
                      {new Date(order.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  {getStatusIcon(order.status)}
                  <div className="flex-1">
                    <p className="text-sm text-[#666666]">Order Status</p>
                    <Badge className={`mt-1 ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </div>
                  {order.status === 'shipped' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate('/track-order')}
                      className="text-[#1a4d2e] border-[#1a4d2e]"
                    >
                      Track Order
                    </Button>
                  )}
                </div>

                {/* Order Timeline */}
                <div className="mt-6">
                  <h3 className="font-semibold text-[#2d2d2d] mb-4">Order Timeline</h3>
                  <div className="space-y-4">
                    {[
                      { status: 'confirmed', label: 'Order Confirmed', date: order.created_at },
                      { status: 'processing', label: 'Processing', date: order.status !== 'pending' ? order.created_at : null },
                      { status: 'shipped', label: 'Shipped', date: order.shipped_at },
                      { status: 'delivered', label: 'Delivered', date: order.delivered_at }
                    ].map((step, idx) => {
                      const isCompleted = ['confirmed', 'processing', 'shipped', 'delivered'].indexOf(order.status) >= idx;
                      return (
                        <div key={step.status} className="flex items-start gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            isCompleted ? 'bg-[#1a4d2e] text-white' : 'bg-gray-200 text-gray-500'
                          }`}>
                            {isCompleted ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                          </div>
                          <div className="flex-1">
                            <p className={`font-medium ${isCompleted ? 'text-[#2d2d2d]' : 'text-[#999]'}`}>
                              {step.label}
                            </p>
                            {step.date && isCompleted && (
                              <p className="text-sm text-[#666666]">
                                {new Date(step.date).toLocaleString()}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-[#2d2d2d] mb-4">Items Ordered ({order.items.length})</h3>
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                      <img 
                        src={item.product_image} 
                        alt={item.product_name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <Link 
                          to={`/product/${item.product_id}`}
                          className="font-medium text-[#2d2d2d] hover:text-[#1a4d2e] transition-colors"
                        >
                          {item.product_name}
                        </Link>
                        <p className="text-sm text-[#666666] mt-1">Quantity: {item.quantity}</p>
                        <p className="text-[#1a4d2e] font-semibold mt-2">
                          ${(item.price * item.quantity).toFixed(2)}
                          <span className="text-sm text-[#666666] font-normal ml-2">
                            (${item.price.toFixed(2)} each)
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping & Billing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Shipping Address */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-5 h-5 text-[#1a4d2e]" />
                    <h3 className="font-semibold text-[#2d2d2d]">Shipping Address</h3>
                  </div>
                  {order.shipping_address && (
                    <div className="text-[#666666]">
                      <p className="font-medium text-[#2d2d2d]">
                        {order.shipping_address.first_name} {order.shipping_address.last_name}
                      </p>
                      <p>{order.shipping_address.address_line1}</p>
                      {order.shipping_address.address_line2 && (
                        <p>{order.shipping_address.address_line2}</p>
                      )}
                      <p>
                        {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zip_code}
                      </p>
                      <p>{order.shipping_address.country}</p>
                      {order.shipping_address.phone && (
                        <p className="mt-2 flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {order.shipping_address.phone}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Payment Method */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <CreditCard className="w-5 h-5 text-[#1a4d2e]" />
                    <h3 className="font-semibold text-[#2d2d2d]">Payment Method</h3>
                  </div>
                  <p className="text-[#666666] capitalize">
                    {order.payment_method?.replace('_', ' ') || 'Credit Card'}
                  </p>
                  <p className="text-sm text-[#666666] mt-2">
                    Payment Status: <span className="text-green-600 font-medium">Paid</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Order Summary */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-[#2d2d2d] mb-4">Order Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-[#666666]">
                    <span>Subtotal</span>
                    <span>${(order.subtotal || order.total).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#666666]">
                    <span>Shipping</span>
                    <span>{order.shipping_cost === 0 ? 'FREE' : `$${(order.shipping_cost || 0).toFixed(2)}`}</span>
                  </div>
                  {order.tax !== undefined && (
                    <div className="flex justify-between text-[#666666]">
                      <span>Tax</span>
                      <span>${order.tax.toFixed(2)}</span>
                    </div>
                  )}
                  {order.discount !== undefined && order.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${order.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg text-[#2d2d2d] pt-3 border-t">
                    <span>Total</span>
                    <span className="text-[#1a4d2e]">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-[#2d2d2d] mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                    onClick={handleReorder}
                  >
                    <ShoppingBag className="w-4 h-4 mr-3" />
                    Reorder Items
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                    onClick={() => navigate('/track-order')}
                  >
                    <Truck className="w-4 h-4 mr-3" />
                    Track Shipment
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                    onClick={() => setShowFeedbackDialog(true)}
                  >
                    <Star className="w-4 h-4 mr-3" />
                    Leave Feedback
                  </Button>
                  {order.status === 'delivered' && (
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left"
                      onClick={() => setShowReturnDialog(true)}
                    >
                      <RefreshCcw className="w-4 h-4 mr-3" />
                      Request Return
                    </Button>
                  )}
                </div>
              </div>

              {/* Support Options */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-[#2d2d2d] mb-4">Need Help?</h3>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                    onClick={() => setShowSupportDialog(true)}
                  >
                    <Headphones className="w-4 h-4 mr-3" />
                    Contact Support
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                    onClick={() => navigate('/faq')}
                  >
                    <HelpCircle className="w-4 h-4 mr-3" />
                    FAQs
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                    onClick={() => navigate('/shipping-info')}
                  >
                    <FileText className="w-4 h-4 mr-3" />
                    Shipping Policy
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                    onClick={() => navigate('/contact')}
                  >
                    <Mail className="w-4 h-4 mr-3" />
                    Email Us
                  </Button>
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-[#1a4d2e] rounded-xl p-6 text-white">
                <h3 className="font-semibold mb-4">Customer Service</h3>
                <div className="space-y-3 text-white/90">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    1-800-SHOP-MORE
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    support@shopemore.com
                  </p>
                  <p className="text-sm text-white/70 mt-4">
                    Available Mon-Fri, 9AM-6PM EST
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback Dialog */}
      <Dialog open={showFeedbackDialog} onOpenChange={setShowFeedbackDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Rate Your Experience</DialogTitle>
            <DialogDescription>
              How was your experience with this order?
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            {/* Star Rating */}
            <div>
              <p className="text-sm text-[#666666] mb-2">Overall Rating</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    onClick={() => setFeedbackRating(star)}
                    className={`w-10 h-10 rounded-full transition-colors ${
                      star <= feedbackRating 
                        ? 'bg-yellow-400 text-white' 
                        : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                    }`}
                  >
                    <Star className="w-5 h-5 mx-auto" fill={star <= feedbackRating ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Feedback */}
            <div>
              <p className="text-sm text-[#666666] mb-2">Quick Feedback</p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className={feedbackComment.includes('Fast delivery') ? 'bg-[#1a4d2e]/10 border-[#1a4d2e]' : ''}
                  onClick={() => setFeedbackComment(prev => prev.includes('Fast delivery') ? prev.replace('Fast delivery. ', '') : `Fast delivery. ${prev}`)}
                >
                  <ThumbsUp className="w-4 h-4 mr-1" /> Fast delivery
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className={feedbackComment.includes('Great quality') ? 'bg-[#1a4d2e]/10 border-[#1a4d2e]' : ''}
                  onClick={() => setFeedbackComment(prev => prev.includes('Great quality') ? prev.replace('Great quality. ', '') : `Great quality. ${prev}`)}
                >
                  <ThumbsUp className="w-4 h-4 mr-1" /> Great quality
                </Button>
              </div>
            </div>

            {/* Comment */}
            <div>
              <p className="text-sm text-[#666666] mb-2">Additional Comments</p>
              <Textarea
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
                placeholder="Tell us more about your experience..."
                rows={3}
              />
            </div>

            <Button
              onClick={handleSubmitFeedback}
              disabled={isSubmitting}
              className="w-full bg-[#1a4d2e] hover:bg-[#143d24] text-white"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Support Dialog */}
      <Dialog open={showSupportDialog} onOpenChange={setShowSupportDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Contact Support</DialogTitle>
            <DialogDescription>
              How can we help you with order #{order.order_number}?
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <div>
              <p className="text-sm text-[#666666] mb-2">Issue Type</p>
              <Select value={supportType} onValueChange={setSupportType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an issue type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="delivery">Delivery Issue</SelectItem>
                  <SelectItem value="product">Product Issue</SelectItem>
                  <SelectItem value="payment">Payment Issue</SelectItem>
                  <SelectItem value="cancel">Cancel Order</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <p className="text-sm text-[#666666] mb-2">Describe your issue</p>
              <Textarea
                value={supportMessage}
                onChange={(e) => setSupportMessage(e.target.value)}
                placeholder="Please provide details about your issue..."
                rows={4}
              />
            </div>

            <Button
              onClick={handleSubmitSupport}
              disabled={isSubmitting}
              className="w-full bg-[#1a4d2e] hover:bg-[#143d24] text-white"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Return Dialog */}
      <Dialog open={showReturnDialog} onOpenChange={setShowReturnDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Request Return</DialogTitle>
            <DialogDescription>
              Select items you want to return from order #{order.order_number}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <div>
              <p className="text-sm text-[#666666] mb-2">Select Items to Return</p>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {order.items.map((item, idx) => (
                  <label
                    key={idx}
                    className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                      returnItems.includes(idx) ? 'border-[#1a4d2e] bg-[#1a4d2e]/5' : 'hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={returnItems.includes(idx)}
                      onChange={() => toggleReturnItem(idx)}
                      className="w-4 h-4 text-[#1a4d2e] border-gray-300 rounded focus:ring-[#1a4d2e]"
                    />
                    <img src={item.product_image} alt="" className="w-12 h-12 object-cover rounded" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#2d2d2d]">{item.product_name}</p>
                      <p className="text-xs text-[#666666]">Qty: {item.quantity}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-[#666666] mb-2">Reason for Return</p>
              <Select value={returnReason} onValueChange={setReturnReason}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wrong_item">Received wrong item</SelectItem>
                  <SelectItem value="damaged">Item arrived damaged</SelectItem>
                  <SelectItem value="not_as_described">Not as described</SelectItem>
                  <SelectItem value="changed_mind">Changed my mind</SelectItem>
                  <SelectItem value="quality">Quality not as expected</SelectItem>
                  <SelectItem value="other">Other reason</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-yellow-800">
                <AlertCircle className="w-4 h-4 inline mr-2" />
                Returns must be initiated within 30 days of delivery. Items must be unused and in original packaging.
              </p>
            </div>

            <Button
              onClick={handleSubmitReturn}
              disabled={isSubmitting}
              className="w-full bg-[#1a4d2e] hover:bg-[#143d24] text-white"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Return Request'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default OrderDetailPage;
