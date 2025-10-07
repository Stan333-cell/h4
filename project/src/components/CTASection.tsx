import React from 'react';
import { Phone, Calendar, MessageCircle } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

const CTASection = () => {
  const features = [
    { icon: Phone, title: 'Răspuns Rapid', description: 'Răspundem în maxim 2 ore' },
    { icon: Calendar, title: 'Programare Flexibilă', description: 'Găsim cea mai bună dată pentru tine' },
    { icon: MessageCircle, title: 'Consultație Gratuită', description: 'Evaluare și sfaturi fără cost' }
  ];

  const { ref: featuresGridRef, visibleItems } = useStaggeredScrollAnimation(features.length, { threshold: 0.2 });

  const handleGetQuote = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40758374467';
    } else {
      navigator.clipboard.writeText('0758 374 467');
      window.dispatchEvent(new CustomEvent('showToast', {
        detail: { message: 'Numărul de telefon a fost copiat!' }
      }));
    }
  };

  const handleScheduleVisit = () => {
    // Scroll to contact section for scheduling
    const contact = document.querySelector('#contact');
    if (contact) {
      contact.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-24 bg-gradient-to-br from-background via-background-gradient to-background-alt overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-primary/25 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-primary/15 rounded-full blur-3xl animate-spotlight"></div>
        <div className="absolute -bottom-16 left-1/3 w-48 h-48 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-10 right-1/4 w-32 h-32 bg-primary/18 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-1/4 left-1/4 w-24 h-24 bg-primary/12 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-36 h-36 bg-primary/22 rounded-full blur-3xl animate-spotlight"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <AnimatedSection className="text-center mb-12 sm:mb-16">
          <AnimatedSection animation="fade-up" delay={0}>
            <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 text-white px-4">
              Gata să Îți Transformi <span className="text-primary">Mașina?</span>
            </h2>
          </AnimatedSection>
          
          <AnimatedSection animation="fade-up" delay={200}>
            <p className="font-inter text-sm sm:text-base lg:text-lg text-text-muted mb-8 sm:mb-10 max-w-3xl mx-auto mt-4 sm:mt-6 px-4">
              Nu mai aștepta! Contactează-ne astăzi pentru o <span className="text-primary">consultație gratuită</span> și o{' '}
              <span className="text-primary">ofertă personalizată</span> pentru vehiculul tău.
            </p>
          </AnimatedSection>
          
          <AnimatedSection animation="fade-up" delay={400}>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
              <button
                onClick={handleGetQuote}
                className="w-full sm:w-auto bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all duration-300 hover:shadow-gold-lg hover:scale-105 flex items-center justify-center text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Sună Acum
              </button>
              
              <button
                onClick={handleScheduleVisit}
                className="w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-background font-poppins font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl transition-all duration-300 flex items-center justify-center text-sm sm:text-base"
              >
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Programează Vizita
              </button>
            </div>
          </AnimatedSection>
        </AnimatedSection>

        {/* Features Grid */}
        <div ref={featuresGridRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className={`text-center transition-all duration-700 ${
                  visibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-primary/10 backdrop-blur-sm rounded-full mb-3 sm:mb-4 shadow-glass">
                  <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-primary" />
                </div>
                <h3 className="font-poppins font-semibold text-lg sm:text-xl mb-2 text-white">
                  {feature.title}
                </h3>
                <p className="font-inter text-text-muted text-sm sm:text-base">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CTASection;