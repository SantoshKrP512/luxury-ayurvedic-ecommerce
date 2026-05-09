'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Star, ShoppingBag, Heart, ChevronRight, Plus, Minus, MessageCircle, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';

// New Components
import ProductGallery from '@/components/features/product/ProductGallery';
import IngredientsSection from '@/components/features/product/IngredientsSection';
import BenefitsSection from '@/components/features/product/BenefitsSection';
import HowToUse from '@/components/features/product/HowToUse';
import CustomerReviews from '@/components/features/product/CustomerReviews';
import TrustBadges from '@/components/features/product/TrustBadges';
import FAQSection from '@/components/features/product/FAQSection';
import BeforeAfter from '@/components/features/product/BeforeAfter';
import RelatedProducts from '@/components/features/product/RelatedProducts';
import { RecommendationEngine } from '@/components/features/product/RecommendationEngine';
import StickyAddToCart from '@/components/features/product/StickyAddToCart';

// Mock data matching other components
const products = [
  {
    id: 1,
    name: 'Eternal Glow Face Wash',
    price: 899,
    description: 'A gentle yet effective cleanser infused with pure saffron and sandalwood. This luxurious formula removes impurities while maintaining your skin\'s natural moisture balance, leaving it radiant and soft. Formulated using ancient Ayurvedic techniques, this face wash provides a deep cleanse without stripping the skin of its natural oils.',
    shortDescription: 'Radiance-boosting cleanser with Saffron and Sandalwood.',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?q=80&w=1974&auto=format&fit=crop'
    ],
    category: 'Skin Care',
    rating: 4.8,
    reviews: 124,
    ingredients: [
      { name: 'Kashmiri Saffron', benefit: 'Brightens skin tone and improves texture.', image: 'https://images.unsplash.com/photo-1615485290382-441e4d0c9cb5?q=80&w=400&auto=format&fit=crop' },
      { name: 'Sandalwood Oil', benefit: 'Soothes inflammation and provides a natural glow.', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=400&auto=format&fit=crop' },
      { name: 'Organic Honey', benefit: 'Deeply hydrates and acts as a natural humectant.', image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?q=80&w=400&auto=format&fit=crop' }
    ],
    usage: ['Wet face with lukewarm water.', 'Apply a small amount and massage in circular motions.', 'Rinse thoroughly and pat dry.'],
    benefits: ['100% Soap-free formula', 'Brightens dull skin', 'Deeply cleanses without stripping', 'Suitable for all skin types'],
  },
  {
    id: 2,
    name: 'Nourishing Hair Oil',
    price: 1250,
    description: 'An ancient formulation of 21 rare herbs steeped in pure cold-pressed coconut and sesame oil. This potent elixir strengthens roots, prevents hair fall, and restores natural luster to damaged hair.',
    shortDescription: 'Traditional herbal blend for strong, healthy hair.',
    images: ['https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=2042&auto=format&fit=crop'],
    category: 'Hair Care',
    rating: 4.9,
    reviews: 89,
    ingredients: [
      { name: 'Bhringraj', benefit: 'Promotes hair growth and prevents premature graying.' },
      { name: 'Amla', benefit: 'Rich in Vitamin C, strengthens hair follicles.' },
      { name: 'Brahmi', benefit: 'Calms the scalp and reduces stress-induced hair loss.' }
    ],
    usage: ['Warm the oil slightly.', 'Massage gently into scalp and hair lengths.', 'Leave for at least 30 minutes or overnight.', 'Wash with a mild shampoo.'],
    benefits: ['Reduces hair fall by 90%', 'Strengthens from root to tip', 'Improves scalp health', 'Non-sticky formula'],
  },
  {
    id: 3,
    name: 'Immunity Booster Powder',
    price: 1500,
    description: 'A powerful synergistic blend of organic Ashwagandha, Giloy, and Turmeric. Formulated to enhance your body\'s natural defense mechanisms and promote overall vitality in today\'s fast-paced world.',
    shortDescription: 'Potent Ayurvedic blend for daily vitality.',
    images: ['https://images.unsplash.com/photo-1611073123048-3ad18431818e?q=80&w=1974&auto=format&fit=crop'],
    category: 'Wellness',
    rating: 4.7,
    reviews: 56,
    ingredients: [
      { name: 'Ashwagandha', benefit: 'Adaptogen that helps the body manage stress.' },
      { name: 'Giloy', benefit: 'Renowned for its immunity-boosting properties.' },
      { name: 'Turmeric (Curcumin)', benefit: 'Powerful anti-inflammatory and antioxidant.' }
    ],
    usage: ['Mix 1 teaspoon in warm water or milk.', 'Consume once daily, preferably in the morning.', 'Can also be added to smoothies or juices.'],
    benefits: ['Boosts natural immunity', 'Increases energy levels', 'Supports respiratory health', '100% Vegan & Gluten-free'],
  },
  {
    id: 4,
    name: 'Saffron Facial Oil',
    price: 2450,
    description: 'Commonly known as Kumkumadi Tailam, this "Miraculous Elixir" is a traditional blend of saffron and 25 other precious herbs. It works overnight to revitalize skin, fade dark spots, and impart a golden glow.',
    shortDescription: 'The ultimate Ayurvedic night ritual for glowing skin.',
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974&auto=format&fit=crop'],
    category: 'Premium Care',
    rating: 5.0,
    reviews: 42,
    ingredients: [
      { name: 'Pure Saffron', benefit: 'Gives the skin a natural golden glow.' },
      { name: 'Manjistha', benefit: 'Purifies blood and improves skin complexion.' },
      { name: 'Licorice', benefit: 'Reduces pigmentation and dark circles.' }
    ],
    usage: ['Take 2-3 drops on your palm.', 'Gently dab onto clean face and neck.', 'Massage in upward strokes until absorbed.', 'Best used at night before bed.'],
    benefits: ['Reduces pigmentation', 'Smooths fine lines', 'Deeply nourishing', 'Traditional hand-made process'],
  },
];

const ProductDetailPage = () => {
  const params = useParams();
  const id = Number(params.id);
  // Default to first product if id is not found or not provided (for demo)
  const product = products.find(p => p.id === id) || products[0];
  
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore(state => state.addItem);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleAddToCart = (qty: number = quantity) => {
    for (let i = 0; i < qty; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        category: product.category
      });
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[60]" style={{ scaleX }} />

      <div className="pt-32 pb-16 container mx-auto px-4 md:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-primary/40 mb-12">
          <Link href="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/shop" className="hover:text-accent transition-colors">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-primary">{product.category}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          {/* Product Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} name={product.name} />
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-accent font-bold uppercase tracking-[0.3em] text-[10px]">{product.category}</p>
                <div className="flex gap-4">
                  <button className="text-primary/40 hover:text-primary transition-colors"><Share2 className="w-4 h-4" /></button>
                  <button className="text-primary/40 hover:text-accent transition-colors"><Heart className="w-4 h-4" /></button>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 leading-tight">{product.name}</h1>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-accent fill-accent' : 'text-muted'}`} />
                  ))}
                </div>
                <span className="text-xs font-bold text-primary/60 uppercase tracking-widest border-l border-border pl-6">{product.reviews} Reviews</span>
                <span className="text-xs font-bold text-green-600 uppercase tracking-widest">In Stock</span>
              </div>

              <div className="flex items-baseline gap-4 mb-8">
                <p className="text-3xl font-serif font-bold text-primary">₹{product.price}</p>
                <p className="text-lg text-primary/40 line-through">₹{product.price + 400}</p>
                <span className="text-xs font-bold text-accent bg-accent/10 px-3 py-1 rounded-full uppercase tracking-wider">Save 25%</span>
              </div>
              
              <p className="text-lg text-primary/70 leading-relaxed mb-10 border-l-4 border-accent/20 pl-6">
                {product.shortDescription}
              </p>

              <div className="flex flex-col gap-6 mb-12">
                <div className="flex items-center gap-6">
                  <div className="flex items-center border border-border rounded-full p-1 h-14 bg-white luxury-shadow">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 flex items-center justify-center hover:text-accent transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-12 h-12 flex items-center justify-center hover:text-accent transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <Button 
                    onClick={() => handleAddToCart()}
                    className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white rounded-full uppercase tracking-widest font-bold text-sm luxury-shadow group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <ShoppingBag className="w-5 h-5" />
                      Add to Cart
                    </span>
                    <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </Button>
                </div>
                <Button 
                  variant="outline"
                  className="w-full h-14 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-full uppercase tracking-widest font-bold text-sm transition-all flex items-center justify-center gap-2"
                  onClick={() => {
                    const msg = `Namaste! I'm interested in ordering ${product.name} (₹${product.price}).`;
                    window.open(`https://wa.me/911234567890?text=${encodeURIComponent(msg)}`, '_blank');
                  }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Order on WhatsApp
                </Button>
              </div>

              <div className="flex items-center gap-8 py-8 border-t border-border">
                <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-primary/60">
                  <MessageCircle className="w-4 h-4 text-accent" />
                  Expert Consultation
                </div>
                <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-primary/60">
                  <Heart className="w-4 h-4 text-accent" />
                  Pure & Authentic
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Sections Integration */}
        <IngredientsSection ingredients={product.ingredients} />
        
        <div className="max-w-4xl mx-auto py-24 text-center">
          <h2 className="text-3xl font-serif font-bold text-primary mb-8">The Essence of Ayurveda</h2>
          <p className="text-xl text-primary/70 leading-relaxed italic">
            "{product.description}"
          </p>
        </div>

        <BenefitsSection />
        
        <HowToUse />

        <BeforeAfter />

        <TrustBadges />

        <FAQSection />

        <CustomerReviews />

        <div className="mt-24 space-y-24">
          <RecommendationEngine type="related" currentProductId={product.id} />
          <RecommendationEngine type="trending" />
        </div>
      </div>

      <StickyAddToCart 
        product={{
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0]
        }}
        onAddToCart={handleAddToCart}
      />

      <Footer />
    </main>
  );
};

export default ProductDetailPage;
