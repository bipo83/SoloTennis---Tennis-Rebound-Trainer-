import React from 'react';
import type { AliExpressReview } from '../types';

const aliExpressReviewsData: AliExpressReview[] = [
    {
        id: 1,
        name: 'J***n P.',
        country: '🇺🇸',
        rating: 5,
        date: '2023-10-15',
        reviewText: "Excellent trainer! The base is heavy enough when filled with water, and the cord is very strong. My son has been using it every day after school. Great product for the price.",
        productImage: 'https://images.unsplash.com/photo-1551822368-bee295a6f0b4?q=80&w=1740&auto=format&fit=crop',
    },
    {
        id: 2,
        name: 'M***a L.',
        country: '🇧🇷',
        rating: 5,
        date: '2023-10-22',
        reviewText: "Arrived very fast in Brazil. Good quality, just like the description. My tennis has improved a lot. I recommend the seller and the product. Very happy with my purchase.",
        productImage: 'https://images.unsplash.com/photo-1626302299839-a035f5835b30?q=80&w=1858&auto=format&fit=crop',
    },
    {
        id: 3,
        name: 'A***i K.',
        country: '🇷🇺',
        rating: 4,
        date: '2023-09-30',
        reviewText: "Good trainer. The ball returns well. Sometimes the cord gets a little twisted after a lot of hits, but it's easy to fix. Overall a very useful tool for practice.",
    },
    {
        id: 4,
        name: 'T***s S.',
        country: '🇩🇪',
        rating: 5,
        date: '2023-10-18',
        reviewText: "Perfect for my small garden. I can practice my swing without worrying about breaking a window! The quality is very good. I filled the base with sand for extra stability.",
        productImage: 'https://images.unsplash.com/photo-1595152772274-21c60b5d5c07?q=80&w=1740&auto=format&fit=crop',
    }
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    return (
        <div className="flex items-center">
            {[...Array(5)].map((_, index) => {
                const starClass = index < rating ? 'text-yellow-400' : 'text-gray-300';
                return (
                    <svg key={index} className={`w-5 h-5 fill-current ${starClass}`} viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                );
            })}
        </div>
    );
};


const AliExpressReviews: React.FC = () => {
    return (
        <section id="aliexpress-reviews" className="py-20 bg-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Global Reviews</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Trusted by Players Worldwide
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                        See what our customers on AliExpress are saying about the SoloTennis trainer.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
                    {aliExpressReviewsData.map((review) => (
                        <div key={review.id} className="bg-white p-6 rounded-lg shadow-lg flex flex-col sm:flex-row gap-6">
                           {review.productImage && (
                                <div className="flex-shrink-0 sm:w-1/3">
                                    <img 
                                        src={review.productImage} 
                                        alt="Customer product photo" 
                                        className="w-full h-40 sm:h-full object-cover rounded-md"
                                    />
                                </div>
                           )}
                           <div className="flex-grow">
                                <div className="flex items-center justify-between">
                                    <StarRating rating={review.rating} />
                                    <span className="text-sm text-gray-400">{review.date}</span>
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-2xl">{review.country}</span>
                                    <p className="font-bold text-gray-800">{review.name}</p>
                                </div>
                                <p className="text-gray-600 mt-4 italic">"{review.reviewText}"</p>
                           </div>
                        </div>
                    ))}
                </div>
                 <div className="mt-12 text-center">
                    <a 
                        href="#" 
                        className="text-primary hover:text-secondary font-medium transition duration-300"
                        title="Note: This is a demo and does not link to a real product page."
                    >
                        View all 2,000+ reviews on AliExpress &rarr;
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AliExpressReviews;