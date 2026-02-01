import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText, Shield, CreditCard, Truck, Package, AlertCircle, Scale, ChevronRight } from 'lucide-react';

const TermsPage = () => {
  const lastUpdated = 'February 1, 2026';

  const sections = [
    { id: 'agreement', title: 'Agreement to Terms', icon: FileText },
    { id: 'use', title: 'Use of Services', icon: Shield },
    { id: 'products', title: 'Products & Pricing', icon: Package },
    { id: 'orders', title: 'Orders & Payment', icon: CreditCard },
    { id: 'shipping', title: 'Shipping & Delivery', icon: Truck },
    { id: 'returns', title: 'Returns & Refunds', icon: Package },
    { id: 'liability', title: 'Limitation of Liability', icon: AlertCircle },
    { id: 'governing', title: 'Governing Law', icon: Scale },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-600 hover:text-[#1a4d2e]">Home</Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-[#1a4d2e]">Terms of Service</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1a4d2e] via-[#1a4d2e] to-[#143d24] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-6">
              <FileText className="w-4 h-4" />
              Legal Agreement
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-['Manrope']">
              Terms of Service
            </h1>
            <p className="text-white/80 text-lg">
              Please read these terms carefully before using ShopEmore
            </p>
            <p className="text-white/60 mt-4 text-sm">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-4 md:py-6 bg-white border-b shadow-sm sticky top-14 md:top-16 lg:top-20 z-40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className="flex items-center gap-2 px-3 md:px-4 py-2 text-sm rounded-full bg-gray-100 hover:bg-[#1a4d2e] hover:text-white transition-all duration-200 hover:shadow-md"
              >
                <section.icon className="w-4 h-4" />
                <span className="hidden md:inline">{section.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 xl:px-12">
          <div className="w-full">
            {/* Important Notice */}
            <div className="bg-[#f5a623]/10 border border-[#f5a623]/30 rounded-xl p-6 mb-8">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-[#f5a623] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-[#2d2d2d] mb-2">Important Notice</h3>
                  <p className="text-gray-600 text-sm">
                    By accessing or using ShopEmore's website and services, you acknowledge that you have read, 
                    understood, and agree to be bound by these Terms of Service. If you do not agree with these terms, 
                    please do not use our services.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10 lg:p-12">
              <div className="prose prose-lg lg:prose-xl max-w-none prose-headings:font-['Manrope'] prose-headings:text-[#2d2d2d] prose-a:text-[#1a4d2e] prose-a:no-underline hover:prose-a:underline prose-p:leading-relaxed">
                
                <section id="agreement" className="scroll-mt-40 lg:scroll-mt-44">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <FileText className="w-6 h-6 text-[#1a4d2e]" />
                    1. Agreement to Terms
                  </h2>
                  <p>
                    Welcome to ShopEmore! These Terms of Service ("Terms") govern your access to and use of our website, 
                    mobile applications, and all related services (collectively, the "Services"). By using our Services, 
                    you agree to these Terms and our <Link to="/privacy">Privacy Policy</Link>.
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4 my-4">
                    <p className="text-sm text-gray-600 mb-0">
                      <strong>Effective Date:</strong> These Terms are effective as of {lastUpdated} and apply to all 
                      visitors, users, and others who access or use the Services.
                    </p>
                  </div>
                </section>

                <section id="use" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Shield className="w-6 h-6 text-[#1a4d2e]" />
                    2. Use of Our Services
                  </h2>
                  <p>
                    You must be at least 18 years old to use our services. By using our website, you represent and warrant 
                    that you are at least 18 years of age and have the legal capacity to enter into a binding agreement.
                  </p>
                  <h3>Account Responsibilities</h3>
                  <ul>
                    <li>Provide accurate, current, and complete information when creating an account</li>
                    <li>Maintain the security and confidentiality of your account credentials</li>
                    <li>Notify us immediately of any unauthorized use of your account</li>
                    <li>Accept responsibility for all activities under your account</li>
                  </ul>
                  <h3>Prohibited Activities</h3>
                  <ul>
                    <li>Using our services for any illegal or unauthorized purpose</li>
                    <li>Attempting to interfere with or disrupt our services or servers</li>
                    <li>Transmitting any viruses, malware, or harmful code</li>
                    <li>Collecting user information without consent</li>
                    <li>Engaging in fraudulent activities or misrepresentation</li>
                  </ul>
                </section>

                <section id="products" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Package className="w-6 h-6 text-[#1a4d2e]" />
                    3. Products and Pricing
                  </h2>
                  <p>
                    We strive to display accurate product information, including descriptions, dimensions, images, and prices. 
                    However, we do not warrant that product descriptions or other content is accurate, complete, or error-free.
                  </p>
                  <h3>Furniture-Specific Considerations</h3>
                  <ul>
                    <li><strong>Colors:</strong> Actual furniture colors may vary due to photographic lighting, monitor settings, and natural material variations</li>
                    <li><strong>Dimensions:</strong> Measurements are approximate; please allow for minor variations in handcrafted items</li>
                    <li><strong>Materials:</strong> Natural materials like wood may have unique grain patterns and textures</li>
                    <li><strong>Assembly:</strong> Some products require assembly; tools and instructions are provided</li>
                  </ul>
                  <h3>Pricing Terms</h3>
                  <ul>
                    <li>Prices are subject to change without prior notice</li>
                    <li>We reserve the right to limit quantities of any products</li>
                    <li>Promotional pricing may be time-limited and subject to conditions</li>
                    <li>Price errors will be corrected and customers notified</li>
                  </ul>
                </section>

                <section id="orders" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <CreditCard className="w-6 h-6 text-[#1a4d2e]" />
                    4. Orders and Payment
                  </h2>
                  <p>
                    When you place an order, you are making an offer to purchase products at the prices indicated. We may 
                    accept or decline your order at our discretion.
                  </p>
                  <h3>Order Processing</h3>
                  <ul>
                    <li>Order confirmation is sent upon successful payment processing</li>
                    <li>We may cancel orders due to pricing errors, fraud suspicion, or stock unavailability</li>
                    <li>Custom or made-to-order furniture may have extended processing times</li>
                    <li>Order modifications may be possible before production begins</li>
                  </ul>
                  <h3>Payment Terms</h3>
                  <ul>
                    <li>All payments are processed securely through our trusted payment partners</li>
                    <li>We accept major credit cards, PayPal, and financing options</li>
                    <li>You are responsible for any applicable sales taxes</li>
                    <li>Payment must be made in full before shipment unless financing is arranged</li>
                  </ul>
                </section>

                <section id="shipping" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Truck className="w-6 h-6 text-[#1a4d2e]" />
                    5. Shipping and Delivery
                  </h2>
                  <p>
                    We will make reasonable efforts to deliver products within estimated timeframes. However, delivery dates 
                    are not guaranteed and may be affected by factors beyond our control.
                  </p>
                  <h3>Furniture Delivery Special Terms</h3>
                  <ul>
                    <li>Large furniture items may require freight shipping with special handling</li>
                    <li>White Glove delivery includes in-room placement and packaging removal</li>
                    <li>Delivery appointments are scheduled in advance for large items</li>
                    <li>Someone 18+ must be present to accept furniture deliveries</li>
                  </ul>
                  <p>
                    For complete shipping information, please review our <Link to="/shipping-info">Shipping Information</Link> page.
                  </p>
                </section>

                <section id="returns" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Package className="w-6 h-6 text-[#1a4d2e]" />
                    6. Returns and Refunds
                  </h2>
                  <p>
                    We want you to love your furniture! If you're not completely satisfied, we offer returns on most items 
                    within 30 days of delivery.
                  </p>
                  <h3>Return Conditions</h3>
                  <ul>
                    <li>Items must be in original condition, unused, and with all tags attached</li>
                    <li>Custom or made-to-order items are generally non-returnable</li>
                    <li>Clearance items may be final sale</li>
                    <li>Return shipping costs may apply for non-defective returns</li>
                  </ul>
                  <p>
                    Please refer to our <Link to="/return-policy">Return Policy</Link> for detailed information about returns, 
                    exchanges, and refunds.
                  </p>
                </section>

                <section id="liability" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <AlertCircle className="w-6 h-6 text-[#1a4d2e]" />
                    7. Limitation of Liability
                  </h2>
                  <p>
                    To the fullest extent permitted by applicable law, ShopEmore shall not be liable for any indirect, 
                    incidental, special, consequential, or punitive damages, including but not limited to:
                  </p>
                  <ul>
                    <li>Loss of profits, data, use, goodwill, or other intangible losses</li>
                    <li>Damages resulting from unauthorized access to your account</li>
                    <li>Errors or inaccuracies in product descriptions or content</li>
                    <li>Personal injury or property damage arising from your use of our products</li>
                  </ul>
                  <div className="bg-gray-50 rounded-lg p-4 my-4">
                    <p className="text-sm text-gray-600 mb-0">
                      Our maximum liability to you shall not exceed the amount you paid for the specific product or service 
                      giving rise to the claim.
                    </p>
                  </div>
                </section>

                <section id="governing" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Scale className="w-6 h-6 text-[#1a4d2e]" />
                    8. Governing Law & Disputes
                  </h2>
                  <p>
                    These Terms shall be governed by and construed in accordance with the laws of the State of California, 
                    United States, without regard to its conflict of law provisions.
                  </p>
                  <h3>Dispute Resolution</h3>
                  <p>
                    Any disputes arising from these Terms or your use of our Services will be resolved through binding 
                    arbitration in accordance with the American Arbitration Association rules, except where prohibited by law.
                  </p>
                </section>

                <section className="mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    9. Changes to Terms
                  </h2>
                  <p>
                    We reserve the right to modify these Terms at any time. Material changes will be communicated via email 
                    or through prominent notice on our website. Your continued use of our Services after changes become 
                    effective constitutes acceptance of the modified Terms.
                  </p>
                </section>

                <section className="mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    10. Contact Information
                  </h2>
                  <p>
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="bg-[#1a4d2e]/5 rounded-lg p-6 mt-4">
                    <ul className="list-none pl-0 mb-0 space-y-2">
                      <li><strong>Email:</strong> legal@shopemore.com</li>
                      <li><strong>Phone:</strong> 1-800-SHOPEMORE (1-800-746-7366)</li>
                      <li><strong>Address:</strong> 8502 Preston Rd, Inglewood, Maine 98380</li>
                      <li><strong>Business Hours:</strong> Monday - Friday, 9AM - 6PM EST</li>
                    </ul>
                  </div>
                </section>

              </div>
            </div>

            {/* Related Links */}
            <div className="mt-10 lg:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              <Link 
                to="/privacy" 
                className="bg-white rounded-xl p-5 lg:p-6 shadow-sm hover:shadow-md transition-shadow group"
              >
                <Shield className="w-8 h-8 lg:w-10 lg:h-10 text-[#1a4d2e] mb-3" />
                <h3 className="font-semibold text-lg text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors">Privacy Policy</h3>
                <p className="text-sm lg:text-base text-gray-600 mt-2">Learn how we protect your data</p>
              </Link>
              <Link 
                to="/shipping-info" 
                className="bg-white rounded-xl p-5 lg:p-6 shadow-sm hover:shadow-md transition-shadow group"
              >
                <Truck className="w-8 h-8 lg:w-10 lg:h-10 text-[#1a4d2e] mb-3" />
                <h3 className="font-semibold text-lg text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors">Shipping Info</h3>
                <p className="text-sm lg:text-base text-gray-600 mt-2">Delivery options and policies</p>
              </Link>
              <Link 
                to="/return-policy" 
                className="bg-white rounded-xl p-5 lg:p-6 shadow-sm hover:shadow-md transition-shadow group sm:col-span-2 lg:col-span-1"
              >
                <Package className="w-8 h-8 lg:w-10 lg:h-10 text-[#1a4d2e] mb-3" />
                <h3 className="font-semibold text-lg text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors">Return Policy</h3>
                <p className="text-sm lg:text-base text-gray-600 mt-2">Returns, exchanges & refunds</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsPage;
