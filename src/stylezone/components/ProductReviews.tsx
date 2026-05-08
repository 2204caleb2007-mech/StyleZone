
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { products } from '../data/products';

interface Review {
    id: number;
    user: string;
    rating: number;
    comment: string;
    date: string;
}

interface ProductReviewsProps {
    productId: number;
}

export function ProductReviews({ productId }: ProductReviewsProps) {
    const { user, isAuthenticated } = useAuth();
    const [reviews, setReviews] = useState<Review[]>([]);
    const [newRating, setNewRating] = useState(0);
    const [newComment, setNewComment] = useState('');
    const [hoverRating, setHoverRating] = useState(0);

    useEffect(() => {
        // Find static reviews from product data
        const productData = products.find(p => p.id === productId);
        const staticReviews = productData?.reviews?.map((r, idx) => ({ ...r, id: -(idx + 1) })) || [];

        // Generate generic fallback reviews if absolutely none exist
        const fallbackReviews = staticReviews.length === 0 ? [
            { id: -101, user: "Verified Buyer", rating: 5, comment: "High quality material and excellent design. Exceeded my expectations!", date: new Date().toISOString() },
            { id: -102, user: "Style Enthusiast", rating: 4, comment: "Great addition to my collection. Comfortable and looks exactly like the photos.", date: new Date().toISOString() }
        ] : [];

        // Load reviews from localStorage
        const storedReviews = JSON.parse(localStorage.getItem(`reviews_${productId}`) || '[]');
        setReviews([...storedReviews, ...staticReviews, ...fallbackReviews]);
    }, [productId]);

    const handleSubmitReview = () => {
        if (newRating === 0) return alert("Please select a rating");
        if (!newComment.trim()) return alert("Please write a comment");

        const review: Review = {
            id: Date.now(),
            user: user?.email?.split('@')[0] || 'Anonymous',
            rating: newRating,
            comment: newComment,
            date: new Date().toISOString()
        };

        const updatedReviews = [review, ...reviews];
        setReviews(updatedReviews);
        localStorage.setItem(`reviews_${productId}`, JSON.stringify(updatedReviews));
        setNewRating(0);
        setNewComment('');
    };

    return (
        <div className="mt-16 border-t border-gray-100 pt-10">
            <h2 className="text-2xl font-black uppercase tracking-tighter text-gray-900 mb-8">Customer Reviews</h2>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Review Form */}
                <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 h-fit">
                    <h3 className="text-lg font-black text-gray-900 mb-4">Write a Review</h3>
                    {!isAuthenticated ? (
                        <p className="text-gray-500">Please login to write a review.</p>
                    ) : (
                        <div className="space-y-4">
                            <div className="flex gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                        onClick={() => setNewRating(star)}
                                        className="transition-transform hover:scale-110 focus:outline-none"
                                    >
                                        <Star
                                            size={24}
                                            className={`${(hoverRating || newRating) >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                        />
                                    </button>
                                ))}
                            </div>
                            <Textarea
                                placeholder="Share your thoughts about this product..."
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                className="bg-white border-0 focus:ring-2 focus:ring-primary/20 min-h-[120px]"
                            />
                            <Button onClick={handleSubmitReview} className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-xl py-6">
                                Post Review
                            </Button>
                        </div>
                    )}
                </div>

                {/* Reviews List */}
                <div className="space-y-6">
                    {reviews.length === 0 ? (
                        <div className="text-center py-10 text-gray-400 font-bold">No reviews yet. Be the first!</div>
                    ) : (
                        reviews.map((review) => (
                            <div key={review.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                            {review.user.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{review.user}</p>
                                            <p className="text-xs text-gray-400">{new Date(review.date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
