import { motion } from 'framer-motion';
import { MapPin, Navigation, Map } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const areas = [
  { name: 'Anandbagh', distance: '0.2 km' },
  { name: 'Moula Ali', distance: '1.2 km' },
  { name: 'Malkajgiri', distance: '2.5 km' },
  { name: 'Safilguda', distance: '3.1 km' },
  { name: 'Sainikpuri', distance: '5.8 km' },
  { name: 'Secunderabad', distance: '4.5 km' }
];

export default function LocalSEOSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container-main">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <SectionHeading
              badge="LOCAL CARE"
              title="Serving Your Community"
              subtitle="The best pet veterinary clinic in Secunderabad, conveniently located for residents of Anandbagh and Moula Ali."
              centered={true}
            />
            
            <div className="mt-10 space-y-8">
              <p className="text-lg text-text-muted leading-relaxed font-medium max-w-3xl mx-auto">
                At <span className="text-primary font-bold">Petwell Clinic</span>, we are proud to be the trusted neighborhood vet for pet parents across Malkajgiri. Whether you live right around the corner in Anandbagh or are coming from Moula Ali, our clinic is perfectly situated to provide quick, expert care for your pets.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-8">
                {areas.map((area, idx) => (
                  <div key={idx} className="bg-bg-blush rounded-2xl p-6 border border-border-soft flex flex-col items-center text-center group hover:border-gold transition-colors">
                    <MapPin className="w-5 h-5 text-gold mb-3 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-black text-text-dark uppercase tracking-tighter">{area.name}</span>
                    <span className="text-[10px] font-bold text-text-light uppercase tracking-widest mt-1">{area.distance}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
