import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Sparkles,
  ScanLine,
  CalendarCheck,
  PawPrint,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  Activity,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const reasons = [
  {
    icon: Heart,
    title: 'Caring & Experienced Team',
    desc: 'Our dedicated veterinary team brings years of compassionate experience to every consultation.',
  },
  {
    icon: ClipboardCheck,
    title: 'Evidence-Based Pet Care',
    desc: 'We follow the latest veterinary research and evidence-based protocols to ensure the best outcomes for your pet.',
  },
  {
    icon: Activity,
    title: 'Advanced Surgical Care',
    desc: 'State-of-the-art surgical suites and protocols for safe, precise medical procedures.',
  },
  {
    icon: ScanLine,
    title: 'Advanced Diagnostics',
    desc: 'Modern imaging and diagnostic tools for accurate, timely health assessments.',
  },
  {
    icon: CalendarCheck,
    title: 'Easy Appointments',
    desc: 'Book online or call us — getting your pet the care they need has never been simpler.',
  },
  {
    icon: PawPrint,
    title: 'Personalized Attention',
    desc: 'Every pet is unique. We tailor our care to your pet\'s specific needs and personality.',
  },
];

export default function WhyChooseUs() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.querySelector(':first-child')?.offsetWidth || 280;
    const scrollAmount = direction === 'left' ? -(cardWidth + 20) : (cardWidth + 20);
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <section className="section-padding bg-bg-blush">
      <div className="container-main">
        <div className="flex flex-col items-center text-center mb-16">
          <SectionHeading
            badge="OUR CORE EXCELLENCE"
            title="The Petwell Standard of Care"
            subtitle="Six focused pillars of excellence that define every visit to our clinic."
            centered={true}
          />
          <div className="mt-6 inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/10">
            <PawPrint className="w-4 h-4 text-primary" />
            <p className="text-[11px] font-black text-text-muted uppercase tracking-widest leading-none">
              Trusted by 5,000+ Happy Pet Parents
            </p>
          </div>
        </div>

        {/* Unique Asymmetric Grid - New Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white p-10 rounded-tl-[80px] rounded-br-[80px] border border-border-soft hover:border-primary/20 hover:shadow-[0_20px_50px_rgba(47,74,103,0.1)] transition-all duration-500 h-full flex flex-col overflow-hidden"
            >
              {/* Background Numbering */}
              <span className="absolute -right-2 -bottom-4 text-[100px] font-black text-bg-blush/30 group-hover:text-primary/5 transition-colors duration-500 select-none italic">
                0{i + 1}
              </span>

              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-bg-blush flex items-center justify-center mb-8 group-hover:bg-primary transition-all duration-500 shadow-inner group-hover:rotate-12">
                <reason.icon className="w-8 h-8 text-primary group-hover:text-white transition-all duration-500" />
              </div>

              {/* Text Layout */}
              <div className="relative z-10 flex-1">
                <h3 className="text-xl font-black text-text-dark mb-4 leading-tight group-hover:text-primary transition-colors">
                  {reason.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed font-bold opacity-80">
                  {reason.desc}
                </p>
              </div>

              {/* Bottom decorative flourish */}
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-primary/5 rounded-tl-[40px] group-hover:bg-primary/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
