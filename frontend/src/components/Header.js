import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingCart, User, Menu, X, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, cartItems, cartTotal, removeFromCart, updateCartItem } = useCart();
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Shop', href: '#products' },
    { name: 'Product', href: '#categories' },
    { name: 'Contact Us', href: '#footer' },
    { name: 'About Us', href: '#testimonials' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#1a4d2e] text-white py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <Phone size={14} />
            <span>Call Us: +0123-456-789</span>
          </div>
          <div className="hidden md:block">
            <span>Sign up and GET 20% OFF for your first order. <a href="#newsletter" className="text-[#f5a623] underline hover:no-underline">Sign up now</a></span>
          </div>
          <div className="flex items-center gap-4">
            {['facebook', 'twitter', 'pinterest', 'instagram', 'youtube'].map((social) => (
              <a key={social} href={`#${social}`} className="hover:text-[#f5a623] transition-colors">
                <span className="sr-only">{social}</span>
                <div className="w-4 h-4 rounded-full bg-white/20 hover:bg-[#f5a623]"></div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur shadow-md' 
            : 'bg-white'
        }`}
        data-testid="main-header"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2" data-testid="logo">
              <div className="w-10 h-10 rounded-full bg-[#1a4d2e] flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="font-bold text-xl text-[#1a4d2e] font-['Manrope']">Furniture.</span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" data-testid="desktop-nav">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[#2d2d2d] hover:text-[#1a4d2e] font-medium transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1a4d2e] transition-all group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-4">
              <button 
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                data-testid="search-btn"
                aria-label="Search"
              >
                <Search size={20} className="text-[#2d2d2d]" />
              </button>
              
              <a 
                href="#wishlist" 
                className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                data-testid="wishlist-btn"
                aria-label="Wishlist"
              >
                <Heart size={20} className="text-[#2d2d2d]" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#f5a623] text-white text-xs rounded-full flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </a>
              
              {/* Cart Sheet */}
              <Sheet>
                <SheetTrigger asChild>
                  <button 
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                    data-testid="cart-btn"
                    aria-label="Cart"
                  >
                    <ShoppingCart size={20} className="text-[#2d2d2d]" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#1a4d2e] text-white text-xs rounded-full flex items-center justify-center font-medium">
                        {cartCount}
                      </span>
                    )}
                  </button>
                </SheetTrigger>
                <SheetContent className="w-full sm:max-w-md" data-testid="cart-sheet">
                  <SheetHeader>
                    <SheetTitle className="font-['Manrope'] text-xl">Shopping Cart ({cartCount})</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 flex flex-col h-[calc(100vh-180px)]">
                    {cartItems.length === 0 ? (
                      <div className="flex-1 flex items-center justify-center text-[#666666]">
                        <p>Your cart is empty</p>
                      </div>
                    ) : (
                      <>
                        <div className="flex-1 overflow-y-auto space-y-4">
                          {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg" data-testid={`cart-item-${item.product_id}`}>
                              <img 
                                src={item.product.image} 
                                alt={item.product.name}
                                className="w-20 h-20 object-cover rounded-lg"
                              />
                              <div className="flex-1">
                                <h4 className="font-medium text-[#2d2d2d]">{item.product.name}</h4>
                                <p className="text-[#1a4d2e] font-bold">${item.product.price.toFixed(2)}</p>
                                <div className="flex items-center gap-2 mt-2">
                                  <button 
                                    onClick={() => updateCartItem(item.id, item.quantity - 1)}
                                    className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                  >
                                    -
                                  </button>
                                  <span className="w-8 text-center">{item.quantity}</span>
                                  <button 
                                    onClick={() => updateCartItem(item.id, item.quantity + 1)}
                                    className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                              <button 
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-500 hover:text-red-700"
                                data-testid={`remove-cart-item-${item.product_id}`}
                              >
                                <X size={18} />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="border-t pt-4 mt-4">
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-lg font-medium">Total:</span>
                            <span className="text-xl font-bold text-[#1a4d2e]">${cartTotal.toFixed(2)}</span>
                          </div>
                          <Button className="w-full bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full py-6">
                            Checkout
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
              
              <button 
                className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden md:flex"
                data-testid="profile-btn"
                aria-label="Profile"
              >
                <User size={20} className="text-[#2d2d2d]" />
              </button>

              {/* Mobile Menu Button */}
              <button 
                className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="mobile-menu-btn"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="lg:hidden py-4 border-t" data-testid="mobile-nav">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block py-3 text-[#2d2d2d] hover:text-[#1a4d2e] font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
