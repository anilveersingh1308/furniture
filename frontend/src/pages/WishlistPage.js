import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (item) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1,
    });
    removeFromWishlist(item.id);
    toast.success('Added to cart!');
  };

  const handleAddAllToCart = () => {
    wishlistItems.forEach((item) => {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: 1,
      });
    });
    clearWishlist();
    toast.success('All items added to cart!');
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-[#1a4d2e] text-white py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 font-['Manrope']">
              My Wishlist
            </h1>
            <p className="text-white/80">
              {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
        </div>
      </section>

      {/* Wishlist Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          {wishlistItems.length === 0 ? (
            <div className="max-w-md mx-auto text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-[#2d2d2d] mb-4 font-['Manrope']">
                Your Wishlist is Empty
              </h2>
              <p className="text-gray-600 mb-6">
                Start adding items you love to your wishlist. Click the heart icon on any product to save it here.
              </p>
              <Link to="/collections">
                <Button className="bg-[#1a4d2e] hover:bg-[#2d5a3e]">
                  Explore Products
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          ) : (
            <>
              {/* Actions Bar */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
                <p className="text-gray-600">
                  Showing {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}
                </p>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    onClick={clearWishlist}
                    className="border-red-300 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear All
                  </Button>
                  <Button 
                    onClick={handleAddAllToCart}
                    className="bg-[#1a4d2e] hover:bg-[#2d5a3e]"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add All to Cart
                  </Button>
                </div>
              </div>

              {/* Wishlist Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {wishlistItems.map((item) => (
                  <div 
                    key={item.id}
                    className="bg-white rounded-xl shadow-sm overflow-hidden group"
                  >
                    <Link to={`/product/${item.id}`} className="block relative">
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={item.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop'}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      {item.originalPrice && item.originalPrice > item.price && (
                        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
                          SALE
                        </span>
                      )}
                    </Link>
                    <div className="p-4">
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-semibold text-[#2d2d2d] mb-1 hover:text-[#1a4d2e] transition-colors line-clamp-2">
                          {item.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-lg font-bold text-[#1a4d2e]">
                          ${item.price?.toLocaleString()}
                        </span>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <span className="text-sm text-gray-400 line-through">
                            ${item.originalPrice?.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          onClick={() => handleAddToCart(item)}
                          className="flex-1 bg-[#1a4d2e] hover:bg-[#2d5a3e] text-sm"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => {
                            removeFromWishlist(item.id);
                            toast.success('Removed from wishlist');
                          }}
                          className="border-gray-300 text-gray-600 hover:bg-red-50 hover:border-red-300 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping */}
              <div className="text-center mt-12">
                <Link to="/collections">
                  <Button variant="outline" className="border-[#1a4d2e] text-[#1a4d2e] hover:bg-[#1a4d2e] hover:text-white">
                    Continue Shopping
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WishlistPage;
