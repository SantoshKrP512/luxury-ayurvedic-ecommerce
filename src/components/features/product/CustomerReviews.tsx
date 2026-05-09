'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle2, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const reviews = [
  {
    id: 1,
    user: "Ananya Sharma",
    rating: 5,
    date: "2 weeks ago",
    comment: "This has completely transformed my skin. I've been using it for a month and the results are incredible. The scent is divine!",
    verified: true,
    likes: 12
  },
  {
    id: 2,
    user: "Vikram Mehta",
    rating: 4,
    date: "1 month ago",
    comment: "Very good product. Authentic feel and high quality ingredients. Would definitely recommend to others.",
    verified: true,
    likes: 5
  }
];

const CustomerReviews = () => {
  return (
    <section className="py-24 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Summary */}
          <div className="lg:w-1/3">
            <h2 className="text-3xl font-serif font-bold text-primary mb-6">Customer Stories</h2>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-5xl font-serif font-bold text-primary">4.9</div>
              <div>
                <div className="flex gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-sm text-primary/60">Based on 124 reviews</p>
              </div>
            </div>
            
            <div className="space-y-3 mb-8">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-4">
                  <span className="text-xs font-bold text-primary/60 w-3">{rating}</span>
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent" 
                      style={{ width: `${rating === 5 ? 85 : rating === 4 ? 10 : 2}%` }} 
                    />
                  </div>
                  <span className="text-xs font-bold text-primary/60 w-8">{rating === 5 ? '85%' : rating === 4 ? '10%' : '2%'}</span>
                </div>
              ))}
            </div>

            <Button className="w-full h-14 rounded-full border-primary text-primary hover:bg-primary hover:text-white variant-outline border-2 uppercase tracking-widest font-bold text-xs transition-all">
              Write a Review
            </Button>
          </div>

          {/* List */}
          <div className="flex-1 space-y-8">
            {reviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-muted/20 rounded-3xl border border-border/50"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-primary flex items-center gap-2">
                      {review.user}
                      {review.verified && <CheckCircle2 className="w-4 h-4 text-accent fill-accent/10" />}
                    </h4>
                    <div className="flex gap-1 my-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'text-accent fill-accent' : 'text-muted'}`} />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-primary/40">{review.date}</span>
                </div>
                <p className="text-primary/70 leading-relaxed mb-6">{review.comment}</p>
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 text-xs font-bold text-primary/60 hover:text-accent transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                    Helpful ({review.likes})
                  </button>
                </div>
              </motion.div>
            ))}
            
            <button className="w-full py-4 text-accent font-bold uppercase tracking-widest text-xs hover:underline transition-all">
              View All 124 Reviews
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;

