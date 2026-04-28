import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  Stethoscope, 
  Scissors, 
  Bath, 
  Ear, 
  Eye, 
  Wind, 
  Sparkles, 
  Dog, 
  Cat, 
  Syringe,
  Apple,
  Footprints,
  Rows4,
  Slice
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const plans = [
  {
    id: 'general',
    category: 'General',
    icon: Stethoscope,
    name: 'Doctor Consultation',
    price: 399,
    originalPrice: 599,
    tag: 'Most Popular Choice',
    description: 'Professional medical assessment for your pet\'s health and well-being.',
    features: [
      'Complete health assessment',
      'Diet & nutrition advice',
      'Vaccination guidance',
      'Follow-up support',
    ],
  },
  {
    id: 'dog-full',
    category: 'Dogs',
    icon: Sparkles,
    name: 'Full Care Package',
    price: 1550,
    originalPrice: 1999,
    tag: 'Small Breeds',
    description: 'Comprehensive grooming and hygiene maintenance for small paws.',
    features: [
      'Full Body Haircut',
      'Bathing & Blow Dry',
      'Nail Cutting',
      'Ear & Eyes Cleaning',
      'Combing & Styling',
    ],
  },
  {
    id: 'dog-haircut',
    category: 'Dogs',
    icon: Scissors,
    name: 'Haircut Only',
    price: 800,
    originalPrice: 999,
    tag: 'Small Breeds',
    description: 'Professional styling and trimming to keep your pet looking sharp.',
    features: [
      'Full Body Haircut',
      'Sanitary Trim',
      'Basic Brush Out',
      'Styling Consultation',
    ],
  },
  {
    id: 'dog-bath',
    category: 'Dogs',
    icon: Bath,
    name: 'Bath & Care',
    price: 700,
    originalPrice: 899,
    tag: 'Small Breeds',
    description: 'Refreshing bath and basic hygiene for a clean and healthy pet.',
    features: [
      'Bathing & Blow Dry',
      'Nail Cutting',
      'Ear Cleaning',
      'Eyes Cleaning',
    ],
  },
  {
    id: 'dog-full-long',
    category: 'Dogs',
    icon: Sparkles,
    name: 'Full Care Package',
    price: 2200,
    originalPrice: 2800,
    tag: 'Long Breeds',
    description: 'Deluxe grooming experience tailored for long-coated breeds.',
    features: [
      'Full Body Haircut',
      'Bathing & Blow Dry',
      'Nail Cutting',
      'Ear & Eyes Cleaning',
      'Combing & Styling',
    ],
  },
  {
    id: 'dog-haircut-long',
    category: 'Dogs',
    icon: Scissors,
    name: 'Haircut Only',
    price: 1500,
    originalPrice: 1800,
    tag: 'Long Breeds',
    description: 'Expert de-shedding and styling for long-coated companions.',
    features: [
      'Full Body Haircut',
      'Matted Fur Treatment',
      'Detailed Styling',
      'De-shedding Support',
    ],
  },
  {
    id: 'dog-bath-long',
    category: 'Dogs',
    icon: Bath,
    name: 'Bath & Care',
    price: 1000,
    originalPrice: 1250,
    tag: 'Long Breeds',
    description: 'Deep cleaning and maintenance for thick or long fur.',
    features: [
      'Bathing & Blow Dry',
      'Nail Cutting',
      'Ear Cleaning',
      'Eyes Cleaning',
    ],
  },
  {
    id: 'cat-full',
    category: 'Cats',
    icon: Sparkles,
    name: 'Full Package',
    price: 1400,
    originalPrice: 1800,
    tag: 'Complete Feline Care',
    description: 'Stress-free grooming session designed specifically for cats.',
    features: [
      'Bathing & Blow Dry',
      'Nail Cutting',
      'Full Body Hair Cut',
      'Ear Cleaning',
    ],
  },
  {
    id: 'cat-bath',
    category: 'Cats',
    icon: Bath,
    name: 'Cat Bathing',
    price: 500,
    originalPrice: 700,
    tag: 'Gentle Bath',
    description: 'Soothing bath with cat-safe shampoos and gentle handling.',
    features: [
      'Shampoo & Rinse',
      'Blow Dry',
      'Brushing',
    ],
  },
  {
    id: 'cat-grooming',
    category: 'Cats',
    icon: Scissors,
    name: 'Grooming Only',
    price: 600,
    originalPrice: 800,
    tag: 'Feline Styling',
    description: 'Professional trim and styling for a sleek cat appearance.',
    features: [
      'Full Body Haircut',
      'Sanitary Trim',
      'Styling',
    ],
  },
  {
    id: 'cat-ear',
    category: 'Cats',
    icon: Ear,
    name: 'Ear Cleaning',
    price: 200,
    originalPrice: 300,
    tag: 'Quick Hygiene',
    description: 'Gentle and thorough ear cleaning to prevent infections.',
    features: [
      'Deep Ear Cleaning',
      'Gentle Wax Removal',
    ],
  },
];

