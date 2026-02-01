import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const companyLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Collections', href: '/collections' }
  ];

  const customerLinks = [
    { name: 'My Account', href: '/account' },
    { name: 'Track Your Order', href: '/track-order' },
    { name: 'Wishlist', href: '/wishlist' },
    { name: 'FAQ', href: '/faq' }
  ];

  const infoLinks = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Shipping Info', href: '/shipping-info' }
  ];

  return (
    <footer id="footer" className="bg-[#1a4d2e] text-white" data-testid="footer">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-1.5 md:gap-2 mb-4 md:mb-6">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white flex items-center justify-center">
                <span className="text-[#1a4d2e] font-bold text-sm md:text-lg">F</span>
              </div>
              <span className="font-bold text-lg md:text-xl font-['Manrope']">Furniture.</span>
            </div>
            <p className="text-white/70 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex gap-2 md:gap-3">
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
                  className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label={typeof social.icon === 'string' ? social.icon : social.icon.name}
                >
                  {typeof social.icon === 'string' ? (
                    <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white/50"></div>
                  ) : (
                    <social.icon size={14} className="md:w-4 md:h-4" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-sm md:text-base lg:text-lg mb-3 md:mb-4 lg:mb-6">Company</h4>
            <ul className="space-y-2 md:space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-white/70 hover:text-white transition-colors text-xs md:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Services */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-sm md:text-base lg:text-lg mb-3 md:mb-4 lg:mb-6">Customer Services</h4>
            <ul className="space-y-2 md:space-y-3">
              {customerLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-white/70 hover:text-white transition-colors text-xs md:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Information */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-sm md:text-base lg:text-lg mb-3 md:mb-4 lg:mb-6">Our Information</h4>
            <ul className="space-y-2 md:space-y-3">
              {infoLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-white/70 hover:text-white transition-colors text-xs md:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-['Manrope'] font-semibold text-sm md:text-base lg:text-lg mb-3 md:mb-4 lg:mb-6">Contact Info</h4>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-2 md:gap-3">
                <Phone size={14} className="md:w-[18px] md:h-[18px] text-[#f5a623] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-xs md:text-sm">+0123-456-789</span>
              </li>
              <li className="flex items-start gap-2 md:gap-3">
                <Mail size={14} className="md:w-[18px] md:h-[18px] text-[#f5a623] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-xs md:text-sm">example@gmail.com</span>
              </li>
              <li className="flex items-start gap-2 md:gap-3">
                <MapPin size={14} className="md:w-[18px] md:h-[18px] text-[#f5a623] flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-xs md:text-sm">8502 Preston Rd. Inglewood, Maine 98380</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#f5a623] py-3 md:py-4">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-4 text-xs md:text-sm">
          <p className="text-white">
            Copyright © 2024 Furniture. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3 md:gap-4 text-white">
            <select className="bg-transparent border-none outline-none cursor-pointer text-xs md:text-sm">
              <option value="en" className="text-[#2d2d2d]">English</option>
              <option value="es" className="text-[#2d2d2d]">Español</option>
            </select>
            <span>|</span>
            <select className="bg-transparent border-none outline-none cursor-pointer text-xs md:text-sm">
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
