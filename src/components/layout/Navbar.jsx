import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { navigation, clinicInfo } from '@/data/siteConfig';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const isHome = location.pathname === '/';
  const showBackground = scrolled || !isHome;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${showBackground
        ? 'py-2 bg-white/95 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08)]'
        : 'py-4 bg-transparent'
        }`}
    >
      <div className="container-main">
        <nav className="flex items-center justify-between gap-8 transition-all duration-500 h-16 md:h-20">
          
          {/* BLOCK 1: Logo + Clinic Name (Left-aligned) */}
          <div className="flex items-center justify-start shrink-0">
            <Link to="/" className="flex items-center gap-3 group whitespace-nowrap">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-200 shrink-0">
                <img
                  src="/images/brand/logo.jpeg?v=2"
                  alt="Petwell Clinic Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold text-[#081D2F] font-[var(--font-heading)]">
                  {clinicInfo.name}
                </span>
              </div>
            </Link>
          </div>

          {/* BLOCK 2: Navigation Links (Center-aligned) */}
          <div className="hidden lg:flex flex-1 items-center justify-center">
            <div className="flex items-center gap-2">
              {navigation.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="relative px-5 py-2.5 text-[14px] font-bold transition-all duration-300 group whitespace-nowrap"
                  >
                    <span className={`${isActive ? 'text-white' : 'text-[#081D2F]/70 group-hover:text-[#081D2F]'} relative z-10 transition-colors`}>
                      {item.name}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute inset-0 bg-[#081D2F] rounded-full z-0 shadow-md"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* BLOCK 3: Contact Info + Button (Right-aligned) */}
          <div className="hidden lg:flex items-center justify-end gap-6 shrink-0">
            <a
              href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 text-[14px] font-black text-[#081D2F] hover:text-primary transition-all group whitespace-nowrap"
            >
              <div className="w-9 h-9 rounded-full bg-[#081D2F]/5 flex items-center justify-center group-hover:bg-[#081D2F] group-hover:text-white transition-all">
                <Phone className="w-4 h-4" />
              </div>
              <span>{clinicInfo.phone}</span>
            </a>
            <Button to="/book" className="h-11 px-6 rounded-full shadow-lg hover:shadow-xl transition-all whitespace-nowrap text-[13px] font-black bg-[#081D2F] text-white hover:scale-105 border-none uppercase tracking-wider">
              Book Appointment
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-11 h-11 flex items-center justify-center rounded-2xl text-[#081D2F] bg-[#081D2F]/5 hover:bg-[#081D2F]/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="lg:hidden absolute top-[calc(100%-8px)] left-4 right-4 bg-white shadow-2xl border border-border-soft overflow-hidden rounded-[2rem] z-50 p-6"
            >
              <div className="flex flex-col gap-2">
                {navigation.map((item, i) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={item.path}
                      className={`block px-6 py-4 rounded-2xl text-base font-black transition-all ${location.pathname === item.path
                          ? '!text-white bg-[#081D2F] shadow-lg'
                          : 'text-text-muted hover:text-[#081D2F] hover:bg-[#081D2F]/5'
                        }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <div className="mt-4 pt-6 border-t border-border-soft flex flex-col gap-4">
                  <a
                    href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-4 px-6 py-4 text-base font-black text-[#081D2F] bg-[#081D2F]/5 rounded-2xl"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#081D2F] text-white flex items-center justify-center">
                      <Phone className="w-5 h-5" />
                    </div>
                    {clinicInfo.phone}
                  </a>
                  <Button to="/book" size="lg" className="w-full h-14 !rounded-2xl shadow-xl font-black uppercase tracking-widest text-sm">
                    Book Appointment
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
