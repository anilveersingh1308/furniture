import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User, Menu, X, Phone, LogIn, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import SearchOverlay from './SearchOverlay';

const Header = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount, cartItems, cartTotal, removeFromCart, updateCartItem } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/collections' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Top Bar */}
      <div className="bg-[#1a4d2e] text-white py-1.5 md:py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-xs md:text-sm">
          <div className="flex items-center gap-1.5 md:gap-2">
            <Phone size={12} className="md:w-3.5 md:h-3.5" />
            <span className="hidden sm:inline">Call Us: +0123-456-789</span>
            <span className="sm:hidden">+0123-456-789</span>
          </div>
          <div className="hidden lg:block">
            {isAuthenticated ? (
              <span>Welcome back, <span className="text-[#f5a623]">{user?.first_name}!</span></span>
            ) : (
              <span>Sign up and GET 20% OFF for your first order. <Link to="/register" className="text-[#f5a623] underline hover:no-underline">Sign up now</Link></span>
            )}
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            {['facebook', 'twitter', 'pinterest', 'instagram', 'youtube'].map((social) => (
              <a key={social} href={`#${social}`} className="hover:text-[#f5a623] transition-colors">
                <span className="sr-only">{social}</span>
                <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-white/20 hover:bg-[#f5a623]"></div>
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
          <div className="flex items-center justify-between h-14 md:h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1.5 md:gap-2" data-testid="logo">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#1a4d2e] flex items-center justify-center">
                <span className="text-white font-bold text-sm md:text-lg">F</span>
              </div>
              <span className="font-bold text-lg md:text-xl text-[#1a4d2e] font-['Manrope']">Furniture.</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8" data-testid="desktop-nav">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-[#2d2d2d] hover:text-[#1a4d2e] font-medium transition-colors relative group text-sm xl:text-base"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1a4d2e] transition-all group-hover:w-full"></span>
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-2 md:gap-3 lg:gap-4">
              {/* Search Button */}
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-1.5 md:p-2 hover:bg-gray-100 rounded-full transition-colors group"
                data-testid="search-btn"
                aria-label="Search"
              >
                <Search size={18} className="md:w-5 md:h-5 text-[#2d2d2d] group-hover:text-[#1a4d2e] transition-colors" />
              </button>
              
              <Link 
                to="/account/wishlist" 
                className="p-1.5 md:p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                data-testid="wishlist-btn"
                aria-label="Wishlist"
              >
                <Heart size={18} className="md:w-5 md:h-5 text-[#2d2d2d]" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 md:-top-1 md:-right-1 w-4 h-4 md:w-5 md:h-5 bg-[#f5a623] text-white text-[10px] md:text-xs rounded-full flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              
              {/* Cart Sheet */}
              <Sheet>
                <SheetTrigger asChild>
                  <button 
                    className="p-1.5 md:p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                    data-testid="cart-btn"
                    aria-label="Cart"
                  >
                    <ShoppingCart size={18} className="md:w-5 md:h-5 text-[#2d2d2d]" />
                    {cartCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 md:-top-1 md:-right-1 w-4 h-4 md:w-5 md:h-5 bg-[#1a4d2e] text-white text-[10px] md:text-xs rounded-full flex items-center justify-center font-medium">
                        {cartCount}
                      </span>
                    )}
                  </button>
                </SheetTrigger>
                <SheetContent className="w-full sm:max-w-md" data-testid="cart-sheet">
                  <SheetHeader>
                    <SheetTitle className="font-['Manrope'] text-lg md:text-xl">Shopping Cart ({cartCount})</SheetTitle>
                  </SheetHeader>
                  <div className="mt-4 md:mt-6 flex flex-col h-[calc(100vh-180px)]">
                    {cartItems.length === 0 ? (
                      <div className="flex-1 flex items-center justify-center text-[#666666]">
                        <p>Your cart is empty</p>
                      </div>
                    ) : (
                      <>
                        <div className="flex-1 overflow-y-auto space-y-3 md:space-y-4">
                          {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-3 md:gap-4 p-3 md:p-4 bg-gray-50 rounded-lg" data-testid={`cart-item-${item.product_id}`}>
                              <img 
                                src={item.product.image} 
                                alt={item.product.name}
                                className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-lg"
                              />
                              <div className="flex-1">
                                <h4 className="font-medium text-[#2d2d2d] text-sm md:text-base">{item.product.name}</h4>
                                <p className="text-[#1a4d2e] font-bold text-sm md:text-base">${item.product.price.toFixed(2)}</p>
                                <div className="flex items-center gap-2 mt-1.5 md:mt-2">
                                  <button 
                                    onClick={() => updateCartItem(item.id, item.quantity - 1)}
                                    className="w-5 h-5 md:w-6 md:h-6 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-sm"
                                  >
                                    -
                                  </button>
                                  <span className="w-6 md:w-8 text-center text-sm">{item.quantity}</span>
                                  <button 
                                    onClick={() => updateCartItem(item.id, item.quantity + 1)}
                                    className="w-5 h-5 md:w-6 md:h-6 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-sm"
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
                                <X size={16} className="md:w-[18px] md:h-[18px]" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="border-t pt-3 md:pt-4 mt-3 md:mt-4">
                          <div className="flex justify-between items-center mb-3 md:mb-4">
                            <span className="text-base md:text-lg font-medium">Total:</span>
                            <span className="text-lg md:text-xl font-bold text-[#1a4d2e]">${cartTotal.toFixed(2)}</span>
                          </div>
                          <div className="space-y-2">
                            <Link to="/cart">
                              <Button variant="outline" className="w-full border-[#1a4d2e] text-[#1a4d2e] rounded-full py-5 md:py-6 text-sm md:text-base">
                                View Cart
                              </Button>
                            </Link>
                            <Link to="/checkout">
                              <Button className="w-full bg-[#1a4d2e] hover:bg-[#143d24] text-white rounded-full py-5 md:py-6 text-sm md:text-base mt-2">
                                Checkout
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
              
              {/* User Profile Dropdown */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button 
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden md:flex items-center gap-2"
                      data-testid="profile-btn"
                      aria-label="Profile"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#1a4d2e] flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {user?.first_name?.charAt(0)}{user?.last_name?.charAt(0)}
                        </span>
                      </div>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-3 py-2 border-b">
                      <p className="font-medium text-[#2d2d2d]">{user?.first_name} {user?.last_name}</p>
                      <p className="text-sm text-[#666666]">{user?.email}</p>
                    </div>
                    <DropdownMenuItem asChild>
                      <Link to="/account" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        My Account
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/account/orders" className="cursor-pointer">
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        My Orders
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/account/wishlist" className="cursor-pointer">
                        <Heart className="mr-2 h-4 w-4" />
                        Wishlist
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link 
                  to="/login"
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden md:flex items-center gap-2"
                  data-testid="login-btn"
                >
                  <LogIn size={20} className="text-[#2d2d2d]" />
                  <span className="text-sm font-medium text-[#2d2d2d] hidden lg:inline">Sign In</span>
                </Link>
              )}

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
              {/* Mobile Search */}
              <button
                onClick={() => {
                  setIsSearchOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 py-3 text-[#1a4d2e] font-semibold transition-colors bg-[#1a4d2e]/5 rounded-xl px-3 mb-3 w-full"
              >
                <Search size={18} />
                Search Products
              </button>
              
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block py-3 text-[#2d2d2d] hover:text-[#1a4d2e] font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="border-t mt-4 pt-4">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/account"
                      className="block py-3 text-[#2d2d2d] hover:text-[#1a4d2e] font-medium transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      My Account
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="block py-3 text-red-600 font-medium transition-colors w-full text-left"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="block py-3 text-[#2d2d2d] hover:text-[#1a4d2e] font-medium transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      className="block py-3 text-[#1a4d2e] font-semibold transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
