import { useState } from 'react';
import { ArrowRight, Check, Calendar, ChevronDown, Target, Lightbulb, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { COACHING_SCHEDULING_LINK } from '@/lib/constants';
import { useIntersectionObserver, useStaggeredAnimation } from '@/hooks/useIntersectionObserver';
import CoachingDecorations from '@/components/decorations/CoachingDecorations';

export default function Coaching() {
  const { language } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Intersection Observer hooks
  const heroAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.1 });
  const whatYouLearnAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const whoIsForAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const whyUsAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const faqAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const ctaAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.2 });

  // Staggered animations
  const learnStagger = useStaggeredAnimation(3, 150);
  const whyUsStagger = useStaggeredAnimation(3, 150);
  const faqStagger = useStaggeredAnimation(5, 100);

  const getWhatYouLearn = () => language === 'zh' ? [
    {
      Icon: Target,
      title: '方向不清晰，不知道拍什麼',
      desc: '有想法，但不知道從哪個角度切入。試過發片，反應平平，開始懷疑自己。問題不在內容，在方向。',
    },
    {
      Icon: TrendingUp,
      title: '有人看，但不知道怎樣變成收入',
      desc: '從曝光到變現，中間那條路看不清楚。粉絲數不是重點，精準流量加上正確路徑，才是真正的個人品牌。',
    },
    {
      Icon: Calendar,
      title: '一邊上班一邊做，時間根本不夠',
      desc: '想建立品牌，但白天還有正職要顧。時間有限，需要一套直接告訴你該做什麼的框架，而不是靠自己慢慢試錯。',
    },
  ] : [
    {
      Icon: Target,
      title: 'Unclear Direction',
      desc: 'You have ideas but don\'t know where to start. You\'ve posted a few times with little response and started doubting yourself. The issue isn\'t your content—it\'s that your direction isn\'t aligned yet.',
    },
    {
      Icon: TrendingUp,
      title: 'Views But No Revenue',
      desc: 'The path from exposure to monetization is completely unclear. The core of Personal Brand isn\'t follower count—it\'s targeted traffic plus the right monetization path.',
    },
    {
      Icon: Calendar,
      title: 'No Time While Working Full-time',
      desc: 'You want to build a brand but have a day job to manage. You can\'t afford to waste time on trial and error—you need a framework that tells you exactly what to do and what not to do.',
    },
  ];

  const getWhoIsFor = () => language === 'zh' ? [
    '仍在全職工作，想在下班後建立個人品牌',
    '有專業知識或經驗，但不知道如何轉化成內容',
    '試過自己發片，但效果不理想，想找出問題所在',
    '清楚自己想做 Personal Brand，但方向還不清晰',
    '不想靠運氣爆紅，想要一套可重複執行的系統',
  ] : [
    'Working full-time and want to build a personal brand after hours',
    'Have expertise or experience but don\'t know how to turn it into content',
    'Tried posting on your own but results were poor—want to find the problem',
    'Clear you want to build a Personal Brand but direction is still unclear',
    'Don\'t want to rely on viral luck—want a repeatable system',
  ];

  const getWhyUs = () => language === 'zh' ? [
    {
      Icon: Lightbulb,
      title: '香港視角',
      desc: '針對香港市場和受眾習慣設計，不照搬外國策略',
    },
    {
      Icon: Target,
      title: '實戰框架',
      desc: '每個環節都有即時可用的工具和清單，學完就能執行',
    },
    {
      Icon: TrendingUp,
      title: 'Practice What We Preach',
      desc: '我們自己的帳號就是最好的證明',
    },
  ] : [
    {
      Icon: Lightbulb,
      title: 'Hong Kong Perspective',
      desc: 'Designed for the Hong Kong market and audience habits—not foreign strategies that don\'t apply',
    },
    {
      Icon: Target,
      title: 'Battle-Tested Framework',
      desc: 'Every module has immediately actionable tools and checklists',
    },
    {
      Icon: TrendingUp,
      title: 'Practice What We Preach',
      desc: 'Our own account is the Proof of Concept',
    },
  ];

  const getFaq = () => language === 'zh' ? [
    { q: '我沒有拍片或剪輯經驗，可以嗎？', a: '可以。課程從基礎開始，包含完整的拍攝和剪輯教學。按照系統跟著做，用手機已經足夠，不需要任何器材。' },
    { q: '仍在全職上班，時間不多，適合嗎？', a: '這套課程本來就是為在職人士設計的。重點不是讓你花更多時間，而是讓你用更少時間做出更有方向的內容。' },
    { q: '課程是自學還是有人指導？', a: '1-on-1 教練形式，3 天共約 6 小時完成。不是錄影課，是真人跟進，確保你學完能實際執行，而不是看完就算。' },
    { q: '學完之後能賺到錢嗎？', a: '課程教你建立系統和積累受眾。我們不承諾任何收入數字，但會教你從曝光走到變現的完整路徑。變現速度取決於你的行業和執行力。' },
    { q: '費用是多少？', a: '預約免費諮詢後，我們會了解你的情況，再說明適合的方案和費用。' },
  ] : [
    { q: 'I have no filming or editing experience. Can I still join?', a: 'Yes. THE TECH section starts from the basics, including complete tutorials on filming and editing. Beginners following the system can complete a formatted video within 1 hour. A smartphone is sufficient—no professional equipment needed.' },
    { q: 'I work full-time and don\'t have much time. Is this suitable?', a: 'This program was designed specifically for working professionals. The focus isn\'t on spending more time, but on using less time to create more directed content.' },
    { q: 'Is this self-study or guided coaching?', a: 'It\'s 1-on-1 coaching format, approximately 6 hours over 3 days. Not pre-recorded videos—real human follow-up to ensure you can actually execute after learning, not just watch and forget.' },
    { q: 'Can I make money after completing the program?', a: 'The program teaches you to build systems and accumulate audiences. Monetization speed depends on your industry and execution. We don\'t promise income numbers, but we will teach you the complete path from exposure to monetization.' },
    { q: 'What is the cost?', a: 'After booking a free consultation, we\'ll understand your situation and then explain the suitable plan and pricing.' },
  ];

  const whatYouLearn = getWhatYouLearn();
  const whoIsFor = getWhoIsFor();
  const whyUs = getWhyUs();
  const faq = getFaq();

  return (
    <main className="page-dark relative min-h-screen">
      <div className="noise-overlay" />
      <CoachingDecorations />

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
              {language === 'zh' ? '個人品牌諮詢' : 'Personal Brand Coaching'}
            </h1>
            <p 
              className={`text-body max-w-2xl mx-auto mb-8 transition-all duration-800 delay-200 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' 
                ? '一對一指導，幫你建立能打開大門的個人品牌。'
                : 'One-on-one guidance to help you build a personal brand that opens doors.'}
            </p>
            <a
              href={COACHING_SCHEDULING_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn--primary btn--lg hover-glow transition-all duration-800 delay-300 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' ? '預約免費諮詢' : 'Book Free Consultation'}
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* What You Learn */}
      <section 
        ref={whatYouLearnAnim.ref}
        className="section relative"
      >
        <div className="relative layout-container z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span 
                className={`text-label transition-all duration-800 ${
                  whatYouLearnAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {language === 'zh' ? '你將學到' : 'What You\'ll Learn'}
              </span>
              <p 
                className={`text-body max-w-2xl mx-auto mt-4 transition-all duration-800 delay-100 ${
                  whatYouLearnAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {language === 'zh' 
                  ? '個人品牌不是包裝自己——而是真實地展現你是誰。'
                  : 'Personal branding is not about packaging yourself—it\'s about authentically showing who you truly are.'}
              </p>
            </div>

            <div 
              ref={learnStagger.containerRef}
              className="layout-grid layout-grid--3"
            >
              {whatYouLearn.map((item, index) => {
                const IconComponent = item.Icon;
                return (
                  <div
                    key={index}
                    className={`card card-hover transition-all duration-700 ${
                      learnStagger.visibleItems[index] 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-10'
                    }`}
                  >
                    <div className="icon-box mb-6">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-h4 font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-body-sm text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Who Is For */}
      <section 
        ref={whoIsForAnim.ref}
        className="section relative"
      >
        <div className="orb orb--blue w-96 h-96 top-0 right-0 opacity-50" />
        
        <div className="relative layout-container z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span 
              className={`text-label transition-all duration-800 ${
                whoIsForAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' ? '這套課程適合你嗎？' : 'Is This Program For You?'}
            </span>
            <h2 
              className={`text-h2 font-bold text-white mb-12 mt-4 transition-all duration-800 delay-100 ${
                whoIsForAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' ? '如果你符合以下任何一點' : 'If Any of These Apply to You'}
            </h2>

            <div 
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 transition-all duration-800 delay-200 ${
                whoIsForAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {whoIsFor.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-[#0f0f0f] rounded-xl p-4 border border-white/5"
                >
                  <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-orange-500" />
                  </div>
                  <span className="text-white text-sm text-left">{item}</span>
                </div>
              ))}
            </div>

            <p 
              className={`text-gray-500 text-sm transition-all duration-800 delay-300 ${
                whoIsForAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' 
                ? '如果你想的是一夜爆紅或快速致富，這套課程不適合你。'
                : 'If you\'re looking for overnight viral fame or get-rich-quick schemes, this program is not for you.'}
            </p>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section 
        ref={whyUsAnim.ref}
        className="section relative"
      >
        <div className="orb orb--orange w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-50" />
        
        <div className="relative layout-container z-10">
          <div className="max-w-6xl mx-auto text-center">
            <span 
              className={`text-label transition-all duration-800 ${
                whyUsAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' ? '為什麼選擇 EV Group' : 'Why Choose EV Group'}
            </span>
            <h2 
              className={`text-h2 font-bold text-white mb-6 mt-4 transition-all duration-800 delay-100 ${
                whyUsAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' ? '我們自己就是最好的案例' : 'We Are Our Own Best Case Study'}
            </h2>
            <p 
              className={`text-body max-w-3xl mx-auto mb-12 transition-all duration-800 delay-200 ${
                whyUsAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {language === 'zh' 
                ? 'EV Group 的帳號從零開始，用我們的方法穩定成長。沒有買廣告，沒有靠爆紅。我們訪談過 50+ 位真實創業者，了解市場的實際運作。課程裡教的，是我們自己每天在用的東西，不是紙上談兵。'
                : 'EV Group grew steadily from zero using our own methods. No paid ads, no viral luck. We\'ve interviewed 100+ real entrepreneurs and understand how the market actually works. What we teach in the program is what we use every day—not theory.'}
            </p>

            <div 
              ref={whyUsStagger.containerRef}
              className="layout-grid layout-grid--3"
            >
              {whyUs.map((item, index) => {
                const IconComponent = item.Icon;
                return (
                  <div
                    key={index}
                    className={`card card--feature card-hover transition-all duration-700 ${
                      whyUsStagger.visibleItems[index] 
                        ? 'opacity-100 translate-y-0' 
                        : 'opacity-0 translate-y-10'
                    }`}
                  >
                    <div className="icon-box mx-auto mb-6">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <h3 className="text-h4 font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-body-sm text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section 
        ref={faqAnim.ref}
        className="section relative"
      >
        <div className="relative layout-container z-10">
          <div className="max-w-3xl mx-auto">
            <h2 
              className={`text-h2 font-bold text-white mb-12 text-center transition-all duration-800 ${
                faqAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {language === 'zh' ? '常見問題' : 'FAQ'}
            </h2>

            <div 
              ref={faqStagger.containerRef}
              className="space-y-4"
            >
              {faq.map((item, index) => (
                <div
                  key={index}
                  className={`bg-[#0f0f0f] border border-white/5 rounded-xl overflow-hidden transition-all duration-700 ${
                    faqStagger.visibleItems[index] 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-6'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="text-white font-medium pr-4">{item.q}</span>
                    <ChevronDown 
                      className={`w-5 h-5 text-orange-500 flex-shrink-0 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-96' : 'max-h-0'}`}
                  >
                    <p className="px-5 pb-5 text-gray-400">
                      {item.a}
                    </p>
                  </div>
                </div>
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
              {language === 'zh' ? '立即預約諮詢' : 'Start Your Brand Journey'}
            </h2>
            <p 
              className={`text-body mb-8 transition-all duration-800 delay-150 ${
                ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {language === 'zh' 
                ? '預約免費諮詢，看看這套方法是否適合你。'
                : 'Apply for coaching today and take the first step toward building a personal brand that opens doors.'}
            </p>
            <div className="pb-8">
              <a
                href={COACHING_SCHEDULING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn--primary btn--lg hover-glow transition-all duration-800 delay-300 ${
                  ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {language === 'zh' ? '預約免費諮詢' : 'Book Free Consultation'}
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
