import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { COLLAB_SCHEDULING_LINK } from '@/lib/constants';
import { useIntersectionObserver, useStaggeredAnimation } from '@/hooks/useIntersectionObserver';
import CollabDecorations from '@/components/decorations/CollabDecorations';

export default function Collaboration() {
  const { language } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Intersection Observer hooks
  const heroAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.1 });
  const collabAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const faqAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });

  // Staggered animations
  const faqStagger = useStaggeredAnimation(1, 100);

  const content = language === 'zh' ? {
    hero: {
      label: 'EV GROUP',
      title: '聯絡我們',
      desc: '',
    },
    collabCard: {
      for: '適合：創業者、專業人士、有故事想分享的人',
      desc: '每個人都有一個值得被聽見的故事。你的，也不例外。',
      cta: '預約通話',
    },
    finalCta: {
      title: '有想法？直接找我們。',
      cta: 'DM @elitevoice.hk →',
    },
    faq: {
      title: '常見問題',
      question: '我是創業者或專業人士，想參與頻道內容合作，怎樣聯絡？',
      answer: '歡迎電郵我們 evgrouphq@gmail.com，或者預約一個簡短通話。請簡單介紹你是誰、你做什麼，我們會跟進。',
    },
  } : {
    hero: {
      label: 'EV GROUP',
      title: 'Contact Us',
      desc: 'If you have a story worth hearing or want to create valuable content together, we\'d love to hear from you.',
    },
    collabCard: {
      for: 'For: Entrepreneurs, professionals, people with stories to share',
      desc: 'If you have a story worth hearing or want to create valuable content together, we\'d love to hear from you.',
      cta: 'Book a Call',
    },
    finalCta: {
      title: 'Have an idea? Reach out directly.',
      cta: 'DM @elitevoice.hk →',
    },
    faq: {
      title: 'FAQ',
      question: 'I\'m an entrepreneur or professional interested in collaborating. How do I reach out?',
      answer: 'Feel free to book a brief call. Please briefly introduce yourself, what you do, and how you think we can create meaningful content together.',
    },
  };

  return (
    <main className="page-dark relative min-h-screen">
      <div className="noise-overlay" />
      <CollabDecorations />

      {/* Hero */}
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
              {content.hero.label}
            </span>
            <h1 
              className={`text-h1 font-bold text-white mb-6 transition-all duration-800 delay-100 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {content.hero.title}
            </h1>
            <p 
              className={`text-body max-w-2xl mx-auto transition-all duration-800 delay-200 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {content.hero.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Collaboration Card */}
            {/* Final CTA */}
      <section 
        ref={collabAnim.ref}
        className="section relative"
      >
        <div className="orb orb--orange w-80 h-80 top-0 right-0 opacity-50" />
        
        <div className="relative layout-container z-10">
          <div className="max-w-2xl mx-auto">
            <div 
              className={`bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] rounded-3xl p-1 border border-orange-500/20 overflow-hidden transition-all duration-800 ${
                collabAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="bg-black/50 rounded-[22px] p-8 lg:p-12 text-center">
                {/* For badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-8">
                  <span className="text-sm text-orange-400">{content.collabCard.for}</span>
                </div>
                
                <p className="text-body text-lg mb-10 leading-relaxed">
                  {content.collabCard.desc}
                </p>
                
                <a
                  href={COLLAB_SCHEDULING_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--lg hover-glow"
                >
                  {content.collabCard.cta}
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* FAQ */}
      <section 
        ref={faqAnim.ref}
        className="section-lg relative"
      >
        <div className="relative layout-container z-10">
          <div className="max-w-3xl mx-auto">
            <h2 
              className={`text-h2 font-bold text-white mb-12 text-center transition-all duration-800 ${
                faqAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {content.faq.title}
            </h2>

            <div 
              ref={faqStagger.containerRef}
              className="space-y-4"
            >
              <div
                className={`bg-[#0f0f0f] border border-white/5 rounded-xl overflow-hidden transition-all duration-700 ${
                  faqStagger.visibleItems[0] 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-6'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === 0 ? null : 0)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-white font-medium pr-4">{content.faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-orange-500 flex-shrink-0 transition-transform duration-300 ${openFaq === 0 ? 'rotate-180' : ''}`} 
                  />
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ${openFaq === 0 ? 'max-h-96' : 'max-h-0'}`}
                >
                  <p className="px-6 pb-6 text-gray-400 leading-relaxed">
                    {content.faq.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
