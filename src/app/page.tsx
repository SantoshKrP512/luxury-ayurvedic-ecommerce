'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/features/home/Hero';
import FeaturedProducts from '@/components/features/home/FeaturedProducts';
import Testimonials from '@/components/features/home/Testimonials';
import WhyChooseUs from '@/components/features/home/WhyChooseUs';
import AyurvedicBenefits from '@/components/features/home/AyurvedicBenefits';
import FAQ from '@/components/features/home/FAQ';
import InstaCert from '@/components/features/home/InstaCert';
import { Newsletter } from '@/components/features/home/Newsletter';
import { Leaf, Award, ShieldCheck, Truck } from 'lucide-react';

export default function Home() {
  const stats = [
    { icon: <Leaf className="w-8 h-8" />, title: '100% Organic', desc: 'Sourced from the Himalayas' },
    { icon: <Award className="w-8 h-8" />, title: 'Premium Quality', desc: 'Scientifically Tested' },
    { icon: <ShieldCheck className="w-8 h-8" />, title: 'Authentic Ayurveda', desc: 'Ancient Formulations' },
    { icon: <Truck className="w-8 h-8" />, title: 'Free Delivery', desc: 'On orders above ₹999' },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Stats Section */}
      <section className="py-16 bg-primary text-white border-b border-white/5">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-6 group">
                <div className="text-accent group-hover:scale-110 transition-transform duration-500">
                  {stat.icon}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg">{stat.title}</h4>
                  <p className="text-white/50 text-sm font-light">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Ayurvedic Benefits / Doshas */}
      <AyurvedicBenefits />

      {/* About Section - Brief */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecee?q=80&w=2070&auto=format&fit=crop" 
                alt="Ayurvedic Ritual" 
                className="rounded-[3rem] luxury-shadow w-full h-[700px] object-cover"
              />
              <div className="absolute -bottom-10 -right-10 bg-accent p-12 rounded-[2.5rem] luxury-shadow hidden xl:block max-w-xs text-white">
                <p className="font-serif italic text-2xl leading-snug">"Healing begins when we return to nature's rhythm."</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-[1px] bg-white/40" />
                  <p className="text-[10px] uppercase tracking-widest font-bold">Vaidya Sharma</p>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -top-20 -left-20 w-64 h-64 border border-accent/20 rounded-full -z-0" />
          </div>
          
          <div className="flex-1">
            <p className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-6">Our Heritage</p>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-10 leading-[1.1]">
              Rooted in Wisdom, <br />
              <span className="text-accent italic font-light">Grown with Love.</span>
            </h2>
            <p className="text-xl text-primary/70 leading-relaxed mb-12 font-light">
              At Herbal Essentials, we don't just create products; we curate experiences. Every bottle is a testament to the symbiotic relationship between human wellness and planetary health.
            </p>
            <div className="grid grid-cols-2 gap-12 mb-12">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                  <Leaf className="w-6 h-6" />
                </div>
                <h5 className="font-bold text-primary text-xl">Purity First</h5>
                <p className="text-sm text-primary/60 leading-relaxed">No parabens, sulfates, or artificial fragrances. Ever.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h5 className="font-bold text-primary text-xl">Ethical Craft</h5>
                <p className="text-sm text-primary/60 leading-relaxed">Fair trade practices and sustainable glass packaging.</p>
              </div>
            </div>
            <button className="bg-primary text-white rounded-full px-12 py-5 hover:bg-accent transition-all duration-500 luxury-shadow uppercase tracking-widest text-xs font-bold">
              Explore Our Rituals
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* Social & Certifications */}
      <InstaCert />

      {/* Newsletter Section */}
      <Newsletter />

      <Footer />
    </main>
  );
}

