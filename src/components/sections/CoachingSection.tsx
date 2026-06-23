import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP_COMMUNITY } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

export default function CoachingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) return;

    const headline = content.querySelector('.headline');
    const body = content.querySelector('.body-text');
    const bullets = content.querySelectorAll('.bullet-item');
    const cta = content.querySelector('.cta-button');
    const isMobile = window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      if (isMobile) {
        gsap.fromTo(
          [headline, body, ...bullets, cta, image],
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
          { opacity: 0, x: '55vw' },
          { opacity: 1, x: 0, ease: 'none' },
          0
        );

        scrollTl.fromTo(
          headline,
          { opacity: 0, x: '-10vw' },
          { opacity: 1, x: 0, ease: 'none' },
          0
        );

        scrollTl.fromTo(
          body,
          { opacity: 0, x: '-8vw' },
          { opacity: 1, x: 0, ease: 'none' },
          0.05
        );

        bullets.forEach((bullet, index) => {
          scrollTl.fromTo(
            bullet,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, ease: 'none' },
            0.1 + index * 0.05
          );
        });

        scrollTl.fromTo(
          cta,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, ease: 'none' },
          0.2
        );

        scrollTl.fromTo(
          image,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '18vw', ease: 'power2.in' },
          0.7
        );

        scrollTl.fromTo(
          headline,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '-6vw', ease: 'power2.in' },
          0.7
        );

        scrollTl.fromTo(
          body,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '-4vw', ease: 'power2.in' },
          0.7
        );

        bullets.forEach((bullet) => {
          scrollTl.fromTo(
            bullet,
            { opacity: 1, y: 0 },
            { opacity: 0, y: -10, ease: 'power2.in' },
            0.7
          );
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const bullets = ['bullet1', 'bullet2', 'bullet3'];

  return (
    <section
      ref={sectionRef}
      id="coaching"
      className="relative bg-[#05060B] min-h-screen lg:flex lg:items-center py-16 sm:py-20 lg:py-0 z-[60]"
    >
      <div className="absolute inset-0 bg-gradient-overlay" />

      <div className="relative w-full px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-0">
          {/* Left Content */}
          <div
            ref={contentRef}
            className="w-full lg:w-[44vw] lg:pr-8 text-center lg:text-left"
          >
            <h2 className="headline text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-[#F4F6FF] leading-[1.1] tracking-[0.04em] mb-4 sm:mb-6">
              {t('coaching.headline')}
            </h2>

            <p className="body-text text-sm sm:text-base text-[#A7B0C8] mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0">
              {t('coaching.body')}
            </p>

            {/* Bullets */}
            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {bullets.map((bullet, index) => (
                <div
                  key={index}
                  className="bullet-item flex items-center gap-2 sm:gap-3 justify-center lg:justify-start"
                >
                  <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#D4A23A]/20 flex items-center justify-center">
                    <Check className="w-3 h-3 sm:w-4 sm:h-4 text-[#D4A23A]" />
                  </div>
                  <span className="text-sm sm:text-base text-[#F4F6FF]">{t(`coaching.${bullet}`)}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href={WHATSAPP_COMMUNITY}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button btn-primary inline-flex items-center gap-2"
            >
              {t('coaching.cta')}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right Image */}
          <div
            ref={imageRef}
            className="w-full lg:w-[40vw] h-[35vh] sm:h-[40vh] lg:h-[64vh] rounded-[22px] overflow-hidden lg:ml-auto"
            style={{ boxShadow: '0 24px 70px rgba(0,0,0,0.45)' }}
          >
            <img
              src="/images/coaching_photo.jpg"
              alt="Coaching"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
