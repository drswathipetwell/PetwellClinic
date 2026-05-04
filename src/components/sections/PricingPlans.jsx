import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Button from '@/components/ui/Button';

const serviceGroups = [
  {
    id: 'doctor',
    title: 'Consultation',
    image: '/images/pricing/consultation.png',
    description: 'Expert medical assessment for your companion\'s holistic well-being.',
    price: 399,
    originalPrice: 599,
    features: ['HEALTH ASSESSMENT', 'NUTRITIONAL ADVICE', 'VACCINATION CHECK', 'DENTAL SCAN']
  },
  {
    id: 'small-dogs',
    title: 'Small Breed',
    image: '/images/pricing/small-dog.png',
    description: 'Complete grooming and hygiene maintenance for small paws.',
    price: 1550,
    originalPrice: 1999,
    subServices: [
      { name: 'Only Haircut', price: '800' },
      { name: 'Bath + Nail + Ear', price: '700' }
    ],
    features: ['FULL GROOMING', 'BATHING', 'NAIL CUT', 'EAR CLEANING']
  },
  {
    id: 'long-dogs',
    title: 'Long Breed',
    image: '/images/pricing/long-breed-new.png',
    description: 'Deluxe grooming experience tailored for long-coated breeds.',
    price: 2200,
    originalPrice: 2800,
    subServices: [
      { name: 'Only Haircut', price: '1500' },
      { name: 'Bath + Nail + Ear', price: '1000' }
    ],
    features: ['FULL GROOMING', 'BATHING', 'NAIL CUT', 'EAR CLEANING']
  },
  {
    id: 'cats',
    title: 'Feline Care',
    image: '/images/pricing/cat.png',
    description: 'Stress-free grooming session designed specifically for cats.',
    price: 1400,
    originalPrice: 1800,
    subServices: [
      { name: 'Cat Bathing', price: '500' },
      { name: 'Grooming', price: '600' },
      { name: 'Ear Cleaning', price: '200' }
    ],
    features: ['BATHING', 'NAIL CUT', 'HAIRCUT', 'EAR CLEANING']
  }
];

export default function PricingPlans({ isPage = false }) {
  return (
    <section className={`py-12 lg:py-24 bg-[#FAF9F7] ${isPage ? '!py-8' : ''}`}>
      <div className="container-main">
        {!isPage && (
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-[#081D2F] italic leading-tight mb-4">
              The <span className="text-gold">Care</span> Collection
            </h2>
            <p className="text-base text-text-muted font-bold italic">
              Professional excellence at affordable rates.
            </p>
          </div>
        )}

        {/* Improved Legibility Modern Overlay Layout */}
        <div className="relative">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-8 pb-12 px-4 -mx-4 no-scrollbar items-stretch">
            {serviceGroups.map((group, i) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="w-80 md:w-[360px] flex-shrink-0 snap-center bg-white rounded-[2.5rem] border border-border-soft shadow-xl overflow-hidden flex flex-col group"
              >
                {/* 1:1 Square Image Area */}
                <div className="relative aspect-square overflow-hidden bg-[#081D2F]">
                  <img
                    src={group.image}
                    alt={group.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Glassmorphic Overlay with Larger Header Text */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-16">
                    <h3 className="text-3xl font-black italic text-white leading-tight mb-2">
                      {group.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="bg-[#6AB085] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-sm">
                        SAVE ₹{group.originalPrice - group.price}
                      </span>
                      <div className="flex flex-col items-end">
                        <span className="text-3xl font-black italic text-white leading-none">₹{group.price}/-</span>
                        <span className="text-xs line-through decoration-red-500 decoration-2 text-white/40 font-bold mt-1">₹{group.originalPrice}/-</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Highly Readable Details Area */}
                <div className="p-8 flex flex-col flex-1">
                  <p className="text-sm text-text-muted font-bold italic opacity-80 mb-6 leading-relaxed">
                    {group.description}
                  </p>

                  {/* Features List - Rebalanced Spacing */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-[1px] w-4 bg-[#D4AF37]" />
                      <span className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.2em]">Package Includes</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6 mb-10">
                      {group.features.slice(0, 4).map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-[#2D9C64]/10 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-[#2D9C64]" />
                          </div>
                          <span className="text-xs font-black text-[#081D2F] uppercase tracking-tight leading-snug">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sub-Services Grid - Larger Fonts */}
                  {group.subServices && (
                    <div className="space-y-3 mb-8">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-[2px] flex-1 bg-border-soft/50" />
                        <span className="text-[10px] font-black text-text-muted uppercase tracking-widest">A La Carte</span>
                        <div className="h-[2px] flex-1 bg-border-soft/50" />
                      </div>
                      {group.subServices.map((sub, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 rounded-2xl border border-border-soft bg-[#FAF9F7]/50 hover:bg-white hover:shadow-lg transition-all">
                          <span className="text-xs font-black text-[#081D2F] uppercase tracking-tight">
                            {sub.name}
                          </span>
                          <span className="text-lg font-black text-[#081D2F] italic">
                            ₹{sub.price}/-
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto">
                    <Button to="/book" variant="primary" className="w-full !rounded-2xl !bg-[#081D2F] !py-6 text-sm font-black uppercase tracking-[0.2em] shadow-xl hover:-translate-y-1 transition-transform">
                      BOOK NOW
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
