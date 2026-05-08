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
import LocalSEOSection from '@/components/sections/LocalSEOSection';
import BrandBanner from '@/components/sections/BrandBanner';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Best Pet Veterinary Clinic in Hyderabad | Petwell Clinic Malkajgiri</title>
        <meta
          name="description"
          content="Petwell Clinic is a top-rated vet clinic in Anandbagh, Secunderabad. We offer expert pet care, diagnostics, and grooming in Hyderabad and Malkajgiri area."
        />
        <link rel="canonical" href="https://thepetwellclinic.com/" />
      </Helmet>

      <Hero />
      <ServicesPreview />
      <AboutPreview />
      <PricingPlans />
      <WhyChooseUs />
      <LocalSEOSection />
      <GalleryPreview />
      <Testimonials />
      <BookingCTA />
      <BrandBanner />
      <ContactPreview />
    </>
  );
}
