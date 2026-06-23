import { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP_COMMUNITY } from '@/lib/constants';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const postData: Record<string, { image: string; categoryKey: string; time: string; postKey: string }> = {
  'what-is-personal-branding': {
    image: '/images/blog_1.jpg',
    categoryKey: 'blog.category.strategy',
    time: '6 min',
    postKey: 'blog.post1',
  },
  'how-to-position-yourself': {
    image: '/images/blog_2.jpg',
    categoryKey: 'blog.category.systems',
    time: '7 min',
    postKey: 'blog.post2',
  },
  'ev-group-method': {
    image: '/images/blog_3.jpg',
    categoryKey: 'blog.category.growth',
    time: '5 min',
    postKey: 'blog.post3',
  },
};

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  // Intersection Observer hooks
  const contentAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.1 });
  const ctaAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.2 });

  const post = useMemo(() => {
    return slug ? postData[slug] : null;
  }, [slug]);

  const title = useMemo(() => {
    if (!post) return '';
    return t(`${post.postKey}.title`) as string;
  }, [post, t, language]);

  const category = useMemo(() => {
    if (!post) return '';
    return t(post.categoryKey) as string;
  }, [post, t, language]);

  const content = useMemo(() => {
    if (!post) return [];
    return t(`${post.postKey}.content`) as string[];
  }, [post, t, language]);

  if (!post) {
    return (
      <main className="relative bg-dark min-h-screen pt-32">
        <div className="layout-container text-center">
          <h1 className="text-h2 font-bold text-primary mb-4">
            {language === 'zh' ? '文章未找到' : 'Post Not Found'}
          </h1>
          <button 
            onClick={() => navigate('/blog')}
            className="btn btn--primary"
          >
            <ArrowLeft className="w-4 h-4" />
            {language === 'zh' ? '返回部落格' : 'Back to Blog'}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative bg-dark min-h-screen">
      <div className="grain-overlay" />

      {/* Back Button */}
      <div className="fixed top-24 left-4 sm:left-8 z-30">
        <button
          onClick={() => navigate('/blog')}
          className="flex items-center gap-2 text-grey hover:text-orange transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">{language === 'zh' ? '返回' : 'Back'}</span>
        </button>
      </div>

      {/* Article Content */}
      <article 
        ref={contentAnim.ref}
        className="relative pt-32 pb-20"
      >
        <div className="absolute inset-0 bg-gradient-overlay" />
        <div className="bg-glow bg-glow--gold w-96 h-96 top-0 right-0 opacity-50" />
        
        <div className="relative layout-container">
          <div className="max-w-3xl mx-auto">
            {/* Meta */}
            <div 
              className={`flex items-center gap-3 mb-6 transition-all duration-800 ${
                contentAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="badge badge--gold">
                {category}
              </span>
              <span className="flex items-center gap-1 text-sm text-grey">
                <Clock className="w-4 h-4" />
                {post.time}
              </span>
            </div>

            {/* Title */}
            <h1 
              className={`text-h1 font-bold text-primary mb-8 transition-all duration-800 delay-100 ${
                contentAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {title}
            </h1>

            {/* Featured Image */}
            <div 
              className={`aspect-video rounded-2xl overflow-hidden mb-10 bg-gradient-to-br from-[#1a1d2e] to-bg-card-hover transition-all duration-800 delay-200 ${
                contentAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <img 
                src={post.image} 
                alt={title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Content */}
            <div 
              className={`prose prose-invert max-w-none transition-all duration-800 delay-300 ${
                contentAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {content.map((paragraph, index) => (
                <p key={index} className="text-body text-grey leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* CTA */}
            <div 
              ref={ctaAnim.ref as React.RefObject<HTMLDivElement>}
              className={`mt-16 pt-8 border-t border-white/10 transition-all duration-800 ${
                ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h3 className="text-h4 font-bold text-primary mb-4">
                {language === 'zh' ? '準備好建立你的品牌了嗎？' : 'Ready to Build Your Brand?'}
              </h3>
              <p className="text-body-sm text-grey mb-6">
                {language === 'zh' 
                  ? '加入EV 社群，讓我們討論如何幫助你實現目標。'
                  : 'Join EV Community and let\'s discuss how we can help you achieve your goals.'}
              </p>
              <a
                href={WHATSAPP_COMMUNITY}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary text-sm"
              >
                {language === 'zh' ? '加入社群' : 'Join Community'}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}