const categories = [
  { id: 'General', label: 'General Care', icon: Stethoscope },
  { id: 'Dogs', label: 'Dog Grooming', icon: Dog },
  { id: 'Cats', label: 'Cat Grooming', icon: Cat },
];

const getFeatureIcon = (feature) => {
  const f = feature.toLowerCase();
  if (f.includes('haircut') || f.includes('hair cut')) return Scissors;
  if (f.includes('bath')) return Bath;
  if (f.includes('nail')) return Slice;
  if (f.includes('ear')) return Ear;
  if (f.includes('eye')) return Eye;
  if (f.includes('blow dry') || f.includes('dryer')) return Wind;
  if (f.includes('comb')) return Rows4;
  if (f.includes('assessment') || f.includes('doctor')) return Stethoscope;
  if (f.includes('advice') || f.includes('nutrition')) return Apple;
  if (f.includes('vaccination')) return Syringe;
  return Check;
};

const serviceGroups = [
  {
    id: 'doctor',
    title: 'Doctor Consultation',
    image: '/images/pricing/consultation_v7.png',
    description: 'Expert medical evaluation for your companion\'s holistic well-being.',
    mainPrice: { label: 'Consultation Fee', price: 399, original: 599 },
    features: ['Health Assessment', 'Nutritional Advice', 'Vaccination Check']
  },
  {
    id: 'small-dogs',
    title: 'Small Breed Paws',
    image: '/images/pricing/small-dog_v2.png',
    description: 'Perfect Care for Small Paws!',
    subServices: [
      { name: 'Only Haircut', price: 800 },
      { name: 'Bath + Nail + Ear + Blow Dry', price: 700 }
    ],
    mainPrice: { label: 'Total Package', price: 1550, original: 1999 },
    features: ['Full Body Haircut', 'Bathing', 'Nail Cutting', 'Ear Cleaning', 'Eyes Cleaning', 'Blow Dry', 'Combing']
  },
  {
    id: 'long-dogs',
    title: 'Long Breed Luxury',
    image: '/images/pricing/Longbreeddogs.png',
    description: 'Complete Care for Long Coats!',
    subServices: [
      { name: 'Only Haircut', price: 1500 },
      { name: 'Bath + Nail + Ear + Blow Dry', price: 1000 }
    ],
    mainPrice: { label: 'Total Package', price: 2200, original: 2800 },
    features: ['Full Body Haircut', 'Bathing', 'Nail Cutting', 'Ear Cleaning', 'Eyes Cleaning', 'Blow Dry', 'Combing']
  },
  {
    id: 'cats',
    title: 'The Feline Experience',
    image: '/images/pricing/cat.png',
    description: 'Sophisticated grooming for independent spirits who demand excellence.',
    subServices: [
      { name: 'Cat Bathing', price: 500 },
      { name: 'Grooming', price: 600 },
      { name: 'Cat Ear Cleaning (Only)', price: 200 }
    ],
    mainPrice: { label: 'Full Package', price: 1400, original: 1800 },
    features: ['Bathing', 'Blow Dry', 'Nail Cutting', 'Full Body Hair Cut', 'Ear Cleaning']
  }
];

