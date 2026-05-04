import { Helmet } from 'react-helmet-async';
import PricingPlans from '@/components/sections/PricingPlans';
import { motion } from 'framer-motion';

export default function Pricing() {
  return (
    <>
      <Helmet>
        <title>Pricing Plans – Petwell Clinic</title>
        <meta
          name="description"
          content="Affordable and transparent pricing for veterinary consultations, pet grooming, and diagnostic services at Petwell Clinic."
        />
      </Helmet>

      <div className="pt-24 lg:pt-32">
        <section className="py-16 bg-primary text-white text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-gold/30 blur-[120px] rounded-full" />
          </div>
          <div className="container-main relative z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black mb-6"
            >
              Transparent Pricing
            </motion.h1>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto">
              Premium clinical care shouldn't be a mystery. We provide clear, affordable plans for every pet's needs.
            </p>
          </div>
        </section>

        {/* Reuse the PricingPlans component but we can pass a prop if we want it to look different */}
        <PricingPlans isPage={true} />
      </div>
    </>
  );
}
