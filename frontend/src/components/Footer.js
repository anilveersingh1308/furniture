import React from 'react';
import { Facebook, Twitter, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const companyLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'Career', href: '#career' }
  ];

  const customerLinks = [
    { name: 'My Account', href: '#account' },
    { name: 'Track Your Order', href: '#track' },
    { name: 'Return', href: '#return' },
    { name: 'FAQ', href: '#faq' }
  ];

  const infoLinks = [
    { name: 'Privacy', href: '#privacy' },
    { name: 'User Terms & Condition', href: '#terms' },
    { name: 'Return Policy', href: '#return-policy' }
  ];

  return (
    <footer id="footer" className="bg-[#1a4d2e] text-white" data-testid="footer">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <span className="text-[#1a4d2e] font-bold text-lg">F</span>
              </div>
              <span className="font-bold text-xl font-['Manrope']">Furniture.</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: '#facebook' },
                { icon: Twitter, href: '#twitter' },
                { icon: 'pinterest', href: '#pinterest' },
                { icon: 'instagram', href: '#instagram' },
                { icon: Youtube, href: '#youtube' }
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label={typeof social.icon === 'string' ? social.icon : social.icon.name}
                >
                  {typeof social.icon === 'string' ? (
                    <div className="w-4 h-4 rounded-full bg-white/50"></div>
                  ) : (
                    <social.icon size={16} />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Services */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-lg mb-6">Customer Services</h4>
            <ul className="space-y-3">
              {customerLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Information */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-lg mb-6">Our Information</h4>
            <ul className="space-y-3">
              {infoLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-[#f5a623] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">+0123-456-789</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-[#f5a623] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">example@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#f5a623] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">8502 Preston Rd. Inglewood, Maine 98380</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#f5a623] py-4">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-white">
            Copyright © 2024 Furniture. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-white">
            <select className="bg-transparent border-none outline-none cursor-pointer">
              <option value="en" className="text-[#2d2d2d]">English</option>
              <option value="es" className="text-[#2d2d2d]">Español</option>
            </select>
            <span>|</span>
            <select className="bg-transparent border-none outline-none cursor-pointer">
              <option value="usd" className="text-[#2d2d2d]">USD</option>
              <option value="eur" className="text-[#2d2d2d]">EUR</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
