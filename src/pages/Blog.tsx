import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP_COMMUNITY } from '@/lib/constants';
import { useIntersectionObserver, useStaggeredAnimation } from '@/hooks/useIntersectionObserver';
import BlogDecorations from '@/components/decorations/BlogDecorations';

export default function Blog() {
  const { language } = useLanguage();

  // Intersection Observer hooks
  const heroAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.1 });
  const postsAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const ctaAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.2 });

  // Staggered animation for posts
  const postsStagger = useStaggeredAnimation(3, 150);

  const getPosts = () => language === 'zh' ? [
    {
      image: '/images/blog_1.jpg',
      title: '什麼是個人品牌？',
      category: '策略',
      time: '6 分鐘',
      slug: 'what-is-personal-branding',
      excerpt: '每一個世界頂尖的企業，其實都有一個共通點：背後都有一個強大的個人品牌。',
    },
    {
      image: '/images/blog_2.jpg',
      title: '如何找到自己的定位？',
      category: '系統',
      time: '7 分鐘',
      slug: 'how-to-position-yourself',
      excerpt: '在一個人人都在創作內容的世界，你如何脫穎而出？',
    },
    {
      image: '/images/blog_3.jpg',
      title: 'EV Group 方法論',
      category: '成長',
      time: '5 分鐘',
      slug: 'ev-group-method',
      excerpt: '內容創作無處不在。但大多數創作者面臨同樣的問題：很多內容，很少收入。',
    },
  ] : [
    {
      image: '/images/blog_1.jpg',
      title: 'What is Personal Branding?',
      category: 'Strategy',
      time: '6 min',
      slug: 'what-is-personal-branding',
      excerpt: 'Every world-class company has one thing in common: a powerful personal brand behind it.',
    },
    {
      image: '/images/blog_2.jpg',
      title: 'How to Find Your Positioning?',
      category: 'Systems',
      time: '7 min',
      slug: 'how-to-position-yourself',
      excerpt: 'In a world where everyone is creating content, how do you stand out?',
    },
    {
      image: '/images/blog_3.jpg',
      title: 'The EV Group Method',
      category: 'Growth',
      time: '5 min',
      slug: 'ev-group-method',
      excerpt: 'Content creation is everywhere. But most creators face the same problem: lots of content, little revenue.',
    },
  ];

  const posts = getPosts();

  return (
    <main className="page-dark relative min-h-screen">
      <div className="noise-overlay" />
      <BlogDecorations />

      {/* Hero - Reduced padding */}
      <section 
        ref={heroAnim.ref}
        className="relative pt-20 pb-12 lg:pt-24 lg:pb-16"
      >
        <div className="relative layout-container z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span 
              className={`text-label mb-6 block transition-all duration-800 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              EV GROUP
            </span>
            <h1 
              className={`text-h1 font-bold text-white mb-6 transition-all duration-800 delay-100 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' ? '最新觀點' : 'Latest Insights'}
            </h1>
            <p 
              className={`text-body max-w-2xl mx-auto transition-all duration-800 delay-200 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' 
                ? '探索個人品牌、內容創作和數碼行銷的深度文章。'
                : 'Explore in-depth articles on personal branding, content creation, and digital marketing.'}
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section 
        ref={postsAnim.ref}
        className="section relative"
      >
        <div className="relative layout-container z-10">
          <div className="max-w-6xl mx-auto">
            <div 
              ref={postsStagger.containerRef}
              className="layout-grid layout-grid--3"
            >
              {posts.map((post, index) => (
                <Link
                  key={index}
                  to={`/blog/${post.slug}`}
                  className={`card overflow-hidden card-hover group transition-all duration-700 ${
                    postsStagger.visibleItems[index] 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  <div className="aspect-video bg-gradient-to-br from-[#1a1d2e] to-[#0a0a0a] overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        {post.time}
                      </span>
                    </div>
                    <h3 className="text-h4 font-bold text-white mb-3 group-hover:text-orange-500 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-body-sm text-gray-400 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-orange-500 text-sm font-medium group-hover:gap-3 transition-all">
                      {language === 'zh' ? '閱讀更多' : 'Read More'}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section 
        ref={ctaAnim.ref}
        className="section-lg relative"
      >
        {/* Subtle gradient for seamless feel */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(234, 122, 0, 0.15) 0%, transparent 70%)',
          }}
        />
        
        <div className="relative layout-container z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 
              className={`text-h2 font-bold text-white mb-6 transition-all duration-800 ${
                ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {language === 'zh' ? '想深入了解？' : 'Want to Learn More?'}
            </h2>
            <p 
              className={`text-body mb-8 transition-all duration-800 delay-150 ${
                ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {language === 'zh' 
                ? '加入EV Community，與同路人交流。'
                : 'Join EV Community and let\'s discuss how we can help you build your personal brand.'}
            </p>
            <div className="pb-8">
              <a
                href={WHATSAPP_COMMUNITY}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn--primary btn--lg hover-glow transition-all duration-800 delay-300 ${
                  ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {language === 'zh' ? '加入社群' : 'Join Community'}
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
