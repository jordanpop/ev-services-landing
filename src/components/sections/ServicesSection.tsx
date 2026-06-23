import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;

    if (!section || !title || !cards) return;

    const cardElements = cards.querySelectorAll('.service-card');
    const isMobile = window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      if (isMobile) {
        // Simple fade-in for mobile
        gsap.fromTo(
          title,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: title,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        cardElements.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              delay: index * 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      } else {
        // Desktop scroll animation
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=130%',
            pin: true,
            scrub: 0.6,
          },
        });

        // ENTRANCE (0% - 30%)
        scrollTl.fromTo(
          title,
          { opacity: 0, x: '-10vw' },
          { opacity: 1, x: 0, ease: 'none' },
          0
        );

        cardElements.forEach((card, index) => {
          scrollTl.fromTo(
            card,
            { opacity: 0, x: `${30 + index * 10}vw`, rotateZ: index % 2 === 0 ? 2 : -2 },
            { opacity: 1, x: 0, rotateZ: 0, ease: 'none' },
            index * 0.08
          );
        });

        // EXIT (70% - 100%)
        scrollTl.fromTo(
          title,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '-6vw', ease: 'power2.in' },
          0.7
        );

        cardElements.forEach((card, index) => {
          scrollTl.fromTo(
            card,
            { opacity: 1, x: 0 },
            { opacity: 0, x: `${-18 + index * 6}vw`, ease: 'power2.in' },
            0.7
          );
        });

        // Ambient float animation during settle
        cardElements.forEach((card, index) => {
          gsap.to(card, {
            y: -6,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.5,
          });
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      image: '/images/services_content.jpg',
      title: t('services.card1.title'),
      desc: t('services.card1.desc'),
    },
    {
      image: '/images/services_branding.jpg',
      title: t('services.card2.title'),
      desc: t('services.card2.desc'),
    },
    {
      image: '/images/services_coaching.jpg',
      title: t('services.card3.title'),
      desc: t('services.card3.desc'),
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-[#05060B] min-h-screen lg:flex lg:items-center py-16 sm:py-20 lg:py-0 z-20"
    >
      <div className="absolute inset-0 bg-gradient-overlay" />

      <div className="relative w-full px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
          {/* Left Title Block */}
          <div ref={titleRef} className="lg:w-[30vw] lg:pr-8 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4F6FF] leading-[1.1] tracking-[0.04em] mb-4 sm:mb-6">
              {t('services.title1')}
              <br />
              <span className="text-gradient-gold">{t('services.title2')}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A7B0C8] max-w-sm mx-auto lg:mx-0 mb-4 sm:mb-6">
              {t('services.subtitle')}
            </p>
            <a
              href="#process"
              className="inline-flex items-center gap-2 text-[#D4A23A] hover:text-[#F4D03F] transition-colors duration-300 text-sm font-medium"
            >
              {t('services.link')}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right Cards */}
          <div
            ref={cardsRef}
            className="lg:w-[58vw] lg:ml-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card relative h-[45vh] sm:h-[50vh] lg:h-[56vh] rounded-[22px] overflow-hidden group cursor-pointer"
                style={{ boxShadow: '0 24px 70px rgba(0,0,0,0.45)' }}
              >
                <img
                  src={service.image}
                  alt={service.title as string}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05060B]/85 via-[#05060B]/20 to-transparent" />
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-[#F4F6FF] mb-1 sm:mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A7B0C8]">{service.desc}</p>
                </div>
                {/* Hover Border */}
                <div className="absolute inset-0 rounded-[22px] border border-[#D4A23A]/0 group-hover:border-[#D4A23A]/40 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
