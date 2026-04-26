import { Helmet } from 'react-helmet-async';
import Hero from '@/components/sections/Hero';
import ServicesPreview from '@/components/sections/ServicesPreview';
import PricingPlans from '@/components/sections/PricingPlans';
import AboutPreview from '@/components/sections/AboutPreview';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import GalleryPreview from '@/components/sections/GalleryPreview';
import Testimonials from '@/components/sections/Testimonials';
import BookingCTA from '@/components/sections/BookingCTA';
import ContactPreview from '@/components/sections/ContactPreview';
import BrandBanner from '@/components/sections/BrandBanner';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Petwell Clinic – Trusted Care For Every Pet</title>
        <meta
          name="description"
          content="Petwell Clinic provides trusted veterinary care for every pet. Professional diagnostics, grooming, and emergency support for your pets."
        />
      </Helmet>

      <Hero />
      <ServicesPreview />
      <AboutPreview />
      <PricingPlans />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
      <BookingCTA />
      <BrandBanner />
      <ContactPreview />
    </>
  );
}
