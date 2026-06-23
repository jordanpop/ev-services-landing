import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

export default function BlogSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;

    if (!section || !title || !cards) return;

    const cardElements = cards.querySelectorAll('.blog-card');

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        title,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards stagger animation
      cardElements.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Parallax on card image
        const img = card.querySelector('img');
        if (img) {
          gsap.to(img, {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const posts = [
    {
      image: '/images/blog_1.jpg',
      title: t('blog.post1.title'),
      category: t('blog.post1.category'),
      time: t('blog.post1.time'),
      slug: 'what-is-personal-branding',
    },
    {
      image: '/images/blog_2.jpg',
      title: t('blog.post2.title'),
      category: t('blog.post2.category'),
      time: t('blog.post2.time'),
      slug: 'how-to-position-yourself',
    },
    {
      image: '/images/blog_3.jpg',
      title: t('blog.post3.title'),
      category: t('blog.post3.category'),
      time: t('blog.post3.time'),
      slug: 'elite-voice-method',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="relative bg-[#05060B] py-16 sm:py-20 lg:py-32 z-[80]"
    >
      <div className="absolute inset-0 bg-gradient-overlay" />

      <div className="relative w-full px-4 sm:px-6 lg:px-12">
        {/* Title */}
        <div ref={titleRef} className="mb-8 sm:mb-12 lg:mb-16 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4F6FF] leading-[1.1] tracking-[0.04em] mb-3 sm:mb-4">
            {t('blog.title')}
          </h2>
          <p className="text-sm sm:text-base text-[#A7B0C8] max-w-md mx-auto lg:mx-0">
            {t('blog.subtitle')}
          </p>
        </div>

        {/* Blog Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
        >
          {posts.map((post, index) => (
            <Link
              key={index}
              to={`/blog/${post.slug}`}
              className="blog-card group relative h-[40vh] sm:h-[45vh] lg:h-[52vh] rounded-[22px] overflow-hidden cursor-pointer"
              style={{ boxShadow: '0 24px 70px rgba(0,0,0,0.45)' }}
            >
              {/* Image */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title as string}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05060B]/90 via-[#05060B]/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                {/* Category Pill */}
                <span className="inline-block px-2 sm:px-3 py-1 rounded-full border border-[#D4A23A]/50 text-xs font-medium text-[#D4A23A] mb-2 sm:mb-3">
                  {post.category}
                </span>

                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#F4F6FF] mb-1 sm:mb-2 group-hover:text-[#D4A23A] transition-colors duration-300 line-clamp-2">
                  {post.title}
                </h3>

                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#A7B0C8]">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{post.time}</span>
                </div>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 rounded-[22px] border border-[#D4A23A]/0 group-hover:border-[#D4A23A]/40 transition-all duration-500" />
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-8 sm:mt-10 text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#D4A23A] hover:text-[#F4D03F] transition-colors duration-300 text-sm font-medium"
          >
            {t('blog.link')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
