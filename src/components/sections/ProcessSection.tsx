import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Lightbulb, Settings, TrendingUp, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP_COMMUNITY } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { icon: Search, key: 'step1' },
  { icon: Lightbulb, key: 'step2' },
  { icon: Settings, key: 'step3' },
  { icon: TrendingUp, key: 'step4' },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const line = lineRef.current;

    if (!section || !image || !content || !line) return;

    const stepItems = content.querySelectorAll('.step-item');
    const title = content.querySelector('.section-title');
    const isMobile = window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      if (isMobile) {
        // Simple fade-in for mobile
        gsap.fromTo(
          [image, title, ...stepItems],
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
        // Desktop scroll animation
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=140%',
            pin: true,
            scrub: 0.6,
          },
        });

        // ENTRANCE (0% - 30%)
        scrollTl.fromTo(
          image,
          { opacity: 0, x: '-55vw', scale: 0.98 },
          { opacity: 1, x: 0, scale: 1, ease: 'none' },
          0
        );

        scrollTl.fromTo(
          title,
          { opacity: 0, x: '18vw' },
          { opacity: 1, x: 0, ease: 'none' },
          0
        );

        stepItems.forEach((item, index) => {
          scrollTl.fromTo(
            item,
            { opacity: 0, x: '18vw', y: 18 },
            { opacity: 1, x: 0, y: 0, ease: 'none' },
            0.1 + index * 0.06
          );
        });

        scrollTl.fromTo(
          line,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none' },
          0.15
        );

        // EXIT (70% - 100%)
        scrollTl.fromTo(
          image,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '-18vw', ease: 'power2.in' },
          0.7
        );

        scrollTl.fromTo(
          title,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '10vw', ease: 'power2.in' },
          0.7
        );

        stepItems.forEach((item) => {
          scrollTl.fromTo(
            item,
            { opacity: 1, y: 0 },
            { opacity: 0, y: -12, ease: 'power2.in' },
            0.7
          );
        });

        scrollTl.fromTo(
          line,
          { scaleY: 1, opacity: 1 },
          { scaleY: 0.2, opacity: 0, ease: 'power2.in' },
          0.7
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative bg-[#05060B] min-h-screen lg:flex lg:items-center py-16 sm:py-20 lg:py-0 z-30"
    >
      <div className="absolute inset-0 bg-gradient-overlay" />

      <div className="relative w-full px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          {/* Left Image */}
          <div
            ref={imageRef}
            className="w-full lg:w-[44vw] h-[35vh] sm:h-[40vh] lg:h-[64vh] rounded-[22px] overflow-hidden"
            style={{ boxShadow: '0 24px 70px rgba(0,0,0,0.45)' }}
          >
            <img
              src="/images/process_photo.jpg"
              alt="Process"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div
            ref={contentRef}
            className="w-full lg:w-[40vw] lg:ml-[6vw]"
          >
            <h2 className="section-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4F6FF] leading-[1.1] tracking-[0.04em] mb-6 sm:mb-10 text-center lg:text-left">
              {t('process.title')}
            </h2>

            {/* Steps */}
            <div className="relative">
              {/* Connector Line */}
              <div
                ref={lineRef}
                className="absolute left-[15px] sm:left-[19px] top-6 sm:top-8 bottom-6 sm:bottom-8 w-[2px] bg-gradient-to-b from-[#D4A23A] via-[#D4A23A] to-transparent origin-top hidden sm:block"
              />

              <div className="space-y-4 sm:space-y-6">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={index}
                      className="step-item flex items-start gap-3 sm:gap-5"
                    >
                      <div className="relative z-10 flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0B0E1A] border border-[#D4A23A]/40 flex items-center justify-center">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4A23A]" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-[#F4F6FF] mb-0.5 sm:mb-1">
                          {t(`process.${step.key}.title`)}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#A7B0C8]">
                          {t(`process.${step.key}.desc`)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <a
              href={WHATSAPP_COMMUNITY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 sm:mt-8 text-[#D4A23A] hover:text-[#F4D03F] transition-colors duration-300 text-sm font-medium"
            >
              {t('process.cta')}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
