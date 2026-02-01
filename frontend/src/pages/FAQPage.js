import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ChevronDown, Search, MessageCircle, Truck, CreditCard, RefreshCw, Shield, Package } from 'lucide-react';
import { Input } from '@/components/ui/input';

const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openItems, setOpenItems] = useState({});

  const categories = [
    { id: 'all', name: 'All Questions', icon: MessageCircle },
    { id: 'orders', name: 'Orders & Shipping', icon: Truck },
    { id: 'payments', name: 'Payments', icon: CreditCard },
    { id: 'returns', name: 'Returns & Refunds', icon: RefreshCw },
    { id: 'products', name: 'Products', icon: Package },
    { id: 'account', name: 'Account & Security', icon: Shield },
  ];

  const faqs = [
    {
      id: 1,
      category: 'orders',
      question: 'How can I track my order?',
      answer: 'You can track your order by logging into your account and navigating to "My Orders". Click on the order you want to track, and you\'ll see real-time shipping updates. You\'ll also receive email notifications at each stage of delivery.',
    },
    {
      id: 2,
      category: 'orders',
      question: 'What are the shipping options available?',
      answer: 'We offer Standard Shipping (5-7 business days), Express Shipping (2-3 business days), and White Glove Delivery (scheduled delivery with assembly) for furniture items. Shipping costs vary based on the delivery method and your location.',
    },
    {
      id: 3,
      category: 'orders',
      question: 'Do you ship internationally?',
      answer: 'Currently, we ship to the United States and Canada. We\'re working on expanding our international shipping options. Sign up for our newsletter to be notified when we start shipping to your country.',
    },
    {
      id: 4,
      category: 'payments',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, and Google Pay. For orders over $500, we also offer financing options through Affirm.',
    },
    {
      id: 5,
      category: 'payments',
      question: 'Is my payment information secure?',
      answer: 'Absolutely! We use industry-standard SSL encryption to protect your payment information. We are PCI DSS compliant and never store your full credit card details on our servers.',
    },
    {
      id: 6,
      category: 'payments',
      question: 'Can I pay in installments?',
      answer: 'Yes! Orders over $500 qualify for our Buy Now, Pay Later option through Affirm. You can split your purchase into 3, 6, or 12 monthly payments with competitive interest rates.',
    },
    {
      id: 7,
      category: 'returns',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day return policy for most items. Products must be in their original condition, unused, and in original packaging. Custom and personalized items are final sale. Contact our support team to initiate a return.',
    },
    {
      id: 8,
      category: 'returns',
      question: 'How do I return an item?',
      answer: 'To return an item, log into your account, go to "My Orders", select the order containing the item you wish to return, and click "Request Return". You\'ll receive a prepaid shipping label via email within 24 hours.',
    },
    {
      id: 9,
      category: 'returns',
      question: 'When will I receive my refund?',
      answer: 'Once we receive your returned item, we\'ll inspect it within 2-3 business days. If approved, your refund will be processed within 5-7 business days. Refunds are credited to the original payment method.',
    },
    {
      id: 10,
      category: 'products',
      question: 'How do I care for my furniture?',
      answer: 'Each product comes with specific care instructions. Generally, we recommend dusting regularly with a soft cloth, avoiding direct sunlight to prevent fading, and using coasters to prevent water marks. For upholstery, vacuum regularly and address spills immediately.',
    },
    {
      id: 11,
      category: 'products',
      question: 'Do your products come assembled?',
      answer: 'Assembly requirements vary by product. Smaller items typically arrive fully assembled. Larger furniture pieces may require some assembly, but we include clear instructions and all necessary hardware. White Glove Delivery includes professional assembly.',
    },
    {
      id: 12,
      category: 'products',
      question: 'Are your products eco-friendly?',
      answer: 'Sustainability is important to us. Many of our products are made from sustainably sourced materials, including FSC-certified wood. We\'re continuously working to expand our eco-friendly collection and reduce our environmental impact.',
    },
    {
      id: 13,
      category: 'account',
      question: 'How do I create an account?',
      answer: 'Click the "Sign Up" button in the header, enter your email address and create a password. You can also sign up during checkout. Having an account allows you to track orders, save favorites, and enjoy a faster checkout experience.',
    },
    {
      id: 14,
      category: 'account',
      question: 'I forgot my password. How do I reset it?',
      answer: 'Click "Forgot Password" on the login page and enter your email address. You\'ll receive a password reset link within a few minutes. The link expires after 24 hours for security purposes.',
    },
    {
      id: 15,
      category: 'account',
      question: 'How do I update my account information?',
      answer: 'Log into your account and navigate to "Account Settings". From there, you can update your personal information, change your password, manage addresses, and update payment methods.',
    },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (id) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-[#1a4d2e] text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-['Manrope']">
              Frequently Asked Questions
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8">
              Find answers to common questions about our products, shipping, and more
            </p>
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full bg-white text-gray-900"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#f5f5f5] to-transparent"></div>
      </section>

      {/* FAQ Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Categories Sidebar */}
            <aside className="lg:w-72 flex-shrink-0">
              <h3 className="font-bold text-lg mb-4 text-[#2d2d2d]">Categories</h3>
              <div className="bg-white rounded-xl p-2 shadow-sm">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-[#1a4d2e] text-white'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <category.icon className="w-5 h-5" />
                    {category.name}
                  </button>
                ))}
              </div>
            </aside>

            {/* FAQ List */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#2d2d2d] font-['Manrope']">
                  {selectedCategory === 'all' 
                    ? 'All Questions' 
                    : categories.find(c => c.id === selectedCategory)?.name}
                </h2>
                <span className="text-gray-600">{filteredFaqs.length} questions</span>
              </div>

              {filteredFaqs.length === 0 ? (
                <div className="bg-white rounded-xl p-12 text-center">
                  <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">No questions found matching your search.</p>
                  <p className="text-gray-500 text-sm">Try different keywords or browse by category.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredFaqs.map((faq) => (
                    <div 
                      key={faq.id}
                      className="bg-white rounded-xl shadow-sm overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(faq.id)}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-semibold text-[#2d2d2d] pr-4">{faq.question}</span>
                        <ChevronDown 
                          className={`w-5 h-5 text-gray-500 flex-shrink-0 transition-transform ${
                            openItems[faq.id] ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {openItems[faq.id] && (
                        <div className="px-5 pb-5">
                          <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-4 font-['Manrope']">
            Still Have Questions?
          </h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Can't find what you're looking for? Our customer support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#1a4d2e] text-white rounded-lg hover:bg-[#2d5a3e] transition-colors"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Contact Support
            </a>
            <a 
              href="tel:+01234567890"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#1a4d2e] text-[#1a4d2e] rounded-lg hover:bg-[#1a4d2e] hover:text-white transition-colors"
            >
              Call Us: +0123-456-789
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQPage;
