import { motion } from 'framer-motion';

export default function SectionHeading({
  title,
  subtitle,
  badge,
  centered = true,
  light = false,
  goldTitle = false,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}
    >
      {badge && (
        <span className={`inline-block px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] mb-4 ${
          light ? 'bg-white/20 text-white' : 'bg-primary/5 text-primary border border-primary/20'
        }`}>
          {badge}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-tight ${
          goldTitle ? '!text-accent' : light ? 'text-white' : 'text-text-dark'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base md:text-lg leading-relaxed ${centered ? 'mx-auto' : ''
            } ${light ? 'text-white/80' : 'text-text-muted'}`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r ${light ? 'from-white/40 to-white/10' : 'from-primary to-sea-blue'
          } ${centered ? 'mx-auto' : ''}`}
      />
    </motion.div>
  );
}
