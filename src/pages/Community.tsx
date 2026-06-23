import { ArrowRight, BookOpen, MessageCircle, Sparkles, Zap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP_COMMUNITY } from '@/lib/constants';
import { useIntersectionObserver, useStaggeredAnimation } from '@/hooks/useIntersectionObserver';
import CommunityDecorations from '@/components/decorations/CommunityDecorations';

export default function Community() {
  const { language } = useLanguage();

  // Intersection Observer hooks
  const introAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.1 });
  const insideAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const ctaAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.2 });

  // Staggered animation for cards
  const cardsStagger = useStaggeredAnimation(2, 200);

  const getContent = () => language === 'zh' ? {
    intro: {
      label: '免費社群',
      title: '一個相信可能性的人的聚集地',
      desc: '一個為有創業心的年輕人而建的免費社群。不管你是剛起步、還在摸索，或者只是想找同路人，這裡歡迎你。',
      cta: '立即加入社群',
    },
    inside: {
      title: '加入之後，你會得到什麼',
      cards: [
        {
          Icon: BookOpen,
          title: '內容創作心得',
          desc: '社群成員和 EV 團隊的真實分享：什麼有效、什麼沒用、走過哪些彎路。',
        },
        {
          Icon: MessageCircle,
          title: 'EV 獨家資源',
          desc: 'EV 不定期分享獨家資源和工具，社群成員第一時間獲得。',
        },
      ],
    },
    finalCta: {
      title: '免費加入，你隨時都可以開始。',
      cta: '加入 WhatsApp 社群',
    },
  } : {
    intro: {
      label: 'FREE COMMUNITY',
      title: 'A Gathering Place for Believers in Possibility',
      desc: 'We\'ve created a free WhatsApp community for everyone who is exploring, experimenting, or simply interested in content creation and personal branding. No barriers to entry—welcome to join.',
      cta: 'Join Community Now',
    },
    inside: {
      title: 'What You\'ll Get After Joining',
      cards: [
        {
          Icon: BookOpen,
          title: 'Content Creation Insights',
          desc: 'Real shares from community members and the EV team—what works, what doesn\'t, and lessons learned.',
        },
        {
          Icon: MessageCircle,
          title: 'EV Exclusive Resources',
          desc: 'We periodically share exclusive content, tools, and resources with community members getting priority access.',
        },
      ],
    },
    finalCta: {
      title: 'Free to join, anytime.',
      cta: 'Join WhatsApp Community',
    },
  };

  const content = getContent();

  return (
    <main className="page-dark relative min-h-screen">
      <div className="noise-overlay" />
      <CommunityDecorations />

      {/* Intro Section - Reduced padding */}
      <section 
        ref={introAnim.ref}
        className="relative pt-20 pb-12 lg:pt-24 lg:pb-16"
      >
        <div className="relative layout-container z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Using text-label instead of badge */}
            <span 
              className={`text-label mb-6 block transition-all duration-800 ${
                introAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {content.intro.label}
            </span>
            
            <h1 
              className={`text-display font-bold text-white mb-6 transition-all duration-800 delay-100 ${
                introAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {content.intro.title}
            </h1>
            
            <p 
              className={`text-body max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-800 delay-200 ${
                introAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {content.intro.desc}
            </p>
            
            <a
              href={WHATSAPP_COMMUNITY}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn--primary btn--lg hover-glow transition-all duration-800 delay-300 ${
                introAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {content.intro.cta}
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* What's Inside Section */}
      <section 
        ref={insideAnim.ref}
        className="section relative"
      >
        <div className="orb orb--orange w-80 h-80 top-0 right-0 opacity-50" />
        
        <div className="relative layout-container z-10">
          <div className="max-w-5xl mx-auto">
            <h2 
              className={`text-h2 font-bold text-white mb-12 text-center transition-all duration-800 ${
                insideAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {content.inside.title}
            </h2>

            <div 
              ref={cardsStagger.containerRef}
              className="layout-grid layout-grid--2"
            >
              {content.inside.cards.map((card, index) => {
                const IconComponent = card.Icon;
                return (
                  <div
                    key={index}
                    className={`card card--elevated card-hover group transition-all duration-700 ${
                      cardsStagger.visibleItems[index] 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-10'
                    }`}
                  >
                    <div className="icon-box mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <h3 className="text-h4 font-bold text-white mb-4 text-center group-hover:text-orange-500 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-body-sm text-gray-400 leading-relaxed text-center">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section - Seamless background */}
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
            <div className="flex items-center justify-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-orange-500" />
              <h2 
                className={`text-h2 font-bold text-white transition-all duration-800 ${
                  ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {content.finalCta.title}
              </h2>
              <Zap className="w-6 h-6 text-gold" />
            </div>
            
            <div className="pb-8">
              <a
                href={WHATSAPP_COMMUNITY}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn--primary btn--lg hover-glow transition-all duration-800 delay-150 ${
                  ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {content.finalCta.cta}
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
