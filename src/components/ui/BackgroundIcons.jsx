import { motion } from 'framer-motion';
import { PawPrint, Heart, Bone, Bath, Scissors, Syringe } from 'lucide-react';

const icons = [
  { Icon: Bone, color: 'text-[#D4AF37]', size: 'w-12 h-12', pos: 'top-[10%] left-[5%]', opacity: 'opacity-10' },
  { Icon: PawPrint, color: 'text-primary', size: 'w-10 h-10', pos: 'top-[15%] right-[10%]', opacity: 'opacity-15' },
  { Icon: Heart, color: 'text-red-400', size: 'w-8 h-8', pos: 'bottom-[15%] left-[8%]', opacity: 'opacity-20' },
  { Icon: Bath, color: 'text-blue-400', size: 'w-14 h-14', pos: 'bottom-[10%] right-[12%]', opacity: 'opacity-10' },
  { Icon: Scissors, color: 'text-secondary', size: 'w-12 h-12', pos: 'top-[40%] right-[5%]', opacity: 'opacity-10' },
  { Icon: Syringe, color: 'text-accent', size: 'w-9 h-9', pos: 'top-[20%] left-[20%]', opacity: 'opacity-10' },
];

export default function BackgroundIcons({ sectionId }) {
  // Use sectionId to seed the pseudo-random positioning if needed, 
  // but for now we'll just use a few distinct sets.

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      {icons.map(({ Icon, color, size, pos, opacity }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          animate={{
            y: [0, i % 2 === 0 ? -10 : 10, 0],
            rotate: [0, i % 3 === 0 ? 10 : -10, 0]
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.2
          }}
          className={`absolute ${pos} ${opacity} ${color} ${size} hidden sm:block`}
        >
          <Icon className="w-full h-full" />
        </motion.div>
      ))}
    </div>
  );
}
