import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Shield, Eye, Database, Cookie, Lock, UserCheck, Globe, Bell, ChevronRight, CheckCircle2, AlertTriangle } from 'lucide-react';

const PrivacyPage = () => {
  const lastUpdated = 'February 1, 2026';

  const sections = [
    { id: 'collect', title: 'Information We Collect', icon: Database },
    { id: 'use', title: 'How We Use It', icon: Eye },
    { id: 'sharing', title: 'Information Sharing', icon: Globe },
    { id: 'cookies', title: 'Cookies & Tracking', icon: Cookie },
    { id: 'security', title: 'Data Security', icon: Lock },
    { id: 'rights', title: 'Your Rights', icon: UserCheck },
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
            <span className="text-[#1a4d2e]">Privacy Policy</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1a4d2e] via-[#1a4d2e] to-[#143d24] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm mb-6">
              <Shield className="w-4 h-4" />
              Your Privacy Matters
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-['Manrope']">
              Privacy Policy
            </h1>
            <p className="text-white/80 text-lg">
              How we collect, use, and protect your personal information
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
            
            {/* Privacy Highlights */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-[#1a4d2e]">
                <Lock className="w-8 h-8 text-[#1a4d2e] mb-3" />
                <h3 className="font-semibold text-[#2d2d2d]">Secure Data</h3>
                <p className="text-sm text-gray-600 mt-1">256-bit SSL encryption protects all transactions</p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-[#f5a623]">
                <Eye className="w-8 h-8 text-[#f5a623] mb-3" />
                <h3 className="font-semibold text-[#2d2d2d]">No Data Sales</h3>
                <p className="text-sm text-gray-600 mt-1">We never sell your personal information to third parties</p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-[#2d6b3f]">
                <UserCheck className="w-8 h-8 text-[#2d6b3f] mb-3" />
                <h3 className="font-semibold text-[#2d2d2d]">Your Control</h3>
                <p className="text-sm text-gray-600 mt-1">Access, update, or delete your data anytime</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10 lg:p-12">
              <div className="prose prose-lg lg:prose-xl max-w-none prose-headings:font-['Manrope'] prose-headings:text-[#2d2d2d] prose-a:text-[#1a4d2e] prose-a:no-underline hover:prose-a:underline prose-p:leading-relaxed">
                
                {/* Introduction */}
                <p className="lead text-lg text-gray-700">
                  At ShopEmore, we are committed to protecting your privacy and ensuring the security of your personal 
                  information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                  when you visit our website, make a purchase, or interact with our services.
                </p>

                <section id="collect" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Database className="w-6 h-6 text-[#1a4d2e]" />
                    1. Information We Collect
                  </h2>
                  
                  <h3>Personal Information You Provide</h3>
                  <p>When you create an account, make a purchase, or contact us, we may collect:</p>
                  <ul>
                    <li><strong>Identity Information:</strong> Name, email address, phone number</li>
                    <li><strong>Billing Information:</strong> Credit card details, billing address (processed securely by our payment partners)</li>
                    <li><strong>Shipping Information:</strong> Delivery address, delivery instructions, contact preferences</li>
                    <li><strong>Account Information:</strong> Username, password, purchase history, wishlist items</li>
                    <li><strong>Communication Data:</strong> Customer service inquiries, feedback, reviews</li>
                  </ul>

                  <h3>Furniture-Specific Information</h3>
                  <p>To provide better service, we may also collect:</p>
                  <ul>
                    <li>Room dimensions and floor plans for design consultations</li>
                    <li>Style preferences and color choices</li>
                    <li>Photos of your spaces for virtual staging services</li>
                    <li>Delivery accessibility information (stairs, elevators, doorway measurements)</li>
                  </ul>

                  <h3>Automatically Collected Information</h3>
                  <div className="bg-gray-50 rounded-lg p-4 my-4">
                    <p className="text-sm text-gray-600 mb-2">When you visit our website, we automatically collect:</p>
                    <ul className="text-sm text-gray-600 mb-0">
                      <li>Device information (browser type, operating system, device type)</li>
                      <li>IP address and approximate location</li>
                      <li>Pages visited, time spent, and navigation paths</li>
                      <li>Referring website and search terms used</li>
                      <li>Product views and shopping cart activity</li>
                    </ul>
                  </div>
                </section>

                <section id="use" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Eye className="w-6 h-6 text-[#1a4d2e]" />
                    2. How We Use Your Information
                  </h2>
                  <p>We use your information to:</p>
                  
                  <div className="grid md:grid-cols-2 gap-4 my-6">
                    <div className="bg-[#1a4d2e]/5 rounded-lg p-4">
                      <h4 className="font-semibold text-[#1a4d2e] mb-2">Order Processing</h4>
                      <ul className="text-sm text-gray-600 list-none pl-0 mb-0 space-y-1">
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#1a4d2e] flex-shrink-0 mt-0.5" /> Process and fulfill your orders</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#1a4d2e] flex-shrink-0 mt-0.5" /> Arrange delivery and installation</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#1a4d2e] flex-shrink-0 mt-0.5" /> Send order confirmations and updates</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#1a4d2e] flex-shrink-0 mt-0.5" /> Handle returns and refunds</li>
                      </ul>
                    </div>
                    <div className="bg-[#f5a623]/10 rounded-lg p-4">
                      <h4 className="font-semibold text-[#f5a623] mb-2">Customer Experience</h4>
                      <ul className="text-sm text-gray-600 list-none pl-0 mb-0 space-y-1">
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#f5a623] flex-shrink-0 mt-0.5" /> Personalize your shopping experience</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#f5a623] flex-shrink-0 mt-0.5" /> Provide product recommendations</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#f5a623] flex-shrink-0 mt-0.5" /> Offer design consultations</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-[#f5a623] flex-shrink-0 mt-0.5" /> Respond to inquiries and support</li>
                      </ul>
                    </div>
                  </div>

                  <h3>Marketing Communications</h3>
                  <p>With your consent, we may send you:</p>
                  <ul>
                    <li>Promotional emails about new products and sales</li>
                    <li>Design inspiration and furniture care tips</li>
                    <li>Personalized offers based on your preferences</li>
                    <li>Survey invitations to improve our services</li>
                  </ul>
                  <p>You can opt out of marketing communications at any time.</p>
                </section>

                <section id="sharing" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Globe className="w-6 h-6 text-[#1a4d2e]" />
                    3. Information Sharing
                  </h2>
                  
                  {/* Important notice */}
                  <div className="bg-[#1a4d2e]/5 border border-[#1a4d2e]/20 rounded-xl p-5 mb-6">
                    <div className="flex items-start gap-3">
                      <Shield className="w-6 h-6 text-[#1a4d2e] flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-[#1a4d2e] mb-1">We do not sell your personal information.</p>
                        <p className="text-sm text-gray-600 mb-0">
                          Your data is never sold to third parties for marketing purposes.
                        </p>
                      </div>
                    </div>
                  </div>

                  <p>We may share your information with:</p>
                  <ul>
                    <li><strong>Service Providers:</strong> Payment processors (Stripe, PayPal), shipping carriers (FedEx, UPS), delivery partners, and customer service platforms</li>
                    <li><strong>White Glove Delivery Partners:</strong> Companies that provide furniture assembly and installation services</li>
                    <li><strong>Analytics Services:</strong> Tools that help us understand website usage and improve our services</li>
                    <li><strong>Legal Requirements:</strong> When required by law, court order, or to protect our rights</li>
                    <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                  </ul>
                </section>

                <section id="cookies" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Cookie className="w-6 h-6 text-[#1a4d2e]" />
                    4. Cookies and Tracking Technologies
                  </h2>
                  <p>
                    We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, 
                    and personalize content.
                  </p>
                  
                  <h3>Types of Cookies We Use</h3>
                  <div className="space-y-3 my-6">
                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-4">
                      <div className="w-3 h-3 rounded-full bg-[#1a4d2e] mt-1.5 flex-shrink-0"></div>
                      <div>
                        <strong className="text-[#2d2d2d]">Essential Cookies</strong>
                        <p className="text-sm text-gray-600 mb-0">Required for basic site functionality, shopping cart, and checkout process</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-4">
                      <div className="w-3 h-3 rounded-full bg-[#f5a623] mt-1.5 flex-shrink-0"></div>
                      <div>
                        <strong className="text-[#2d2d2d]">Analytics Cookies</strong>
                        <p className="text-sm text-gray-600 mb-0">Help us understand how visitors use our site to improve performance</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-4">
                      <div className="w-3 h-3 rounded-full bg-[#2d6b3f] mt-1.5 flex-shrink-0"></div>
                      <div>
                        <strong className="text-[#2d2d2d]">Preference Cookies</strong>
                        <p className="text-sm text-gray-600 mb-0">Remember your settings like language, currency, and recently viewed items</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-4">
                      <div className="w-3 h-3 rounded-full bg-gray-400 mt-1.5 flex-shrink-0"></div>
                      <div>
                        <strong className="text-[#2d2d2d]">Marketing Cookies</strong>
                        <p className="text-sm text-gray-600 mb-0">Used to deliver relevant advertisements (you can opt out)</p>
                      </div>
                    </div>
                  </div>
                  <p>
                    You can control cookie settings through your browser preferences. Note that disabling certain cookies 
                    may affect website functionality.
                  </p>
                </section>

                <section id="security" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Lock className="w-6 h-6 text-[#1a4d2e]" />
                    5. Data Security
                  </h2>
                  <p>
                    We implement industry-standard security measures to protect your personal information:
                  </p>
                  <ul>
                    <li><strong>Encryption:</strong> 256-bit SSL encryption for all data transmission</li>
                    <li><strong>Payment Security:</strong> PCI DSS compliant payment processing (we never store full card numbers)</li>
                    <li><strong>Access Controls:</strong> Limited employee access to personal information</li>
                    <li><strong>Regular Audits:</strong> Periodic security assessments and vulnerability testing</li>
                    <li><strong>Secure Infrastructure:</strong> Data stored in secure, monitored facilities</li>
                  </ul>
                  
                  <div className="bg-[#f5a623]/10 border border-[#f5a623]/30 rounded-lg p-4 my-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-[#f5a623] flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-gray-600 mb-0">
                        While we take extensive measures to protect your data, no method of transmission over the Internet 
                        is 100% secure. We encourage you to use strong passwords and keep your account information confidential.
                      </p>
                    </div>
                  </div>
                </section>

                <section id="rights" className="scroll-mt-40 lg:scroll-mt-44 mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <UserCheck className="w-6 h-6 text-[#1a4d2e]" />
                    6. Your Privacy Rights
                  </h2>
                  <p>Depending on your location, you may have the following rights:</p>
                  
                  <div className="grid md:grid-cols-2 gap-3 my-6">
                    {[
                      { id: 'access', title: 'Access', desc: 'Request a copy of your personal data' },
                      { id: 'correction', title: 'Correction', desc: 'Update or correct inaccurate information' },
                      { id: 'deletion', title: 'Deletion', desc: 'Request deletion of your personal data' },
                      { id: 'portability', title: 'Portability', desc: 'Receive your data in a portable format' },
                      { id: 'optout', title: 'Opt-Out', desc: 'Unsubscribe from marketing communications' },
                      { id: 'restrict', title: 'Restrict Processing', desc: 'Limit how we use your data' },
                    ].map((right) => (
                      <div key={right.id} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                        <CheckCircle2 className="w-5 h-5 text-[#1a4d2e] flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-[#2d2d2d]">{right.title}</strong>
                          <p className="text-sm text-gray-600 mb-0">{right.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <p>
                    To exercise these rights, please contact us at <a href="mailto:privacy@shopemore.com">privacy@shopemore.com</a> or 
                    through your account settings.
                  </p>
                </section>

                <section className="mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    7. Children's Privacy
                  </h2>
                  <p>
                    Our services are not intended for individuals under 18 years of age. We do not knowingly collect 
                    personal information from children. If we learn that we have collected information from a child 
                    under 18, we will delete it promptly.
                  </p>
                </section>

                <section className="mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    8. California Privacy Rights (CCPA)
                  </h2>
                  <p>
                    California residents have additional rights under the California Consumer Privacy Act:
                  </p>
                  <ul>
                    <li>Right to know what personal information we collect and how it's used</li>
                    <li>Right to delete personal information (with certain exceptions)</li>
                    <li>Right to opt-out of the sale of personal information</li>
                    <li>Right to non-discrimination for exercising your privacy rights</li>
                  </ul>
                  <p>
                    To submit a CCPA request, email us at <a href="mailto:privacy@shopemore.com">privacy@shopemore.com</a> with 
                    "CCPA Request" in the subject line.
                  </p>
                </section>

                <section className="mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    9. Changes to This Policy
                  </h2>
                  <p>
                    We may update this Privacy Policy from time to time. Material changes will be communicated via email 
                    or through a prominent notice on our website. We encourage you to review this policy periodically.
                  </p>
                </section>

                <section className="mt-12">
                  <h2 className="flex items-center gap-3 text-xl md:text-2xl border-b pb-4 mb-6">
                    <Bell className="w-6 h-6 text-[#1a4d2e]" />
                    10. Contact Us
                  </h2>
                  <p>
                    If you have questions about this Privacy Policy or want to exercise your privacy rights:
                  </p>
                  <div className="bg-[#1a4d2e]/5 rounded-lg p-6 mt-4">
                    <ul className="list-none pl-0 mb-0 space-y-2">
                      <li><strong>Privacy Team Email:</strong> privacy@shopemore.com</li>
                      <li><strong>Phone:</strong> 1-800-SHOPEMORE (1-800-746-7366)</li>
                      <li><strong>Mail:</strong> ShopEmore Privacy Team, 8502 Preston Rd, Inglewood, Maine 98380</li>
                      <li><strong>Response Time:</strong> We respond to privacy requests within 30 days</li>
                    </ul>
                  </div>
                </section>

              </div>
            </div>

            {/* Related Links */}
            <div className="mt-10 lg:mt-12 grid sm:grid-cols-2 gap-4 lg:gap-6">
              <Link 
                to="/terms" 
                className="bg-white rounded-xl p-5 lg:p-6 shadow-sm hover:shadow-md transition-shadow group"
              >
                <Shield className="w-8 h-8 lg:w-10 lg:h-10 text-[#1a4d2e] mb-3" />
                <h3 className="font-semibold text-lg text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors">Terms of Service</h3>
                <p className="text-sm lg:text-base text-gray-600 mt-2">Review our terms and conditions</p>
              </Link>
              <Link 
                to="/contact" 
                className="bg-white rounded-xl p-5 lg:p-6 shadow-sm hover:shadow-md transition-shadow group"
              >
                <Bell className="w-8 h-8 lg:w-10 lg:h-10 text-[#1a4d2e] mb-3" />
                <h3 className="font-semibold text-lg text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors">Contact Us</h3>
                <p className="text-sm lg:text-base text-gray-600 mt-2">Get in touch with our privacy team</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPage;
