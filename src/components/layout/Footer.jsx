import { Link } from 'react-router-dom';
import {
  PawPrint,
  Phone,
  Mail,
  MapPin,
  Heart,
} from 'lucide-react';
import { navigation, clinicInfo } from '@/data/siteConfig';

// Custom Brand Icons (High-Fidelity SVGs to avoid library version issues)
const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.11 1 12 1 12s0 3.89.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.89 23 12 23 12s0-3.89-.46-5.58z"></path>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon>
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A1A1E] text-white overflow-hidden relative">
      {/* Decorative top pulse */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      {/* Main Footer */}
      <div className="container-main section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white">
                <img 
                  src="/images/petwell_logo.jpeg" 
                  alt="Petwell Clinic Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-lg font-bold font-[var(--font-heading)]">
                {clinicInfo.name}
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              {clinicInfo.subtitle}. Trusted by pet parents for compassionate,
              professional veterinary care.
            </p>
            <div className="flex gap-3">
              {[
                { icon: InstagramIcon, href: clinicInfo.social.instagram },
                { icon: FacebookIcon, href: clinicInfo.social.facebook },
                { icon: YoutubeIcon, href: clinicInfo.social.youtube },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-primary transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-5 text-white/90">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-gray-400 hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold mb-5 text-white/90">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <Phone className="w-4 h-4 mt-0.5 text-white shrink-0" />
                <a href={`tel:${clinicInfo.phone}`} className="hover:text-primary transition-colors">{clinicInfo.phone}</a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <Mail className="w-4 h-4 mt-0.5 text-white shrink-0" />
                <a href={`mailto:${clinicInfo.email}`} className="hover:text-primary transition-colors">{clinicInfo.email}</a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-white shrink-0" />
                <span>{clinicInfo.address}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold mb-5 text-white/90">
              Clinic Hours
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-gray-400">
              <li className="flex justify-between">
                <span>Mon – Fri</span>
                <span className="text-white/80">{clinicInfo.hours.weekdays}</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-white/80">{clinicInfo.hours.saturday}</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white/80">{clinicInfo.hours.sunday}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-main flex flex-col md:flex-row items-center justify-between py-5 gap-3 text-xs text-gray-500">
          <p>
            © {currentYear} {clinicInfo.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" />{' '}
            for pets everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
