import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Stethoscope, Scissors, HeartPulse } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const plans = [
  {
    icon: Stethoscope,
    name: 'Doctor Consultation',
    price: 399,
    originalPrice: 599,
    tag: 'Most Popular Choice',
    features: [
      'Complete health assessment',
      'Diet & nutrition advice',
      'Vaccination guidance',
      'Follow-up support',
    ],
  },
  {
    icon: Scissors,
    name: 'Grooming & Bathing',
    price: 899,
    originalPrice: 1200,
    tag: 'Best Value Care',
    features: [
      'Full body bath & blow dry',
      'Nail cutting & filing',
      'Ear cleaning',
      'Coat brushing & styling',
    ],
  },
  {
    icon: HeartPulse,
    name: 'Full Health Checkup',
    price: 1299,
    originalPrice: 1800,
    tag: 'Comprehensive Support',
    features: [
      'Complete physical exam',
      'Blood work & diagnostics',
      'Ultrasound screening',
      'Detailed health report',
      'Personalized care plan',
    ],
  },
];

export default function PricingPlans() {
  return (
    <section className="py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Background Polish to fill empty space */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10" />
      
      {/* Subtle Doodle Watermark */}
      <div className="absolute -bottom-10 -right-10 w-80 h-80 opacity-[0.03] rotate-12 pointer-events-none">
        <img src="/images/doodle-checkups.png" alt="" className="w-full h-full object-contain" />
      </div>

      <div className="container-main relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
          <SectionHeading
            title="Our Care Plans"
            subtitle="Affordable, transparent pricing so your pet gets the best care without surprises."
            centered={false}
            className="!mb-0"
          />
          <div className="hidden md:block">
            <p className="text-secondary font-black text-sm uppercase tracking-widest bg-secondary/10 px-8 py-4 rounded-full border-2 border-secondary/20 shadow-md">
              🐾 Special Care for Your Best Friends
            </p>
          </div>
        </div>

        {/* Pricing Grid - Uniform Professional Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white rounded-[2.5rem] p-8 border-2 border-border-soft shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              {/* Icon & Name */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-bg-blush text-primary flex items-center justify-center transition-all duration-500 shadow-inner group-hover:bg-primary group-hover:text-white">
                  <plan.icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-text-dark">{plan.name}</h3>
                  <span className="text-[10px] text-text-muted font-black uppercase tracking-wider">{plan.tag}</span>
                </div>
              </div>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-text-dark">₹{plan.price}</span>
                  <span className="text-lg text-red-500 line-through font-medium">₹{plan.originalPrice}</span>
                </div>
                <div className="mt-2 inline-flex items-center gap-2 bg-secondary/10 text-secondary text-[10px] font-black px-3 py-1 rounded-md">
                  SAVE ₹{plan.originalPrice - plan.price}
                </div>
              </div>

              <div className="h-px bg-border-soft mb-6" />

              {/* Features */}
              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-secondary" />
                    </div>
                    <span className="text-sm font-bold text-text-muted">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button to="/book" variant="primary" size="lg" className="w-full shadow-md hover:shadow-xl transition-all">
                Book This Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
