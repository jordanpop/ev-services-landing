import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Quote } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export default function ResultsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) return;

    const stats = content.querySelectorAll('.stat-item');
    const quote = content.querySelector('.quote-block');
    const isMobile = window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      if (isMobile) {
        gsap.fromTo(
          [image, ...stats, quote],
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      } else {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=130%',
            pin: true,
            scrub: 0.6,
          },
        });

        scrollTl.fromTo(
          image,
          { opacity: 0, x: '-55vw' },
          { opacity: 1, x: 0, ease: 'none' },
          0
        );

        stats.forEach((stat, index) => {
          scrollTl.fromTo(
            stat,
            { opacity: 0, y: 24, scale: 0.98 },
            { opacity: 1, y: 0, scale: 1, ease: 'none' },
            index * 0.05
          );
        });

        scrollTl.fromTo(
          quote,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, ease: 'none' },
          0.12
        );

        scrollTl.fromTo(
          image,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '-18vw', ease: 'power2.in' },
          0.7
        );

        stats.forEach((stat) => {
          scrollTl.fromTo(
            stat,
            { opacity: 1, y: 0 },
            { opacity: 0, y: -14, ease: 'power2.in' },
            0.7
          );
        });

        scrollTl.fromTo(
          quote,
          { opacity: 1, y: 0 },
          { opacity: 0, y: -10, ease: 'power2.in' },
          0.7
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: t('results.stat1'), label: t('results.stat1.label') },
    { value: t('results.stat2'), label: t('results.stat2.label') },
    { value: t('results.stat3'), label: t('results.stat3.label') },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#05060B] min-h-screen lg:flex lg:items-center py-16 sm:py-20 lg:py-0 z-50"
    >
      <div className="absolute inset-0 bg-gradient-overlay" />

      <div className="relative w-full px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          {/* Left Image */}
          <div
            ref={imageRef}
            className="w-full lg:w-[40vw] h-[35vh] sm:h-[40vh] lg:h-[64vh] rounded-[22px] overflow-hidden"
            style={{ boxShadow: '0 24px 70px rgba(0,0,0,0.45)' }}
          >
            <img
              src="/images/results_photo.jpg"
              alt="Results"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div
            ref={contentRef}
            className="w-full lg:w-[40vw] lg:ml-[8vw]"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6 mb-6 sm:mb-10">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-gold mb-1 sm:mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[#A7B0C8]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div className="quote-block relative bg-[#0B0E1A]/60 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-[#D4A23A]/10">
              <Quote className="absolute top-3 left-3 sm:top-4 sm:left-4 w-6 h-6 sm:w-8 sm:h-8 text-[#D4A23A]/30" />
              <p className="text-base sm:text-lg lg:text-xl text-[#F4F6FF] italic mb-3 sm:mb-4 pl-8 sm:pl-10">
                {t('results.quote')}
              </p>
              <p className="text-xs sm:text-sm text-[#A7B0C8] pl-8 sm:pl-10">
                {t('results.attribution')}
              </p>
            </div>

            {/* CTA */}
            <a
              href="/blog"
              className="inline-flex items-center gap-2 mt-4 sm:mt-6 text-[#D4A23A] hover:text-[#F4D03F] transition-colors duration-300 text-sm font-medium"
            >
              {t('results.cta')}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
