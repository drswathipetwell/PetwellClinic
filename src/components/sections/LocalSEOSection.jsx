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
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading
              badge="LOCAL CARE"
              title="Serving Your Community"
              subtitle="The best pet veterinary clinic in Secunderabad, conveniently located for residents of Anandbagh and Moula Ali."
              centered={false}
            />
            
            <div className="mt-10 space-y-6">
              <p className="text-lg text-text-muted leading-relaxed font-medium">
                At <span className="text-primary font-bold">Petwell Clinic</span>, we are proud to be the trusted neighborhood vet for pet parents across Malkajgiri. Whether you live right around the corner in Anandbagh or are coming from Moula Ali, our clinic is perfectly situated to provide quick, expert care for your pets.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6">
                {areas.map((area, idx) => (
                  <div key={idx} className="bg-bg-blush rounded-2xl p-4 border border-border-soft flex flex-col items-center text-center group hover:border-gold transition-colors">
                    <MapPin className="w-5 h-5 text-gold mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-black text-text-dark uppercase tracking-tighter">{area.name}</span>
                    <span className="text-[10px] font-bold text-text-light uppercase tracking-widest mt-1">{area.distance}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square bg-bg-blush rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl relative">
              {/* This is a stylized map representation for professional aesthetic */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-gold/5" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl mb-6 animate-pulse">
                  <Map className="w-10 h-10 text-primary" />
                </div>
                <h4 className="text-2xl font-black text-text-dark mb-4 uppercase tracking-tighter">Visit Us Today</h4>
                <p className="text-sm font-bold text-text-muted leading-relaxed mb-8">
                  Sanjay apartment, 24-88/51, Anandbagh, Moula Ali, Secunderabad, Telangana 500047
                </p>
                <a 
                  href="https://maps.google.com/?q=Petwell+Clinic+Anandbagh+Secunderabad" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-primary text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-gold hover:text-primary transition-all shadow-lg"
                >
                  <Navigation className="w-4 h-4" /> Open in Google Maps
                </a>
              </div>
              
              {/* Background decorative marks */}
              <div className="absolute top-10 right-10 w-2 h-2 rounded-full bg-gold" />
              <div className="absolute bottom-20 left-20 w-3 h-3 rounded-full bg-secondary" />
              <div className="absolute top-1/2 left-1/3 w-2 h-2 rounded-full bg-primary/20" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-2xl border border-border-soft max-w-[200px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-ping" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest">Now Open</span>
              </div>
              <p className="text-[11px] font-bold text-text-muted">Accepting walk-ins for pet parents in Anandbagh.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
