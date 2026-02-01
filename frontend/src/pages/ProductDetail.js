import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Heart, ShoppingBag, Star, Truck, Shield, RotateCcw, 
  ChevronRight, Minus, Plus, Check, Share2
} from 'lucide-react';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { toast } from 'sonner';
import Header from '../components/Header';
import Footer from '../components/Footer';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API}/products/${id}`);
        setProduct(response.data);
        
        // Fetch reviews
        const reviewsRes = await axios.get(`${API}/products/${id}/reviews`);
        setReviews(reviewsRes.data.reviews || []);
        
        // Fetch related products
        const relatedRes = await axios.get(`${API}/products?category=${response.data.category}&limit=4`);
        setRelatedProducts(relatedRes.data.filter(p => p.id !== id).slice(0, 4));
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Product not found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo(0, 0);
  }, [id, navigate]);

  const handleAddToCart = async () => {
    const success = await addToCart(product.id, quantity);
    if (success) {
      toast.success(`${product.name} added to cart!`);
    }
  };

  const handleToggleWishlist = async () => {
    await toggleWishlist(product.id);
    if (isInWishlist(product.id)) {
      toast.info(`${product.name} removed from wishlist`);
    } else {
      toast.success(`${product.name} added to wishlist!`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f5]">
        <Header />
        <div className="flex items-center justify-center py-32">
          <div className="w-12 h-12 border-4 border-[#1a4d2e] border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) return null;

  const images = product.images?.length > 0 ? product.images : [product.image];

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-3">
          <nav className="flex items-center text-sm text-[#666666]">
            <Link to="/" className="hover:text-[#1a4d2e]">Home</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link to={`/collections?category=${product.category}`} className="hover:text-[#1a4d2e]">
              {product.category}
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-[#2d2d2d] font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-sm">
                <img 
                  src={images[selectedImage]} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.discount > 0 && (
                  <Badge className="absolute top-4 left-4 bg-[#1a4d2e] text-white">
                    {product.discount}% OFF
                  </Badge>
                )}
              </div>
              
              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === idx 
                          ? 'border-[#1a4d2e] shadow-md' 
                          : 'border-transparent hover:border-gray-300'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <p className="text-[#1a4d2e] text-sm font-semibold uppercase tracking-wider mb-2">
                  {product.category}
                </p>
                <h1 className="font-['Manrope'] text-2xl md:text-3xl lg:text-4xl font-bold text-[#2d2d2d]">
                  {product.name}
                </h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-[#f5a623] fill-[#f5a623]' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="text-[#2d2d2d] font-semibold">{product.rating}</span>
                <span className="text-[#666666]">({product.review_count || 0} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl md:text-4xl font-bold text-[#2d2d2d]">
                  ${product.price.toFixed(2)}
                </span>
                {product.original_price > product.price && (
                  <span className="text-xl text-[#666666] line-through">
                    ${product.original_price.toFixed(2)}
                  </span>
                )}
                {product.discount > 0 && (
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Save ${(product.original_price - product.price).toFixed(2)}
                  </Badge>
                )}
              </div>

              {/* Description */}
              <p className="text-[#666666] leading-relaxed">
                {product.description}
              </p>

              {/* Product Details */}
              <div className="grid grid-cols-2 gap-4 py-4 border-t border-b">
                {product.material && (
                  <div>
                    <span className="text-[#666666] text-sm">Material</span>
                    <p className="font-medium text-[#2d2d2d]">{product.material}</p>
                  </div>
                )}
                {product.dimensions && (
                  <div>
                    <span className="text-[#666666] text-sm">Dimensions</span>
                    <p className="font-medium text-[#2d2d2d]">{product.dimensions}</p>
                  </div>
                )}
                {product.color && (
                  <div>
                    <span className="text-[#666666] text-sm">Color</span>
                    <p className="font-medium text-[#2d2d2d]">{product.color}</p>
                  </div>
                )}
                <div>
                  <span className="text-[#666666] text-sm">Availability</span>
                  <p className={`font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                  </p>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center border rounded-lg">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 font-semibold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-3 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <Button 
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 md:flex-none bg-[#1a4d2e] hover:bg-[#143d24] text-white px-8 py-6 rounded-full text-base font-semibold"
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>

                <Button
                  variant="outline"
                  onClick={handleToggleWishlist}
                  className={`p-3 rounded-full ${
                    isInWishlist(product.id) 
                      ? 'bg-red-50 border-red-200 text-red-500' 
                      : 'border-gray-300 hover:border-[#1a4d2e]'
                  }`}
                >
                  <Heart 
                    className="w-5 h-5" 
                    fill={isInWishlist(product.id) ? 'currentColor' : 'none'} 
                  />
                </Button>

                <Button variant="outline" className="p-3 rounded-full border-gray-300">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg">
                  <Truck className="w-8 h-8 text-[#1a4d2e]" />
                  <div>
                    <p className="font-semibold text-[#2d2d2d] text-sm">Free Shipping</p>
                    <p className="text-xs text-[#666666]">On orders over $100</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg">
                  <Shield className="w-8 h-8 text-[#1a4d2e]" />
                  <div>
                    <p className="font-semibold text-[#2d2d2d] text-sm">2 Year Warranty</p>
                    <p className="text-xs text-[#666666]">Full coverage</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg">
                  <RotateCcw className="w-8 h-8 text-[#1a4d2e]" />
                  <div>
                    <p className="font-semibold text-[#2d2d2d] text-sm">30-Day Returns</p>
                    <p className="text-xs text-[#666666]">Hassle-free</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Tabs defaultValue="features" className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
            </TabsList>
            
            <TabsContent value="features" className="space-y-4">
              {product.features?.length > 0 ? (
                <ul className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#1a4d2e] mt-0.5 flex-shrink-0" />
                      <span className="text-[#666666]">{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[#666666]">No features listed for this product.</p>
              )}
            </TabsContent>
            
            <TabsContent value="specifications">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.dimensions && (
                  <div className="flex justify-between py-3 border-b">
                    <span className="text-[#666666]">Dimensions</span>
                    <span className="font-medium text-[#2d2d2d]">{product.dimensions}</span>
                  </div>
                )}
                {product.material && (
                  <div className="flex justify-between py-3 border-b">
                    <span className="text-[#666666]">Material</span>
                    <span className="font-medium text-[#2d2d2d]">{product.material}</span>
                  </div>
                )}
                {product.color && (
                  <div className="flex justify-between py-3 border-b">
                    <span className="text-[#666666]">Color</span>
                    <span className="font-medium text-[#2d2d2d]">{product.color}</span>
                  </div>
                )}
                <div className="flex justify-between py-3 border-b">
                  <span className="text-[#666666]">Category</span>
                  <span className="font-medium text-[#2d2d2d]">{product.category}</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-[#666666]">Collection</span>
                  <span className="font-medium text-[#2d2d2d]">{product.collection || 'General'}</span>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="reviews">
              {reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b pb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-[#1a4d2e] flex items-center justify-center text-white font-semibold">
                          {review.user_name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-[#2d2d2d]">{review.user_name}</p>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-3 h-3 ${i < review.rating ? 'text-[#f5a623] fill-[#f5a623]' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                            {review.verified_purchase && (
                              <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                                Verified Purchase
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <h4 className="font-semibold text-[#2d2d2d] mt-3">{review.title}</h4>
                      <p className="text-[#666666] mt-1">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[#666666] text-center py-8">No reviews yet. Be the first to review this product!</p>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-8 md:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <h2 className="font-['Manrope'] text-2xl md:text-3xl font-bold text-[#2d2d2d] mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((item) => (
                <Link 
                  key={item.id} 
                  to={`/product/${item.id}`}
                  className="group bg-[#f5f5f5] rounded-xl overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-[#2d2d2d] line-clamp-1">{item.name}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-bold text-[#2d2d2d]">${item.price.toFixed(2)}</span>
                      {item.original_price > item.price && (
                        <span className="text-sm text-[#666666] line-through">
                          ${item.original_price.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default ProductDetail;
