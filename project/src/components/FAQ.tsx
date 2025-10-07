import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Cât durează un serviciu de detailing complet?',
      answer: 'Durata depinde de serviciul ales. Un detailing interior/exterior complet durează 4-6 ore, în timp ce serviciile de corecție vopsea și polish pot dura 6-10 ore. Te vom informa exact despre timpul necesar când programezi.',
    },
    {
      question: 'Unde vă aflați și oferiți serviciu mobil?',
      answer: 'Ne aflăm în Brașov/Hărman. Pentru servicii complexe precum protecție ceramică, polish faruri și PPF, recomandăm să vii la sediul nostru pentru cele mai bune rezultate.',
    },
    {
      question: 'Ce servicii de curățare interior oferiți?',
      answer: 'Oferim curățare în profunzime cu eliminare pete de pe scaune, mochetă și plafon. Includem și ozonizare habitaclu care elimină bacteriile și mirosurile neplăcute pentru un interior proaspăt și igienizat.',
    },
    {
      question: 'Ce este protecția ceramică și cât durează?',
      answer: 'Protecția ceramică este un strat protector aplicat pe caroserie care oferă protecție împotriva zgârieturilor, UV și murdăriei. Durabilitatea depinde de întreținere și poate dura câțiva ani cu îngrijire corectă.',
    },
    {
      question: 'Oferiți servicii de restaurare piele?',
      answer: 'Da! Oferim restaurare profesională pentru elementele din piele: volan, cotieră și scaune. Procesul include curățare profundă, reparare și protecție pentru a reda aspectul original.',
    },
    {
      question: 'Ce este folie PPF și de ce este importantă?',
      answer: 'PPF (Paint Protection Film) este o folie transparentă aplicată pe caroserie care protejează vopseaua împotriva zgârieturilor, ciobituri de piatră și uzură. Este investiția ideală pentru protejarea pe termen lung a mașinii tale.',
    },
  ];

  const { ref: faqsRef, visibleItems } = useStaggeredScrollAnimation(faqs.length, { threshold: 0.1 });

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 bg-gradient-to-br from-background via-background-gradient to-background-alt overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-carbon-fiber opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background-gradient/90 to-background-alt/95" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-spotlight opacity-40" />
      <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-primary/8 rounded-full blur-2xl animate-float opacity-50" />
      
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection className="text-center mb-12 sm:mb-16 lg:mb-20 relative z-10">
          <AnimatedSection animation="fade-up" delay={0}>
            <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 px-4">
              Întrebări <span className="text-primary">Frecvente</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={200}>
            <p className="font-inter text-sm sm:text-base lg:text-lg text-text-muted max-w-2xl mx-auto mt-4 sm:mt-6 px-4">
              Răspunsuri la cele mai comune întrebări despre serviciile noastre
            </p>
          </AnimatedSection>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto relative z-10">
          <div ref={faqsRef} className="space-y-4 sm:space-y-6">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`bg-card-elevated/90 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-elevated border border-card-glass hover:border-primary/20 transition-all duration-700 ${
                  visibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-primary/5 transition-all duration-200 rounded-xl sm:rounded-2xl"
                >
                  <h3 className="font-poppins font-semibold text-base sm:text-lg text-white pr-3 sm:pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown 
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-primary transition-transform duration-200 flex-shrink-0 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                
                {openIndex === index && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <p className="font-inter text-text-muted leading-relaxed text-sm sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;