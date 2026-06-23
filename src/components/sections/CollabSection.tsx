import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP_COMMUNITY } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

export default function CollabSection() {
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
    const cta = content.querySelector('.cta-button');
    const isMobile = window.innerWidth < 1024;

    const ctx = gsap.context(() => {
      if (isMobile) {
        gsap.fromTo(
          [image, headline, body, cta],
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

        scrollTl.fromTo(
          headline,
          { opacity: 0, x: '18vw' },
          { opacity: 1, x: 0, ease: 'none' },
          0
        );

        scrollTl.fromTo(
          body,
          { opacity: 0, x: '14vw' },
          { opacity: 1, x: 0, ease: 'none' },
          0.08
        );

        scrollTl.fromTo(
          cta,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, ease: 'none' },
          0.15
        );

        scrollTl.fromTo(
          image,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '-18vw', ease: 'power2.in' },
          0.7
        );

        scrollTl.fromTo(
          headline,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '10vw', ease: 'power2.in' },
          0.7
        );

        scrollTl.fromTo(
          body,
          { opacity: 1, x: 0 },
          { opacity: 0, x: '6vw', ease: 'power2.in' },
          0.7
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="collaboration"
      className="relative bg-[#05060B] min-h-screen lg:flex lg:items-center py-16 sm:py-20 lg:py-0 z-[70]"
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
              src="/images/collab_photo.jpg"
              alt="Collaboration"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div
            ref={contentRef}
            className="w-full lg:w-[40vw] lg:ml-[8vw] text-center lg:text-left"
          >
            <h2 className="headline text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F6FF] leading-[1.1] tracking-[0.04em] mb-4 sm:mb-6">
              {t('collab.headline')}
            </h2>

            <p className="body-text text-sm sm:text-base text-[#A7B0C8] mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0">
              {t('collab.body')}
            </p>

            {/* CTA */}
            <a
              href={WHATSAPP_COMMUNITY}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button btn-primary inline-flex items-center gap-2"
            >
              {t('collab.cta')}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
