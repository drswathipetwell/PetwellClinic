import { Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';

const pricingPlans = [
  {
    id: 'consultation',
    name: 'BASIC',
    planName: 'CONSULTATION',
    price: '399',
    originalPrice: '599',
    tagline: 'Expert Medical Checkup',
    features: [
      { label: 'Health Assessment', value: 'Complete' },
      { label: 'Nutritional Advice', value: 'Included' },
      { label: 'Vaccination Check', value: 'Included' },
      { label: 'Dental Scan', value: 'Included' },
      { label: 'Digital Rx', value: 'Provided' }
    ],
    buttonText: 'BOOK CONSULT'
  },
  {
    id: 'small-breed',
    name: 'POPULAR',
    planName: 'SMALL BREED',
    price: '1550',
    originalPrice: '1999',
    tagline: 'Perfect Care for Small Paws',
    isPopular: true,
    features: [
      { label: 'Full Body Haircut', value: 'Included' },
      { label: 'Bathing', value: 'Included' },
      { label: 'Nail Cutting', value: 'Included' },
      { label: 'Ear Cleaning', value: 'Included' },
      { label: 'Eyes Cleaning', value: 'Included' },
      { label: 'Blow Dry', value: 'Included' },
      { label: 'Combing', value: 'Included' }
    ],
    buttonText: 'BOOK SMALL BREED'
  },
  {
    id: 'long-breed',
    name: 'PREMIUM',
    planName: 'LONG BREED',
    price: '2200',
    originalPrice: '2800',
    tagline: 'Complete Care for Long Coats',
    features: [
      { label: 'Full Body Haircut', value: 'Included' },
      { label: 'Bathing', value: 'Included' },
      { label: 'Nail Cutting', value: 'Included' },
      { label: 'Ear Cleaning', value: 'Included' },
      { label: 'Eyes Cleaning', value: 'Included' },
      { label: 'Blow Dry', value: 'Included' },
      { label: 'Combing', value: 'Included' }
    ],
    buttonText: 'BOOK LONG BREED'
  },
  {
    id: 'cat-grooming',
    name: 'FELINE',
    planName: 'CAT GROOMING',
    price: '1400',
    originalPrice: '1800',
    tagline: 'Stress-free Grooming',
    features: [
      { label: 'Bathing', value: 'Included' },
      { label: 'Blow Dry', value: 'Included' },
      { label: 'Nail Cutting', value: 'Included' },
      { label: 'Full Body Haircut', value: 'Included' },
      { label: 'Ear Cleaning', value: 'Included' },
      { label: 'Stress-free Session', value: 'Yes' }
    ],
    buttonText: 'BOOK CAT GROOM'
  }
];

export default function PricingPlans({ isPage = false }) {
  const navigate = useNavigate();
  
  return (
    <section className={`py-12 lg:py-24 bg-[#FAF9F7] ${isPage ? '!py-8' : ''}`}>
      <div className="container-main px-0 md:px-4">
        {!isPage && (
          <div className="max-w-3xl mx-auto text-center mb-16 px-4">
            <h2 className="text-4xl lg:text-5xl font-black text-[#051422] italic leading-tight mb-4 uppercase tracking-tight">
              Pricing <span className="text-gold">&</span> Packages
            </h2>
          </div>
        )}

        {/* Mobile Horizontal Scroll Container */}
        <div className="flex lg:grid lg:grid-cols-4 gap-6 lg:gap-8 overflow-x-auto lg:overflow-x-visible pb-8 lg:pb-0 px-4 md:px-0 snap-x snap-mandatory scrollbar-hide items-stretch max-w-7xl mx-auto">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col min-w-[280px] sm:min-w-[320px] lg:min-w-0 rounded-sm overflow-hidden transition-all duration-300 shadow-xl snap-center ${
                plan.isPopular 
                  ? 'bg-[#051422] text-white lg:scale-105 z-10' 
                  : 'bg-white text-[#051422]'
              }`}
            >
              {plan.isPopular && (
                <div className="bg-gold text-[#051422] text-center py-2 text-[10px] font-black uppercase tracking-[0.3em]">
                  MOST POPULAR
                </div>
              )}

              {/* Header Section */}
              <div className={`p-8 border-b ${plan.isPopular ? 'border-white/10' : 'border-border-soft'}`}>
                <div className="mb-6">
                  <h3 className={`text-xl font-black tracking-tighter ${plan.isPopular ? 'text-white' : 'text-[#051422]'}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-[10px] font-black uppercase tracking-widest opacity-60`}>
                    {plan.planName}
                  </p>
                </div>

                <div className="flex items-baseline gap-2 mb-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-black">₹</span>
                    <span className="text-4xl font-black tracking-tighter">{plan.price}</span>
                  </div>
                  <span className={`text-sm font-bold opacity-40 line-through decoration-red-500 decoration-[1px]`}>
                    ₹{plan.originalPrice}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="h-[2px] w-4 bg-gold" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gold">
                    {plan.tagline}
                  </span>
                </div>
              </div>

              {/* Features Section */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-sm flex items-center justify-center ${plan.isPopular ? 'bg-gold text-[#051422]' : 'bg-gold text-white'}`}>
                          <Check className="w-2.5 h-2.5 stroke-[4]" />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-tight opacity-90">
                          {feature.label}
                        </span>
                      </div>
                      <span className="text-[11px] font-black uppercase tracking-tighter opacity-60 italic">
                        {feature.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Skewed Button */}
                <div className="mt-auto">
                  <button
                    onClick={() => navigate('/book')}
                    className={`w-full py-5 font-black uppercase tracking-[0.3em] text-[10px] relative group overflow-hidden transition-all ${
                      plan.isPopular 
                        ? 'bg-gold text-[#051422] hover:bg-white' 
                        : 'bg-[#051422] text-white hover:bg-gold hover:text-[#051422]'
                    }`}
                    style={{ clipPath: 'polygon(5% 0, 100% 0, 95% 100%, 0% 100%)' }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {plan.buttonText} <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
