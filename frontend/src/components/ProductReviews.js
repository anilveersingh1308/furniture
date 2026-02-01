import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Star, CheckCircle2, AlertCircle, User, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ProductReviews = ({ productId }) => {
  const { isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({
    average_rating: 0,
    total_count: 0,
    rating_distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  });
  const [canReview, setCanReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  
  // Review form state
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');

  // Fetch reviews and check if user can review
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch reviews
        const reviewsRes = await axios.get(`${API}/products/${productId}/reviews`);
        setReviews(reviewsRes.data.reviews || []);
        setStats({
          average_rating: reviewsRes.data.average_rating || 0,
          total_count: reviewsRes.data.total_count || 0,
          rating_distribution: reviewsRes.data.rating_distribution || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
        });
        
        // Check if user can review (only if authenticated)
        if (isAuthenticated) {
          try {
            const canReviewRes = await axios.get(`${API}/products/${productId}/can-review`);
            setCanReview(canReviewRes.data);
          } catch (err) {
            setCanReview({ can_review: false, reason: 'error' });
          }
        } else {
          setCanReview({ can_review: false, reason: 'not_logged_in' });
        }
      } catch (error) {
        console.error('Error fetching reviews:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [productId, isAuthenticated]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!title.trim() || !comment.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    
    if (rating < 1 || rating > 5) {
      toast.error('Please select a rating');
      return;
    }

    try {
      setSubmitting(true);
      
      const response = await axios.post(`${API}/products/${productId}/reviews`, {
        product_id: productId,
        rating,
        title: title.trim(),
        comment: comment.trim()
      });
      
      // Add the new review to the list
      setReviews([response.data, ...reviews]);
      
      // Update stats
      const newCount = stats.total_count + 1;
      const newAverage = ((stats.average_rating * stats.total_count) + rating) / newCount;
      const newDistribution = { ...stats.rating_distribution };
      newDistribution[rating] = (newDistribution[rating] || 0) + 1;
      
      setStats({
        average_rating: Math.round(newAverage * 10) / 10,
        total_count: newCount,
        rating_distribution: newDistribution
      });
      
      // Reset form
      setTitle('');
      setComment('');
      setRating(5);
      setShowForm(false);
      setCanReview({ can_review: false, reason: 'already_reviewed' });
      
      toast.success('Thank you for your review!');
    } catch (error) {
      const message = error.response?.data?.detail || 'Failed to submit review';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getRatingLabel = (rating) => {
    const labels = {
      1: 'Poor',
      2: 'Fair',
      3: 'Good',
      4: 'Very Good',
      5: 'Excellent'
    };
    return labels[rating] || '';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-4 border-[#1a4d2e] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Reviews Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Average Rating */}
        <div className="text-center md:text-left">
          <div className="text-5xl font-bold text-[#2d2d2d]">
            {stats.average_rating > 0 ? stats.average_rating.toFixed(1) : '—'}
          </div>
          <div className="flex items-center justify-center md:justify-start gap-1 mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < Math.round(stats.average_rating)
                    ? 'text-[#f5a623] fill-[#f5a623]'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-[#666666] mt-1">
            Based on {stats.total_count} {stats.total_count === 1 ? 'review' : 'reviews'}
          </p>
        </div>

        {/* Rating Distribution */}
        <div className="md:col-span-2 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = stats.rating_distribution[star] || 0;
            const percentage = stats.total_count > 0 ? (count / stats.total_count) * 100 : 0;
            return (
              <div key={star} className="flex items-center gap-3">
                <span className="text-sm text-[#666666] w-12">{star} star</span>
                <div className="flex-1">
                  <Progress value={percentage} className="h-2" />
                </div>
                <span className="text-sm text-[#666666] w-8">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Write Review Section */}
      <div className="border-t pt-8">
        {!isAuthenticated ? (
          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="font-semibold text-[#2d2d2d] mb-2">Want to share your thoughts?</h3>
            <p className="text-[#666666] mb-4">Log in to write a review for this product</p>
            <Link to="/login">
              <Button className="bg-[#1a4d2e] hover:bg-[#143d24] text-white">
                Log In to Write a Review
              </Button>
            </Link>
          </div>
        ) : canReview?.can_review ? (
          <div>
            {!showForm ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="w-8 h-8 text-green-600 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#2d2d2d] mb-1">You purchased this product!</h3>
                    <p className="text-[#666666] text-sm mb-4">
                      Share your experience and help other customers make informed decisions.
                    </p>
                    <Button 
                      onClick={() => setShowForm(true)}
                      className="bg-[#1a4d2e] hover:bg-[#143d24] text-white"
                    >
                      Write a Review
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="bg-white border rounded-xl p-6 space-y-6">
                <div className="flex items-center gap-2 text-green-600 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Your review will be marked as a Verified Purchase</span>
                </div>

                {/* Star Rating */}
                <div>
                  <label className="block text-sm font-medium text-[#2d2d2d] mb-2">
                    Your Rating *
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-8 h-8 transition-colors ${
                              star <= (hoverRating || rating)
                                ? 'text-[#f5a623] fill-[#f5a623]'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-[#666666] ml-2">
                      {getRatingLabel(hoverRating || rating)}
                    </span>
                  </div>
                </div>

                {/* Review Title */}
                <div>
                  <label htmlFor="review-title" className="block text-sm font-medium text-[#2d2d2d] mb-2">
                    Review Title *
                  </label>
                  <Input
                    id="review-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Summarize your experience in a headline"
                    maxLength={100}
                    className="border-gray-300 focus:border-[#1a4d2e] focus:ring-[#1a4d2e]"
                  />
                </div>

                {/* Review Comment */}
                <div>
                  <label htmlFor="review-comment" className="block text-sm font-medium text-[#2d2d2d] mb-2">
                    Your Review *
                  </label>
                  <Textarea
                    id="review-comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="What did you like or dislike about this product? How was the quality? Would you recommend it?"
                    rows={5}
                    maxLength={2000}
                    className="border-gray-300 focus:border-[#1a4d2e] focus:ring-[#1a4d2e]"
                  />
                  <p className="text-xs text-[#666666] mt-1">{comment.length}/2000 characters</p>
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-3">
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="bg-[#1a4d2e] hover:bg-[#143d24] text-white"
                  >
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </div>
        ) : canReview?.reason === 'already_reviewed' ? (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-8 h-8 text-blue-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-[#2d2d2d] mb-1">Thank you for your review!</h3>
                <p className="text-[#666666] text-sm">
                  You've already shared your feedback for this product.
                </p>
              </div>
            </div>
          </div>
        ) : canReview?.reason === 'not_purchased' ? (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-8 h-8 text-amber-600 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-[#2d2d2d] mb-1">Purchase Required</h3>
                <p className="text-[#666666] text-sm">
                  Only customers who have purchased this product can write a review. 
                  This helps ensure authentic feedback for other shoppers.
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Reviews List */}
      <div className="border-t pt-8">
        <h3 className="font-semibold text-lg text-[#2d2d2d] mb-6">
          Customer Reviews ({stats.total_count})
        </h3>
        
        {reviews.length > 0 ? (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b pb-6 last:border-b-0">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-[#1a4d2e] flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
                    {review.user_name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  
                  {/* Review Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-semibold text-[#2d2d2d]">{review.user_name}</span>
                      {review.verified_purchase && (
                        <Badge className="bg-green-100 text-green-700 text-xs font-normal">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Verified Purchase
                        </Badge>
                      )}
                    </div>
                    
                    {/* Rating & Date */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'text-[#f5a623] fill-[#f5a623]'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-[#666666]">
                        {formatDate(review.created_at)}
                      </span>
                    </div>
                    
                    {/* Review Title & Comment */}
                    <h4 className="font-semibold text-[#2d2d2d] mb-2">{review.title}</h4>
                    <p className="text-[#666666] leading-relaxed">{review.comment}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <Star className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h4 className="font-semibold text-[#2d2d2d] mb-2">No Reviews Yet</h4>
            <p className="text-[#666666]">
              Be the first to share your experience with this product!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

ProductReviews.propTypes = {
  productId: PropTypes.string.isRequired
};

export default ProductReviews;
