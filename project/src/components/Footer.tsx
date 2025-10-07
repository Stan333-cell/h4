import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

const Footer = () => {
  const footerSections = [
    { id: 'company', title: 'Company Info' },
    { id: 'links', title: 'Quick Links' },
    { id: 'contact', title: 'Contact Info' }
  ];

  const { ref: footerGridRef, visibleItems } = useStaggeredScrollAnimation(footerSections.length, { threshold: 0.2 });

  const handleBooking = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40758374467';
    } else {
      navigator.clipboard.writeText('0758 374 467');
      window.dispatchEvent(new CustomEvent('showToast', {
        detail: { message: 'Numărul de telefon a fost copiat!' }
      }));
    }
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="relative bg-background-alt border-t border-primary/20 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-carbon-fiber opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-background-alt via-background-gradient/50 to-background-alt/90" />
      
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
        <div ref={footerGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Company Info */}
          <div 
            className={`sm:col-span-2 lg:col-span-1 mb-6 sm:mb-8 lg:mb-0 transition-all duration-700 ${
              visibleItems[0] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <AnimatedSection animation="fade-up" delay={0}>
              <h3 className="font-poppins font-bold text-2xl sm:text-3xl text-white mb-6 sm:mb-8">
                HARMAN <span className="text-primary">Detailing</span>
              </h3>
            </AnimatedSection>
            <AnimatedSection animation="fade-up" delay={200}>
              <p className="font-inter text-text-muted mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                Harman Detailing Studio - servicii profesionale de detailing auto în Brașov/Hărman.
                Protecție ceramică, polish, PPF și curățare completă.
              </p>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={400}>
              <div className="flex space-x-4 mb-6 sm:mb-8">
                <a href="#" className="text-text-muted hover:text-primary transition-colors duration-200">
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a href="#" className="text-text-muted hover:text-primary transition-colors duration-200">
                  <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </AnimatedSection>
          </div>

          {/* Quick Links */}
          <div 
            className={`transition-all duration-700 ${
              visibleItems[1] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            <AnimatedSection animation="fade-up" delay={0}>
              <h3 className="font-poppins font-semibold text-white text-base sm:text-lg mb-4 sm:mb-6">
                Link-uri Rapide
              </h3>
            </AnimatedSection>
            <AnimatedSection animation="fade-up" delay={200}>
              <ul className="space-y-2 sm:space-y-3">
                {[
                  { name: 'Servicii', href: '#services' },
                  { name: 'Prețuri', href: '#pricing' },
                  { name: 'Galerie', href: '#gallery' },
                  { name: 'Despre Noi', href: '#about' },
                  { name: 'Recenzii', href: '#reviews' },
                ].map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-text-muted hover:text-primary transition-colors duration-200 font-inter text-sm sm:text-base"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>

          {/* Contact Info */}
          <div 
            className={`transition-all duration-700 ${
              visibleItems[2] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <AnimatedSection animation="fade-up" delay={0}>
              <h3 className="font-poppins font-semibold text-white text-base sm:text-lg mb-4 sm:mb-6">
                Contact
              </h3>
            </AnimatedSection>
            <AnimatedSection animation="fade-up" delay={200}>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <span className="font-inter text-text-muted text-sm sm:text-base">
                    Brașov/Hărman, România
                  </span>
                </li>
                <li className="flex items-start">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-primary mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <a
                    href="tel:+40758374467"
                    className="font-inter text-text-muted hover:text-primary transition-colors duration-200 text-sm sm:text-base"
                  >
                    0758 374 467
                  </a>
                </li>
                <li className="flex items-start">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-primary mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <a
                    href="mailto:contact@harmandetailing.ro"
                    className="font-inter text-text-muted hover:text-primary transition-colors duration-200 text-sm sm:text-base"
                  >
                    contact@harmandetailing.ro
                  </a>
                </li>
                <li className="flex items-start">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-primary mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <div className="font-inter text-text-muted text-sm sm:text-base">
                    <div>Luni - Sâmbătă: 8:00 - 18:00</div>
                    <div>Duminică: Închis</div>
                  </div>
                </li>
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <AnimatedSection animation="fade-up" className="border-t border-primary/10 py-4 sm:py-6 relative z-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between">
            <p className="font-inter text-text-muted text-xs sm:text-sm mb-3 sm:mb-0">
              © 2025 Harman Detailing Studio. Toate drepturile rezervate.
            </p>
            <div className="flex space-x-4 sm:space-x-6">
              <a href="#" className="font-inter text-text-muted hover:text-primary text-xs sm:text-sm transition-colors duration-200">
                Termeni și Condiții
              </a>
              <a href="#" className="font-inter text-text-muted hover:text-primary text-xs sm:text-sm transition-colors duration-200">
                Politica de Confidențialitate
              </a>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </footer>
  );
};

export default Footer;