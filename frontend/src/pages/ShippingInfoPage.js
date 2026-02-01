import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Truck, Package, Clock, Globe, Shield, CheckCircle, 
  MapPin, Phone, Mail, AlertCircle, DollarSign, Calendar,
  ArrowRight, Home, Box, Zap
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const ShippingInfoPage = () => {
  const shippingMethods = [
    {
      id: 'standard',
      name: 'Standard Shipping',
      description: 'Reliable delivery for non-urgent orders',
      time: '5-7 Business Days',
      price: '$9.99',
      freeOver: '$100',
      icon: Truck,
      color: 'from-blue-500 to-blue-600',
      features: ['Package tracking', 'Signature on delivery', 'Insurance included']
    },
    {
      id: 'express',
      name: 'Express Shipping',
      description: 'Fast delivery for urgent needs',
      time: '2-3 Business Days',
      price: '$24.99',
      freeOver: '$300',
      icon: Zap,
      color: 'from-orange-500 to-orange-600',
      features: ['Priority handling', 'Real-time tracking', 'Expedited processing']
    },
    {
      id: 'white-glove',
      name: 'White Glove Delivery',
      description: 'Premium service with room placement & assembly',
      time: 'Scheduled Delivery',
      price: '$99.99',
      freeOver: '$1000',
      icon: Home,
      color: 'from-purple-500 to-purple-600',
      features: ['Room of choice delivery', 'Professional assembly', 'Packaging removal']
    }
  ];

  const deliveryZones = [
    { zone: 'Zone 1', areas: 'Continental US (Lower 48 States)', standardTime: '5-7 days', expressTime: '2-3 days' },
    { zone: 'Zone 2', areas: 'Alaska & Hawaii', standardTime: '7-10 days', expressTime: '4-5 days' },
    { zone: 'Zone 3', areas: 'Canada', standardTime: '7-14 days', expressTime: '5-7 days' },
    { zone: 'Zone 4', areas: 'Puerto Rico & US Territories', standardTime: '10-14 days', expressTime: '5-7 days' }
  ];

  const shippingFAQs = [
    {
      question: 'How do I track my order?',
      answer: 'Once your order ships, you\'ll receive an email with a tracking number. You can also log into your account and visit "My Orders" to see real-time tracking updates. For White Glove deliveries, you\'ll be contacted to schedule your delivery appointment.'
    },
    {
      question: 'Can I change my shipping address after placing an order?',
      answer: 'Address changes can be made within 24 hours of placing your order. Please contact our customer service team immediately. Once an order has been shipped, we cannot modify the delivery address.'
    },
    {
      question: 'What happens if I\'m not home during delivery?',
      answer: 'For Standard and Express shipping, the carrier will make up to 3 delivery attempts. After that, the package will be held at a local facility for pickup. For White Glove deliveries, you can reschedule your appointment at no extra charge.'
    },
    {
      question: 'Do you ship internationally?',
      answer: 'Currently, we ship to the United States and Canada. We\'re working on expanding our international shipping options. Sign up for our newsletter to be notified when we start shipping to your country.'
    },
    {
      question: 'What if my item arrives damaged?',
      answer: 'We take great care in packaging, but if your item arrives damaged, please contact us within 48 hours of delivery with photos of the damage. We\'ll arrange a replacement or full refund at no additional cost to you.'
    },
    {
      question: 'Can I schedule a specific delivery date?',
      answer: 'White Glove Delivery allows you to choose a specific delivery date that works for your schedule. For Standard and Express shipping, you\'ll receive an estimated delivery window, but exact dates cannot be guaranteed.'
    }
  ];

  const processingSteps = [
    { step: 1, title: 'Order Placed', description: 'Your order is confirmed and payment processed', icon: CheckCircle },
    { step: 2, title: 'Processing', description: 'Items are picked, quality checked, and packed', icon: Box },
    { step: 3, title: 'Shipped', description: 'Package handed to carrier with tracking number', icon: Truck },
    { step: 4, title: 'In Transit', description: 'Your order is on its way to the destination', icon: MapPin },
    { step: 5, title: 'Delivered', description: 'Package arrives at your doorstep', icon: Home }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1a4d2e] via-[#2d6b3f] to-[#1a4d2e] py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-[#f5a623] rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 md:px-6 relative">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm mb-6">
              <Truck className="w-4 h-4" />
              Fast & Reliable Delivery
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Shipping & Delivery
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              We offer flexible shipping options to get your furniture delivered safely and on time. 
              Free shipping on orders over $100!
            </p>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {[
              { icon: Truck, label: 'Free Shipping', value: 'Over $100' },
              { icon: Clock, label: 'Express Delivery', value: '2-3 Days' },
              { icon: Globe, label: 'Coverage', value: 'US & Canada' },
              { icon: Shield, label: 'Insurance', value: 'Included' }
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                <stat.icon className="w-6 h-6 text-[#f5a623] mx-auto mb-2" />
                <p className="text-white font-bold text-lg">{stat.value}</p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-[#1a4d2e] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#1a4d2e] font-medium">Shipping Info</span>
          </div>
        </div>
      </div>

      {/* Shipping Methods */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-4">
              Choose Your Shipping Method
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Select the delivery option that best fits your needs. All methods include tracking and insurance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {shippingMethods.map((method) => (
              <div 
                key={method.id}
                className="relative group bg-white rounded-2xl border-2 border-gray-100 hover:border-[#1a4d2e] transition-all duration-300 overflow-hidden hover:shadow-xl"
              >
                {method.id === 'express' && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#f5a623] text-white text-xs font-bold rounded-full">
                      POPULAR
                    </span>
                  </div>
                )}
                <div className={`h-2 bg-gradient-to-r ${method.color}`}></div>
                <div className="p-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${method.color} flex items-center justify-center mb-4`}>
                    <method.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#2d2d2d] mb-2">{method.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{method.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">Delivery Time:</span>
                      <span className="font-semibold text-[#2d2d2d]">{method.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">Starting at:</span>
                      <span className="font-bold text-[#1a4d2e] text-lg">{method.price}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">Free over:</span>
                      <span className="font-semibold text-[#f5a623]">{method.freeOver}</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-4 border-t">
                    {method.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Processing Timeline */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-4">
              Order Processing Journey
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From checkout to delivery, here's what happens with your order.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#1a4d2e] via-[#2d6b3f] to-[#1a4d2e] -translate-y-1/2 rounded-full"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {processingSteps.map((step, index) => (
                <div key={step.step} className="relative">
                  <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-shadow relative z-10">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#1a4d2e] to-[#2d6b3f] flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-xs text-[#f5a623] font-bold mb-1">STEP {step.step}</div>
                    <h3 className="font-bold text-[#2d2d2d] mb-2">{step.title}</h3>
                    <p className="text-gray-500 text-sm">{step.description}</p>
                  </div>
                  {index < processingSteps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 z-20">
                      <ArrowRight className="w-6 h-6 text-[#1a4d2e]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Zones Table */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-4">
              Delivery Zones & Timeframes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Estimated delivery times based on your location.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-[#1a4d2e] to-[#2d6b3f] text-white">
                    <th className="px-6 py-4 text-left font-semibold">Zone</th>
                    <th className="px-6 py-4 text-left font-semibold">Coverage Areas</th>
                    <th className="px-6 py-4 text-center font-semibold">Standard</th>
                    <th className="px-6 py-4 text-center font-semibold">Express</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveryZones.map((zone, index) => (
                    <tr key={zone.zone} className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-[#1a4d2e]/5 transition-colors`}>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1a4d2e]/10 text-[#1a4d2e] font-semibold text-sm">
                          {zone.zone}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{zone.areas}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1 text-gray-600">
                          <Clock className="w-4 h-4 text-blue-500" />
                          {zone.standardTime}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1 text-gray-600">
                          <Zap className="w-4 h-4 text-orange-500" />
                          {zone.expressTime}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 p-4 bg-[#f5a623]/10 rounded-xl border border-[#f5a623]/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#f5a623] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-[#2d2d2d]">Processing Time</p>
                <p className="text-sm text-gray-600">
                  Orders are typically processed within 1-2 business days. During peak seasons, processing may take an additional 1-2 days.
                  Custom and made-to-order items may require additional processing time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Shipping Banner */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-[#1a4d2e] via-[#2d6b3f] to-[#1a4d2e]">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-[#f5a623]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Free Shipping on Orders Over $100</h3>
                <p className="text-white/80">Shop more and save on delivery costs!</p>
              </div>
            </div>
            <Link to="/collections">
              <Button className="bg-white text-[#1a4d2e] hover:bg-white/90 px-8 py-6 text-lg rounded-full font-semibold">
                Shop Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Shipping FAQs */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">
              Got questions about shipping? Find your answers here.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {shippingFAQs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`faq-${index}`}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50 text-left">
                  <span className="font-semibold text-[#2d2d2d]">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-4">
                  Need Help With Shipping?
                </h2>
                <p className="text-gray-600 mb-6">
                  Our customer service team is here to assist you with any shipping-related questions or concerns.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1a4d2e]/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-[#1a4d2e]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Call Us</p>
                      <p className="font-semibold text-[#2d2d2d]">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1a4d2e]/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-[#1a4d2e]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email Us</p>
                      <p className="font-semibold text-[#2d2d2d]">shipping@furniture.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1a4d2e]/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-[#1a4d2e]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Support Hours</p>
                      <p className="font-semibold text-[#2d2d2d]">Mon-Fri: 9AM-6PM EST</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <Link to="/track-order">
                  <Button className="w-full bg-[#1a4d2e] hover:bg-[#143d24] text-white py-6 rounded-xl text-lg">
                    <Package className="w-5 h-5 mr-2" />
                    Track Your Order
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="w-full border-[#1a4d2e] text-[#1a4d2e] hover:bg-[#1a4d2e]/5 py-6 rounded-xl text-lg">
                    <Mail className="w-5 h-5 mr-2" />
                    Contact Support
                  </Button>
                </Link>
                <Link to="/faq">
                  <Button variant="ghost" className="w-full text-gray-600 hover:text-[#1a4d2e] hover:bg-gray-100 py-6 rounded-xl text-lg">
                    View All FAQs
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ShippingInfoPage;
