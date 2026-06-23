import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP_COMMUNITY } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const headline = headlineRef.current;

    if (!section || !image || !text || !headline) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline({ delay: 0.3 });

      // Image entrance
      loadTl.fromTo(
        image,
        { opacity: 0, x: '-12vw', scale: 0.96 },
        { opacity: 1, x: 0, scale: 1, duration: 1.1, ease: 'power2.out' }
      );

      // Headline lines stagger
      const headlineLines = headline.querySelectorAll('.headline-line');
      loadTl.fromTo(
        headlineLines,
        { opacity: 0, y: 24, rotateX: 18 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.08, ease: 'power2.out' },
        '-=0.7'
      );

      // Subheadline and CTAs
      loadTl.fromTo(
        text.querySelectorAll('.fade-in'),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out' },
        '-=0.4'
      );

      // Only apply scroll animations on desktop
      const isMobile = window.innerWidth < 1024;
      if (!isMobile) {
        // Scroll-driven animation (Hero: scroll controls EXIT only)
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=130%',
            pin: true,
            scrub: 0.6,
            onLeaveBack: () => {
              // Reset all hero elements when scrolling back to top
              gsap.set(image, { opacity: 1, x: 0, scale: 1 });
              gsap.set(text, { opacity: 1, x: 0 });
              gsap.set(headlineLines, { opacity: 1, y: 0 });
            },
          },
        });

        // EXIT (70% - 100%)
        scrollTl.fromTo(
          image,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        );

        scrollTl.fromTo(
          text,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in' },
          0.7
        );

        scrollTl.fromTo(
          headlineLines,
          { y: 0 },
          { y: '-6vh', ease: 'power2.in' },
          0.75
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#05060B] min-h-screen flex items-center pt-20 lg:pt-0 z-10"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-overlay" />

      <div className="relative w-full px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          {/* Left Image Card */}
          <div
            ref={imageRef}
            className="w-full lg:w-[40vw] h-[35vh] sm:h-[40vh] md:h-[45vh] lg:h-[64vh] rounded-[22px] overflow-hidden shadow-2xl"
            style={{ boxShadow: '0 24px 70px rgba(0,0,0,0.45)' }}
          >
            <img
              src="/images/hero_portrait.jpg"
              alt="EV Group"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Text Block */}
          <div
            ref={textRef}
            className="w-full lg:w-[40vw] lg:ml-[8vw] flex flex-col text-center lg:text-left"
          >
            {/* Micro Label */}
            <span className="font-mono text-xs tracking-[0.14em] text-[#D4A23A] mb-4 sm:mb-6 fade-in">
              {t('hero.label')}
            </span>

            {/* Headline */}
            <div ref={headlineRef} className="mb-4 sm:mb-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#F4F6FF] leading-[1.05] tracking-[0.04em]">
                <span className="headline-line block">{t('hero.headline1')}</span>
                <span className="headline-line block">{t('hero.headline2')}</span>
                <span className="headline-line block text-gradient-gold">{t('hero.headline3')}</span>
              </h1>
              <div className="gold-underline mt-4 mx-auto lg:mx-0" />
            </div>

            {/* Subheadline */}
            <p className="text-sm sm:text-base lg:text-lg text-[#A7B0C8] max-w-md mx-auto lg:mx-0 mb-6 sm:mb-8 fade-in">
              {t('hero.subheadline')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 fade-in justify-center lg:justify-start">
              <a
                href={WHATSAPP_COMMUNITY}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                {t('hero.cta_primary')}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="btn-secondary inline-flex items-center justify-center"
              >
                {t('hero.cta_secondary')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