export default function PricingPlans() {
  return (
    <section className="py-24 lg:py-40 bg-[#FAF9F7]">
      <div className="container-main">
        <div className="max-w-3xl mx-auto text-center mb-24">
          <h2 className="text-5xl lg:text-7xl font-serif italic text-text-dark leading-tight mb-8">
            The <span className="font-sans not-italic font-black text-primary">Care</span> Collection
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-8" />
          <p className="text-xl text-text-muted font-medium italic">
            "Clinical excellence meets boutique luxury."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {serviceGroups.map((group, i) => (
            <motion.div 
              key={group.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="bg-white rounded-[4rem] border border-border-soft shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Luxury Hero Image */}
              <div className="relative aspect-[4/5] overflow-hidden border-b border-border-soft/50">
                <img 
                  src={group.image} 
                  alt={group.title} 
                  className={`w-full h-full transition-transform duration-1000 hover:scale-110 ${group.id === 'long-dogs' ? 'object-contain scale-[1.2]' : 'object-cover object-top'}`} 
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-md text-primary font-black text-[9px] uppercase tracking-[0.4em] px-4 py-1.5 rounded-full shadow-lg border border-primary/10">
                    {group.id === 'doctor' ? 'Clinical' : 'Premium'}
                  </span>
                </div>
              </div>

              {/* Header Section */}
              <div className="px-8 py-8 flex flex-col items-center text-center relative z-10">
                <h3 className="text-3xl lg:text-4xl font-serif italic text-text-dark mb-2 leading-tight">
                  {group.title}
                </h3>
                <p className="text-sm text-text-muted font-medium italic opacity-80">
                  {group.description}
                </p>
              </div>

              {/* Package Inclusions */}
              <div className="px-8 mb-6">
                <div className="bg-[#FAF9F7] rounded-[2rem] p-6 border border-border-soft/30">
                  <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] block mb-6 text-center opacity-70">
                    Package Includes:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                    {group.features.map((feature, idx) => {
                      const Icon = getFeatureIcon(feature);
                      return (
                        <div key={idx} className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm border border-border-soft/50">
                            <Icon className="w-4 h-4 text-primary" />
                          </div>
                          <span className="text-[13px] font-black text-text-dark leading-tight uppercase tracking-wide">{feature}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Total Package Price Block */}
              <div className="px-8 mb-6">
                <div className="bg-primary text-white rounded-2xl p-5 flex items-center justify-between shadow-lg shadow-primary/10">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] opacity-70">
                      Total Package
                    </span>
                    <div className="bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded mt-1 inline-block">
                      Save ₹{group.mainPrice.original - group.mainPrice.price}
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black italic tracking-tighter">₹{group.mainPrice.price}/-</span>
                    <span className="text-sm line-through text-red-200 decoration-red-500 decoration-1 font-bold">₹{group.mainPrice.original}</span>
                  </div>
                </div>
              </div>

              {/* Individual Services Grid */}
              {group.subServices && (
                <div className="px-8 pb-8 mt-auto">
                  <div className="grid grid-cols-2 gap-3">
                    {group.subServices.map((sub, idx) => (
                      <div key={idx} className={`flex flex-col items-center text-center p-4 rounded-2xl border-2 transition-all hover:border-primary/30 hover:bg-primary/5 ${group.id === 'cats' && sub.name.includes('Only') ? 'col-span-full bg-secondary/5 border-secondary/10' : 'bg-white border-border-soft/50'}`}>
                        <span className="text-[8px] font-black text-text-muted uppercase tracking-[0.2em] mb-1 leading-tight h-6 flex items-center">
                          {sub.name}
                        </span>
                        <span className="text-xl font-black text-text-dark tracking-tighter">₹{sub.price}/-</span>
                      </div>
                    ))}
                  </div>
                  <Button to="/book" variant="primary" size="lg" className="w-full mt-6 !rounded-xl !py-4 text-sm shadow-xl">
                    Book Now
                  </Button>
                </div>
              )}

              {group.id === 'doctor' && (
                <div className="px-8 pb-8 mt-auto">
                  <Button to="/book" variant="primary" size="lg" className="w-full !rounded-xl !py-4 text-sm shadow-xl">
                    Schedule Consultation
                  </Button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Refined & Compact Footer CTA */}
        <div className="mt-24 text-center max-w-2xl mx-auto">
          <h4 className="text-3xl lg:text-4xl font-serif italic text-text-dark mb-4">A Higher Standard of Care</h4>
          <p className="text-base text-text-muted font-medium italic mb-8">
            Every companion deserves the absolute best. We provide clinical excellence with a boutique touch.
          </p>
          <div className="flex justify-center">
            <Button to="/contact" variant="outline" size="lg" className="!px-16 !py-5">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
