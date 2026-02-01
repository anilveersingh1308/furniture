import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PrivacyPage = () => {
  const lastUpdated = 'January 1, 2024';

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-[#1a4d2e] text-white py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 font-['Manrope']">
              Privacy Policy
            </h1>
            <p className="text-white/80">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-6 md:p-10">
            <div className="prose prose-lg max-w-none prose-headings:font-['Manrope'] prose-headings:text-[#2d2d2d]">
              
              <p className="lead">
                At ShopEmore, we are committed to protecting your privacy. This Privacy Policy explains how we collect, 
                use, disclose, and safeguard your information when you visit our website or make a purchase.
              </p>

              <h2>1. Information We Collect</h2>
              
              <h3>Personal Information</h3>
              <p>We may collect personally identifiable information, including but not limited to:</p>
              <ul>
                <li>Name and contact information (email, phone number, address)</li>
                <li>Payment information (credit card numbers, billing address)</li>
                <li>Account credentials (username, password)</li>
                <li>Order history and preferences</li>
                <li>Communication preferences</li>
              </ul>

              <h3>Automatically Collected Information</h3>
              <p>When you visit our website, we may automatically collect:</p>
              <ul>
                <li>Device information (browser type, operating system)</li>
                <li>IP address and location data</li>
                <li>Pages visited and time spent on our site</li>
                <li>Referring website information</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>

              <h2>2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Process and fulfill your orders</li>
                <li>Communicate with you about your orders and account</li>
                <li>Send promotional emails (with your consent)</li>
                <li>Improve our website and customer experience</li>
                <li>Prevent fraud and enhance security</li>
                <li>Comply with legal obligations</li>
                <li>Personalize your shopping experience</li>
              </ul>

              <h2>3. Information Sharing</h2>
              <p>We may share your information with:</p>
              <ul>
                <li><strong>Service Providers:</strong> Companies that help us operate our business (payment processors, shipping carriers, marketing services)</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              </ul>
              <p>We do not sell your personal information to third parties.</p>

              <h2>4. Cookies and Tracking</h2>
              <p>
                We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, 
                and personalize content. You can control cookie settings through your browser preferences.
              </p>
              <p>Types of cookies we use:</p>
              <ul>
                <li><strong>Essential Cookies:</strong> Required for basic site functionality</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
                <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
              </ul>

              <h2>5. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information, including:
              </p>
              <ul>
                <li>SSL encryption for data transmission</li>
                <li>Secure payment processing through PCI-compliant providers</li>
                <li>Regular security assessments and updates</li>
                <li>Limited access to personal information by employees</li>
              </ul>
              <p>
                However, no method of transmission over the Internet is 100% secure, and we cannot guarantee 
                absolute security.
              </p>

              <h2>6. Your Rights</h2>
              <p>Depending on your location, you may have the right to:</p>
              <ul>
                <li>Access your personal information</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
                <li>Data portability</li>
                <li>Withdraw consent</li>
              </ul>
              <p>
                To exercise these rights, please contact us at privacy@shopemore.com.
              </p>

              <h2>7. Children's Privacy</h2>
              <p>
                Our services are not intended for individuals under 18 years of age. We do not knowingly collect 
                personal information from children. If we learn that we have collected information from a child, 
                we will delete it promptly.
              </p>

              <h2>8. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy 
                practices of these external sites. We encourage you to read their privacy policies.
              </p>

              <h2>9. International Data Transfers</h2>
              <p>
                Your information may be transferred to and processed in countries other than your own. We ensure 
                appropriate safeguards are in place for such transfers.
              </p>

              <h2>10. Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes outlined in 
                this policy, unless a longer retention period is required by law.
              </p>

              <h2>11. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
                the new policy on this page and updating the "Last updated" date.
              </p>

              <h2>12. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <ul>
                <li>Email: privacy@shopemore.com</li>
                <li>Phone: +0123-456-789</li>
                <li>Address: 8502 Preston Rd. Inglewood, Maine 98380</li>
              </ul>

              <h2>13. California Privacy Rights</h2>
              <p>
                California residents have additional rights under the California Consumer Privacy Act (CCPA), 
                including the right to know what personal information we collect and the right to opt-out of 
                the sale of personal information.
              </p>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPage;
