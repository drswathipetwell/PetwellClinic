import { motion } from 'framer-motion';
import { PawPrint } from 'lucide-react';

export default function BrandBanner() {
  return (
    <div className="bg-secondary py-5 overflow-hidden whitespace-nowrap">
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{ 
          duration: 60, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex items-center gap-12 sm:gap-24 w-max"
      >
        {/* We repeat the content 4 times to ensure no gaps during loop */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 sm:gap-24">
            <h2 className="!text-white text-base md:text-xl font-black tracking-[0.2em] uppercase flex items-center gap-4">
              <PawPrint className="w-5 h-5 text-white/40" />
              Professional Care for Your Purr-fect Friend
            </h2>
            <h2 className="!text-white text-base md:text-xl font-black tracking-[0.2em] uppercase flex items-center gap-4">
              <PawPrint className="w-5 h-5 text-white/40" />
              Empathetic Excellence in Veterinary Care
            </h2>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
