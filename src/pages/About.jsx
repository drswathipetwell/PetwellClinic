import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import {
  Stethoscope,
  Heart,
  Sparkles,
  Award,
  Users,
  PawPrint,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const values = [
  {
    icon: Heart,
    title: 'Care',
    desc: 'Every animal is treated with gentleness, compassion, and respect — as if they were our own.',
  },
  {
    icon: Stethoscope,
    title: 'Heal',
    desc: 'Expert veterinary treatments powered by modern diagnostics and evidence-based medicine.',
  },
  {
    icon: Sparkles,
    title: 'Thrive',
    desc: 'Helping your pets live their healthiest, happiest lives through preventive care and wellness support.',
  },
];

const trustReasons = [
  { icon: Award, label: 'Experienced & Qualified' },
  { icon: Users, label: 'Family-Friendly' },
  { icon: PawPrint, label: 'Pet-First Approach' },
  { icon: Heart, label: 'Genuine Care' },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Petwell Clinic | Top Pet Doctor in Secunderabad & Hyderabad</title>
        <meta
          name="description"
          content="Meet Dr. Swathi, leading pet doctor at Petwell Clinic in Anandbagh, Malkajgiri. Providing compassionate and expert veterinary care in Secunderabad and Hyderabad."
        />
        <link rel="canonical" href="https://thepetwellclinic.com/about" />
      </Helmet>

      {/* Classic Blue Hero Banner */}
      <section className="relative bg-gradient-to-br from-primary to-primary-dark pt-32 pb-16 md:pt-44 md:pb-24 overflow-hidden">
        <div className="container-main relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black !text-white leading-tight tracking-tight mb-6">
              Care with a <span className="!text-accent italic">Conscience</span>
            </h1>
            <p className="text-white/90 text-lg md:text-2xl max-w-2xl mx-auto font-bold leading-relaxed mb-12">
              We are more than just a clinic. We are a sanctuary of healing where medical excellence meets genuine compassion.
            </p>

            <div className="flex flex-wrap justify-center gap-8 md:gap-16 pt-10 border-t border-white/20">
              {[
                { val: '10+', label: 'Years of Care' },
                { val: '5,000+', label: 'Pets Treated' },
                { val: '4.8', label: 'Google Rating' },
              ].map((stat, i) => (
                <div key={i} className="text-center px-2">
                  <p className="text-3xl md:text-4xl font-black text-white leading-relaxed py-1">{stat.val}</p>
                  <p className="text-[10px] md:text-xs font-bold text-white/70 uppercase tracking-[0.2em] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <PawPrint className="absolute -top-10 -right-10 w-96 h-96 text-white rotate-12" />
        </div>
      </section>

      {/* The Founder Section: Clean & Respectful */}
      <section className="section-padding bg-bg-blush">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[3/4] max-w-[440px] mx-auto rounded-[3rem] overflow-hidden border-4 border-white shadow-2xl">
                <img
                  src="/images/team/doctor-swathi.png"
                  alt="Dr. Swathi"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-2 md:right-8 bg-white rounded-2xl px-6 py-4 shadow-xl border border-border-soft flex items-center gap-3">
                <Award className="w-6 h-6 text-accent" />
                <span className="text-xs font-black text-text-dark uppercase tracking-tight">
                  Lead Surgeon
                </span>
              </div>
            </motion.div>

            {/* Legacy Story */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                badge="THE FOUNDER"
                title="Meet Dr. Swathi"
                subtitle="Founder & Lead Veterinarian"
                centered={false}
              />
              <div className="mt-8 space-y-6 text-lg font-bold text-text-muted leading-relaxed opacity-80">
                <p>
                  Dr. Swathi has dedicated her career to ensuring every pet receives gentle, expert medical care. With a deep understanding of animal health and a genuine love for animals, she founded Petwell Clinic to create a space where pets feel safe and their owners feel confident.
                </p>
                <p>
                  Her clinical approach blends modern veterinary science with a compassionate touch. Whether it's a routine vaccination, a complex diagnostic procedure, or an emergency situation, Dr. Swathi treats every case with the same dedication and attention to detail.
                </p>
                <div className="pt-6 flex gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Award className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-xs font-black text-text-dark uppercase tracking-tighter">Gold Medalist</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <Users className="w-5 h-5 text-secondary" />
                    </div>
                    <span className="text-xs font-black text-text-dark uppercase tracking-tighter">Community Pillar</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy: Sculpted Cards */}
      <section className="section-padding bg-white">
        <div className="container-main">
          <SectionHeading
            badge="OUR CORE STANDARDS"
            title="The Petwell Philosophy"
            subtitle="Exceptional veterinary care is built on these three unmoving pillars."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`p-12 border-2 border-border-soft hover:border-primary/20 transition-all duration-500 hover:shadow-2xl h-full flex flex-col ${i % 2 === 0 ? 'rounded-tl-[80px] rounded-br-[80px]' : 'rounded-tr-[80px] rounded-bl-[80px]'
                  }`}
              >
                <div className="w-16 h-16 rounded-2xl bg-bg-blush flex items-center justify-center mb-8">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-black text-text-dark mb-4">
                  {value.title}
                </h3>
                <p className="text-base font-bold text-text-muted leading-relaxed opacity-80">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Mission Section */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="container-main relative z-10">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/15 rounded-full blur-[100px] -mr-64 -mt-64" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <SectionHeading
                badge="OUR COMMITMENT"
                title="Join Our Mission of Care"
                subtitle="Every pet deserves a life filled with health and happiness. We invite you to experience the Petwell standard of care today."
                centered={true}
                light={true}
                goldTitle={true}
              />
              <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button to="/book" size="lg" variant="primary" className="!rounded-full px-12">
                  Book Appointment
                </Button>
                <Button to="/services" size="lg" variant="outline" className="!rounded-full px-12 !border-white/20 !text-white hover:!bg-white/10">
                  Explore Services
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
