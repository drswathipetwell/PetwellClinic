import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Clock,
  MapPin,
  PawPrint,
  Star,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { clinicInfo } from '@/data/siteConfig';

// Custom WhatsApp Logo SVG
const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const contactItems = [
  {
    icon: Phone,
    title: 'Call Us',
    content: clinicInfo.phone,
    href: `tel:${clinicInfo.phone}`,
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: WhatsAppIcon,
    title: 'WhatsApp',
    content: 'Chat with us',
    href: `https://wa.me/${clinicInfo.whatsapp}`,
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Clock,
    title: 'Clinic Hours',
    content: `Mon–Fri: ${clinicInfo.hours.weekdays}`,
    sub: `Sat: ${clinicInfo.hours.saturday}`,
    color: 'bg-secondary/10 text-secondary',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    content: clinicInfo.address,
    color: 'bg-accent/20 text-amber-600',
  },
];

export default function ContactPreview() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Contact Info Info Info */}
          <div className="lg:col-span-5">
            <SectionHeading
              badge="CONNECT WITH US"
              title="Get in Touch"
              subtitle="We're here for your pet. Reach out through any of these channels — we'd love to hear from you."
              centered={false}
            />

            <div className="mt-12 space-y-10">
              {contactItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-6 group"
                >
                  <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500 shadow-inner ring-4 ring-white shadow-lg`}>
                    <item.icon className="w-7 h-7" />
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-black text-primary uppercase tracking-widest mb-1">
                      {item.title}
                    </h4>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className="text-xl md:text-2xl font-black text-text-dark hover:text-primary transition-colors block"
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-xl md:text-2xl font-black text-text-dark">{item.content}</p>
                    )}
                    
                    {item.sub && (
                      <div className="mt-2 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        <p className="text-sm font-bold text-text-muted">{item.sub}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Social Proof Metric Metric */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="pt-10 mt-10 border-t border-border-soft flex items-center gap-4"
              >
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-accent text-accent' : 'fill-accent/30 text-accent/30'}`} />
                  ))}
                </div>
                <div>
                  <p className="text-lg font-black text-text-dark leading-none">4.8 Rating</p>
                  <p className="text-xs font-bold text-primary uppercase tracking-widest mt-1">On Google (240+ Reviews)</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Interaction Action Action */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden border-2 border-border-soft shadow-2xl h-[550px] flex flex-col group bg-white"
            >
              {/* macOS Style Top Bar */}
              <div className="h-12 bg-bg-blush/80 backdrop-blur-md flex items-center px-6 justify-between border-b border-border-soft">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57] shadow-inner" />
                  <div className="w-3 h-3 rounded-full bg-[#FEBC2E] shadow-inner" />
                  <div className="w-3 h-3 rounded-full bg-[#28C840] shadow-inner" />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
                  <PawPrint className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[10px] font-black text-text-dark uppercase tracking-[0.2em]">Petwell Live Location</span>
                </div>
                <div className="w-12" /> {/* Spacer */}
              </div>

              {/* Map Iframe */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121761.79702372123!2d78.32533771311265!3d17.504832522117862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9bffc12154c1%3A0xf2522872a9aa4f5c!2sPet%20well%20clinic!5e0!3m2!1sen!2sin!4v1777206684495!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Petwell Clinic Location"
                className="transition-all duration-700"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
