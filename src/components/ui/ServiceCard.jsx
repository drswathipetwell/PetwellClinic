import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

export default function ServiceCard({ service, index = 0 }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = service.icon;

  const hoverBg = index % 3 === 0 ? 'group-hover:bg-primary' : index % 3 === 1 ? 'group-hover:bg-secondary' : 'group-hover:bg-sea-blue';
  const hoverText = index % 3 === 0 ? 'group-hover:text-primary' : index % 3 === 1 ? 'group-hover:text-secondary' : 'group-hover:text-sea-blue';

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
      className="group relative bg-white rounded-3xl overflow-hidden border-2 border-border-soft hover:border-secondary/30 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-default h-full flex flex-col"
    >
      {/* Doodle Area */}
      <div className="relative aspect-square overflow-hidden bg-bg-blush m-3 rounded-2xl shrink-0">
        {service.image ? (
          <motion.img 
            src={service.image} 
            alt={service.title}
            className="w-full h-full object-contain p-4 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center opacity-20">
            <Icon className="w-16 h-16 text-primary" />
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="px-5 pb-5 pt-2 flex-1 flex flex-col items-center text-center">
        <h3 className={`text-base font-bold text-text-dark mb-2 ${hoverText} transition-colors duration-300`}>
          {service.title}
        </h3>
        
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-4 px-1">
                {service.shortDesc}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Toggle Button */}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-auto px-4 py-1.5 rounded-full bg-primary/5 hover:bg-primary hover:text-white text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 cursor-pointer border border-transparent hover:border-primary shadow-sm"
        >
          {isExpanded ? (
            <>Hide Info <ChevronUp className="w-3 h-3" /></>
          ) : (
            <>Learn More <ChevronDown className="w-3 h-3" /></>
          )}
        </button>
      </div>
    </motion.div>
  );
}

