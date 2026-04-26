import { motion } from 'framer-motion';
import { Phone, Stethoscope, ScanLine, Heart, ShieldCheck } from 'lucide-react';
import Button from '@/components/ui/Button';
import { clinicInfo } from '@/data/siteConfig';

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden flex flex-col justify-between">
      {/* 1. Full Background (Unfiltered, Natural Scale) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-bg-blush">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-full"
        >
          <img
            src="/images/hero-combined-wide.png"
            alt="Happy Clinic Pets"
            className="w-full h-full object-cover object-[82%_77%] lg:object-[90%_45%] transition-all duration-700"
          />
          {/* Very Subtle Vignette for Text Stability */}
          <div className="absolute inset-0 bg-gradient-to-r from-bg-blush/80 via-transparent to-transparent z-10 lg:hidden" />
          <div className="absolute inset-0 bg-black/5 z-10" />
        </motion.div>
      </div>

      {/* 2. Top-Left Headline Block (Floating Look) */}
      <div className="relative z-30 pt-20 sm:pt-32 lg:pt-44 px-5 sm:px-12 lg:px-24 xl:px-44">
        <div className="flex flex-col items-start w-full max-w-[600px] lg:max-w-[1000px] space-y-4 sm:space-y-8">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl sm:text-8xl lg:text-[9rem] xl:text-[10rem] font-black text-text-dark leading-[0.85] font-heading tracking-[-0.05em] drop-shadow-sm"
            style={{ textShadow: '0 2px 4px rgba(255,255,255,0.4)' }}
          >
            Trusted <span className="text-secondary">Care</span> <br />
            <span className="text-secondary tracking-tighter">For Every Pet</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg sm:text-xl lg:text-2xl text-text-muted leading-relaxed max-w-[650px] font-bold drop-shadow-sm relative z-10"
            style={{ textShadow: '0 0 15px rgba(255,255,255,0.9)' }}
          >
            Because they're more than just pets. They're family. Petwell Clinic provides expert care for the companions you love.
          </motion.p>
        </div>
      </div>

      {/* 3. Bottom Action Buttons Block */}
      <div className="relative z-30 px-5 sm:px-12 lg:px-24 xl:px-44 pb-12 sm:pb-20 lg:pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 sm:gap-5 w-full sm:w-auto"
        >
          <Button 
            to="/book" 
            size="lg" 
            variant="primary"
            className="!rounded-full text-lg px-8 sm:px-12 py-4 sm:py-5 font-black shadow-2xl hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
          >
            Book Appointment
          </Button>
          <Button
            href={`tel:${clinicInfo.phone}`}
            size="lg"
            icon={Phone}
            variant="secondary"
            className="!rounded-full text-lg px-8 sm:px-12 py-4 sm:py-5 font-black shadow-2xl transition-all whitespace-nowrap flex items-center justify-center translate-y-0"
          >
            Call Clinic
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
