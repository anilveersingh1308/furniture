import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const TermsPage = () => {
  const lastUpdated = 'January 1, 2024';

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-[#1a4d2e] text-white py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 font-['Manrope']">
              Terms of Service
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
              
              <h2>1. Agreement to Terms</h2>
              <p>
                By accessing or using ShopEmore's website and services, you agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our services.
              </p>

              <h2>2. Use of Our Services</h2>
              <p>
                You must be at least 18 years old to use our services. By using our website, you represent that you 
                are at least 18 years of age and have the legal capacity to enter into a binding agreement.
              </p>
              <ul>
                <li>You agree to provide accurate and complete information when creating an account</li>
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You agree not to use our services for any illegal or unauthorized purpose</li>
                <li>You will not attempt to interfere with or disrupt our services</li>
              </ul>

              <h2>3. Products and Pricing</h2>
              <p>
                We strive to display accurate product information, including descriptions, images, and prices. However, 
                we do not warrant that product descriptions or other content is accurate, complete, or error-free.
              </p>
              <ul>
                <li>Prices are subject to change without notice</li>
                <li>We reserve the right to limit quantities of any products</li>
                <li>We may refuse or cancel any order at our discretion</li>
                <li>Colors and appearances may vary due to monitor settings</li>
              </ul>

              <h2>4. Orders and Payment</h2>
              <p>
                When you place an order, you offer to purchase the products at the prices indicated. We may accept 
                or decline your order at our discretion. Payment must be made at the time of purchase.
              </p>
              <ul>
                <li>All payments are processed securely through our payment partners</li>
                <li>You agree to pay all charges at the prices in effect when incurred</li>
                <li>You are responsible for any applicable taxes</li>
                <li>Order confirmation does not guarantee availability</li>
              </ul>

              <h2>5. Shipping and Delivery</h2>
              <p>
                We will make reasonable efforts to deliver products within the estimated timeframes. However, 
                delivery dates are not guaranteed and may be affected by factors beyond our control.
              </p>
              <ul>
                <li>Shipping costs are calculated at checkout</li>
                <li>Risk of loss passes to you upon delivery</li>
                <li>You are responsible for providing accurate shipping information</li>
                <li>Special handling may be required for large furniture items</li>
              </ul>

              <h2>6. Returns and Refunds</h2>
              <p>
                Please refer to our <Link to="/return-policy" className="text-[#1a4d2e] hover:underline">Return Policy</Link> for 
                detailed information about returns, exchanges, and refunds.
              </p>

              <h2>7. Intellectual Property</h2>
              <p>
                All content on our website, including text, graphics, logos, images, and software, is the property 
                of ShopEmore and is protected by intellectual property laws.
              </p>
              <ul>
                <li>You may not copy, reproduce, or distribute our content without permission</li>
                <li>Our trademarks may not be used without written consent</li>
                <li>User-generated content remains your property but grants us a license to use it</li>
              </ul>

              <h2>8. User Accounts</h2>
              <p>
                You are responsible for all activities that occur under your account. Please notify us immediately 
                of any unauthorized use of your account.
              </p>

              <h2>9. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, ShopEmore shall not be liable for any indirect, incidental, 
                special, consequential, or punitive damages arising from your use of our services.
              </p>

              <h2>10. Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless ShopEmore and its affiliates from any claims, damages, 
                or expenses arising from your violation of these terms or misuse of our services.
              </p>

              <h2>11. Governing Law</h2>
              <p>
                These terms shall be governed by and construed in accordance with the laws of the State of California, 
                without regard to its conflict of law provisions.
              </p>

              <h2>12. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon 
                posting. Your continued use of our services constitutes acceptance of the modified terms.
              </p>

              <h2>13. Contact Information</h2>
              <p>
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <ul>
                <li>Email: legal@shopemore.com</li>
                <li>Phone: +0123-456-789</li>
                <li>Address: 8502 Preston Rd. Inglewood, Maine 98380</li>
              </ul>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsPage;
