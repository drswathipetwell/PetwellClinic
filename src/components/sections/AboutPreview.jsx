import { useState, useEffect } from 'react';
import { motion, animate, useInView } from 'framer-motion';
import { Award } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

function Counter({ value, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const nodeRef = useState(null)[0]; // Placeholder for ref if needed, but inView is better

  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => {
        animate(0, value, {
          duration: duration,
          onUpdate: (latest) => setCount(Math.floor(latest)),
        });
      }}
    >
      {count}{suffix}
    </motion.span>
  );
}

const stats = [
  { image: '/images/doodle-vaccination.png', label: 'Pets Protected', value: 1000, suffix: '+' },
  { image: '/images/doodle-checkups.png', label: 'Healthy Consults', value: 5000, suffix: '+' },
  { image: '/images/doodle-grooming.png', label: 'Happy Clients', value: 100, suffix: '%' },
];

export default function AboutPreview() {
  return (
    <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-bg-blush">
      <div className="container-main">
        {/* Mobile Heading */}
        <div className="lg:hidden mt-8">
          <SectionHeading
            title="Meet Dr. Swathi"
            subtitle="Dedicated to the well-being of every pet that walks through our doors."
            centered={false}
          />
        </div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Doctor Image Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Background Organic Aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-secondary/5 rounded-full blur-[100px] -z-10 animate-pulse-soft" />
            
            {/* Decorative Offset Square */}
            <div className="absolute inset-0 bg-white border-2 border-border-soft rounded-[3.5rem] rotate-3 -z-10 shadow-sm" />

            {/* Main Image Container - Refined Size */}
            <div className="aspect-[3/4] max-w-[480px] mx-auto lg:mx-0 rounded-[3.5rem] overflow-hidden border-[10px] border-white shadow-2xl relative z-10 group">
              <img
                src="/images/doctor-swathi.png"
                alt="Dr. Swathi - Veterinary Surgeon at Petwell Clinic"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Inner vignette for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
            </div>

            {/* Floating Badge - Glassmorphism style - Smaller version */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -right-2 md:right-0 bg-white/90 backdrop-blur-md rounded-2xl px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white/50 z-20 flex items-center gap-3 hover:shadow-lg transition-shadow"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-light flex items-center justify-center shadow-inner shrink-0">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col pr-1">
                <span className="text-sm font-black text-text-dark leading-tight italic">Certified Veterinarian</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Desktop Heading */}
            <div className="hidden lg:block mt-8">
              <SectionHeading
                title="Meet Dr. Swathi"
                subtitle="Dedicated to the well-being of every pet that walks through our doors."
                centered={false}
              />
            </div>

            <div className="relative mb-6">
              <p className="text-text-muted leading-relaxed text-lg font-medium">
                With years of compassionate veterinary experience, Dr. Swathi
                founded Petwell Clinic with a simple mission — to provide gentle,
                expert medical care that every pet deserves.
              </p>
              
              {/* Doctor's Motto/Quote */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-6 pl-4 border-l-4 border-secondary/30 italic text-text-dark font-heading text-xl md:text-2xl"
              >
                "Every pet deserves a gentle hand and a caring heart."
              </motion.div>
            </div>

            <p className="text-text-muted leading-relaxed mb-10 text-sm">
              From routine wellness checkups to complex diagnostics, Dr. Swathi
              and her team ensure that your beloved companions receive
              personalized attention and the highest standard of veterinary
              support.
            </p>

            {/* Stats - High-Impact Typographic Design */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="relative text-center p-6 rounded-[2rem] bg-white border border-border-soft shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group"
                >
                  {/* Background Accent Blob */}
                  <div className={`absolute -top-4 -right-4 w-12 h-12 rounded-full blur-2xl opacity-20 transition-all duration-500 group-hover:scale-150 ${
                    i === 0 ? 'bg-primary' : i === 1 ? 'bg-secondary' : 'bg-sea-blue'
                  }`} />
                  
                  <p className={`text-2xl sm:text-4xl font-black mb-1 bg-clip-text text-transparent bg-gradient-to-br ${
                    i === 0 ? 'from-primary to-sea-blue' : i === 1 ? 'from-secondary to-primary' : 'from-sea-blue to-secondary'
                  }`}>
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-black text-text-muted uppercase tracking-[0.1em]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <Button to="/about" variant="primary" size="lg" className="px-10">
              Full Profile
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
