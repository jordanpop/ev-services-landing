import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, Mic, Compass, Radio, Check, Search, Lightbulb, Settings, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP_COMMUNITY } from '@/lib/constants';
import PageIntro from '@/components/animations/PageIntro';
import HomeDecorations from '@/components/decorations/HomeDecorations';

// Scroll animation hook
function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

// Staggered animation hook
function useStaggeredReveal(itemCount: number, baseDelay = 100) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(itemCount).fill(false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          for (let i = 0; i < itemCount; i++) {
            setTimeout(() => {
              setVisibleItems(prev => {
                const newState = [...prev];
                newState[i] = true;
                return newState;
              });
            }, i * baseDelay);
          }
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [itemCount, baseDelay]);

  return { containerRef, visibleItems };
}

export default function Home() {
  const { language } = useLanguage();
  const [introComplete, setIntroComplete] = useState(false);
  
  // Scroll reveals
  const heroReveal = useScrollReveal(0.1);
  const believeReveal = useScrollReveal(0.15);
  const whatWeDoReveal = useScrollReveal(0.15);
  const bigPictureReveal = useScrollReveal(0.15);
  const servicesReveal = useScrollReveal(0.15);
  const whatWeDo2Reveal = useScrollReveal(0.15);
  const contentEngineReveal = useScrollReveal(0.15);
  const processReveal = useScrollReveal(0.15);
  const ctaReveal = useScrollReveal(0.15);
  
  // Staggered reveals
  const pillarsStagger = useStaggeredReveal(3, 120);
  const cardsStagger = useStaggeredReveal(2, 150);

  const content = language === 'zh' ? {
    hero: {
      label: 'EV GROUP',
      title1: '每個人背後，',
      title2: '都有一個',
      title3: '值得被聽見的故事',
      desc: 'EV Group 是一個為有創業心的年輕人而建的社群，真實故事、實用資源，幫你走得更快、更遠。',
      ctaPrimary: '加入社群',
      ctaSecondary: '了解更多',
    },
    believe: {
      title: 'Everything is possible.',
      lines: [
        '是我們每次走上街頭，一次又一次印證的事。',
        '我們相信，每個人都有值得被看見的可能性,',
        '無論你是誰，做什麼，走到哪裡。',
      ],
    },
    whatWeDo: {
      label: '我們是誰',
      title: '用內容，呈現真實的世界',
      body: 'EV Group 的使命是讓每一位年輕創業家，都能找到前進的資源和方向。我們透過真實內容，連結一群相信可能性的人。',
      pillars: [
        { Icon: Mic, title: '真實訪問', desc: '每位嘉賓，每條問題，都是第一次、真心的對話' },
        { Icon: Compass, title: '探索可能', desc: '我們不預設答案，只是好奇這個世界還有什麼' },
        { Icon: Radio, title: '讓故事傳開', desc: '透過內容，把一個人的經歷變成更多人的啟發' },
      ],
    },
    bigPicture: {
      quote: '30K+ 自然粉絲增長。',
      quote2: '50+ 訪問過的香港創業者。',
      sub: '這些數字背後，是 50+ 個真實香港創業者的故事。',
    },
    services: {
      label: '我們現有的資源',
      title: '從這裡開始',
      subtitle: '無論你想壯大業務，還是建立個人品牌，我們把同一套對內容的信念，變成了可以幫到你的服務。',
      cards: [
        { title: '內容行銷服務', desc: '專為香港中小企。你只需出鏡，其餘全交給我們。', cta: '了解詳情', link: '/content-marketing' },
        { title: '個人品牌課程', desc: '為在職人士設計。3 天掌握一套可持續執行的個人 IP 系統。', cta: '了解詳情', link: '/coaching' },
      ],
    },
    whatWeDo2: {
      label: '我們相信',
      title1: '真實內容',
      title2: '才能建立真實的信任',
      desc: '真實的內容，才能建立真實的連結。我們相信長期積累的內容，勝過一切捷徑。。',
      cta: '了解更多',
      cards: [
        { title: '建立策略', desc: '用一套系統持續輸出，不靠靈感', img: '/images/services_content.jpg' },
        { title: '尋找定位', desc: '找到你的方向，讓對的人認識你', img: '/images/services_branding.jpg' },
        { title: '持續優化', desc: '根據真實數據迭代，不斷進步', img: '/images/services_coaching.jpg' },
      ],
    },
    contentEngine: {
      title: '內容行銷服務：',
      desc: '你只需出鏡，其餘全交給我們',
      features: ['每月 12 條 Reels', '腳本及拍攝指導', '剪輯發布全包'],
      cta: '了解詳情',
      img: '/images/system_photo.jpg',
    },
    process: {
      title: '個人品牌課程：',
      steps: [
        { icon: Search, title: '定位', desc: '找到你的方向和目標受眾' },
        { icon: Lightbulb, title: '系統', desc: '一套可重複執行的內容框架' },
        { icon: Settings, title: '技術', desc: '拍攝、剪輯、腳本全部掌握' },
        { icon: TrendingUp, title: '變現', desc: '從曝光走到真實收入' },
      ],
      cta: '了解課程詳情',
    },
    finalCta: {
      title: '加入 EV 社群',
      desc: '與一群相信可能性的年輕創業家在一起。加入社群，找到同路人。',
      button: '加入社群',
    },
  } : {
    hero: {
      label: 'EV GROUP',
      title1: 'Behind Every Person,',
      title2: 'There is',
      title3: 'A Story Worth Hearing',
      desc: 'EV Group hits the streets, searching for possibilities you never imagined.',
      ctaPrimary: 'Join Community',
      ctaSecondary: 'Learn More',
    },
    believe: {
      title: 'Everything is possible.',
      lines: [
        'Not just a slogan.',
        'It\'s what we witness again and again, every time we hit the streets.',
        'We believe everyone has possibilities worth seeing.',
      ],
    },
    whatWeDo: {
      label: 'WHAT WE DO',
      title: 'Using Content to Show the Real World',
      body: 'EV Group does street interviews—not for views, but for exploration. Every interviewee is a first encounter; every question is genuine curiosity.',
      pillars: [
        { Icon: Mic, title: 'Authentic Interviews', desc: 'Every guest, every question—a first-time, heartfelt conversation' },
        { Icon: Compass, title: 'Explore Possibilities', desc: 'We don\'t preset answers; we\'re just curious about what else is out there' },
        { Icon: Radio, title: 'Spread the Story', desc: 'Through content, turn one person\'s experience into inspiration for many' },
      ],
    },
    bigPicture: {
      quote: '"EV doesn\'t represent one thing.',
      quote2: 'It represents whatever you believe it represents."',
      sub: 'This is our vision for the brand—a symbol for everyone who believes in possibilities.',
    },
    services: {
      label: 'OUR SERVICES',
      title: 'We Can Help You Too',
      subtitle: 'Whether you want to grow your business or build a personal brand, we\'ve turned our content philosophy into services that can help.',
      cards: [
        { title: 'Content Marketing', desc: 'For Hong Kong SMEs. You just show up; we handle the rest.', cta: 'Learn More', link: '/content-marketing' },
        { title: 'Personal Brand Coaching', desc: 'Designed for working professionals. Master a sustainable personal IP system in 3 days.', cta: 'Learn More', link: '/coaching' },
      ],
    },
    whatWeDo2: {
      label: 'WHAT WE DO',
      title1: 'In',
      title2: 'Three direction',
      desc: 'help you show up consistently—and convert attention into trust.',
      cta: 'Explore the process',
      cards: [
        { title: 'Strategizing', desc: 'publishing contents systematically', img: '/images/services_content.jpg' },
        { title: 'Positioning', desc: 'Find your position, and reach out to your target audience', img: '/images/services_branding.jpg' },
        { title: 'Improving', desc: 'Enhancing content based on feedbacks and statistics', img: '/images/services_coaching.jpg' },
      ],
    },
    contentEngine: {
      title: 'Content Marketing:',
      desc: 'No need to worry about what to make and how to make',
      features: ['Free Brand Consultation', 'Strategy Planning', 'Content Production'],
      cta: 'Discuss it in a call',
      img: '/images/system_photo.jpg',
    },
    process: {
      title: 'Personal Brand:',
      steps: [
        { icon: Search, title: 'Discovery', desc: 'Goals, audience, and content audit.' },
        { icon: Lightbulb, title: 'Strategy', desc: 'Positioning, topics, and channel plan.' },
        { icon: Settings, title: 'System', desc: 'Templates, workflows, and publishing rhythm.' },
        { icon: TrendingUp, title: 'Optimize', desc: 'Iterate based on data and feedback.' },
      ],
      cta: 'Get your custom plan',
    },
    finalCta: {
      title: 'Ready to Build Your Brand?',
      desc: 'Join our community and explore more possibilities with like-minded people.',
      button: 'Join Community',
    },
  };

  return (
    <>
      {/* Page Intro Animation */}
      {!introComplete && <PageIntro onComplete={() => setIntroComplete(true)} />}

      <main className="page-dark relative overflow-hidden">
        {/* Noise overlay */}
        <div className="noise-overlay" />
        
        {/* Darkroom-style decorations */}
        <HomeDecorations />

        {/* Hero Section */}
        <section
          ref={heroReveal.ref as React.RefObject<HTMLElement>}
          className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-24"
        >
          <div className="relative layout-container z-10">
            <div className="max-w-4xl mx-auto text-center">
              {/* Label */}
              <span 
                className={`text-label mb-8 block transition-all duration-700 ${
                  introComplete && heroReveal.isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-6'
                }`}
              >
                {content.hero.label}
              </span>
              
              {/* Headline */}
              <h1 className="text-display mb-8" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}>
                <span 
                  className={`block transition-all duration-700 delay-100 ${
                    introComplete && heroReveal.isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  {content.hero.title1}
                </span>
                <span 
                  className={`block transition-all duration-700 delay-200 ${
                    introComplete && heroReveal.isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  {content.hero.title2}
                </span>
                <span 
                  className={`block text-gradient-orange transition-all duration-700 delay-300 ${
                    introComplete && heroReveal.isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  {content.hero.title3}
                </span>
              </h1>
              
              {/* Accent line */}
              <div 
                className={`accent-line mx-auto mb-10 transition-all duration-700 delay-400 ${
                  introComplete && heroReveal.isVisible 
                    ? 'opacity-100 scale-x-100' 
                    : 'opacity-0 scale-x-0'
                }`}
              />
              
              {/* Description */}
              <p 
                className={`text-body max-w-2xl mx-auto mb-12 transition-all duration-700 delay-500 ${
                  introComplete && heroReveal.isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-6'
                }`}
              >
                {content.hero.desc}
              </p>
              
              {/* CTAs */}
              <div 
                className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-600 ${
                  introComplete && heroReveal.isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-6'
                }`}
              >
                <a
                  href={WHATSAPP_COMMUNITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--lg hover-glow"
                >
                  {content.hero.ctaPrimary}
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#believe"
                  className="btn btn--secondary btn--lg"
                >
                  {content.hero.ctaSecondary}
                  <ArrowDown className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
        </section>

        {/* Believe Section */}
        <section
          ref={believeReveal.ref as React.RefObject<HTMLElement>}
          id="believe"
          className="section relative"
        >
          <div className="relative layout-container z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 
                className={`text-h1 mb-12 transition-all duration-900 ${
                  believeReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                {content.believe.title}
              </h2>
              <div className="space-y-6">
                {content.believe.lines.map((line, index) => (
                  <p 
                    key={index}
                    className={`text-body text-lg transition-all duration-700 ${
                      believeReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
                    style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What We Do Section */}
        <section
          ref={whatWeDoReveal.ref as React.RefObject<HTMLElement>}
          id="whatwedo"
          className="section relative"
        >
          <div className="relative layout-container z-10">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-20">
                <span 
                  className={`section-label transition-all duration-700 ${
                    whatWeDoReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.whatWeDo.label}
                </span>
                <h2 
                  className={`text-h2 mb-8 transition-all duration-700 delay-100 ${
                    whatWeDoReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.whatWeDo.title}
                </h2>
                <p 
                  className={`text-body max-w-3xl mx-auto transition-all duration-700 delay-200 ${
                    whatWeDoReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.whatWeDo.body}
                </p>
              </div>

              {/* Pillars */}
              <div ref={pillarsStagger.containerRef} className="layout-grid layout-grid--3">
                {content.whatWeDo.pillars.map((pillar, index) => {
                  const IconComponent = pillar.Icon;
                  return (
                    <div
                      key={index}
                      className={`card card--feature card-hover transition-all duration-600 ${
                        pillarsStagger.visibleItems[index] 
                          ? 'opacity-100 translate-y-0' 
                          : 'opacity-0 translate-y-10'
                      }`}
                    >
                      <div className="icon-box mx-auto mb-8">
                        <IconComponent className="w-8 h-8" />
                      </div>
                      <h3 className="text-h4 mb-4">{pillar.title}</h3>
                      <p className="text-body-sm">{pillar.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Big Picture Quote */}
        <section
          ref={bigPictureReveal.ref as React.RefObject<HTMLElement>}
          className="section relative overflow-hidden"
        >
          <div className="relative layout-container z-10">
            <div className="max-w-3xl mx-auto text-center">
              <p 
                className={`text-h2 leading-tight mb-6 transition-all duration-900 ${
                  bigPictureReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                {content.bigPicture.quote}
              </p>
              <p 
                className={`text-h2 text-gradient-gold leading-tight mb-10 transition-all duration-900 delay-150 ${
                  bigPictureReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                {content.bigPicture.quote2}
              </p>
              <p 
                className={`text-body max-w-xl mx-auto transition-all duration-700 delay-300 ${
                  bigPictureReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {content.bigPicture.sub}
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          ref={servicesReveal.ref as React.RefObject<HTMLElement>}
          id="services"
          className="section relative"
        >
          <div className="relative layout-container z-10">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <span 
                  className={`section-label transition-all duration-700 ${
                    servicesReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.services.label}
                </span>
                <h2 
                  className={`text-h2 mb-6 transition-all duration-700 delay-100 ${
                    servicesReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.services.title}
                </h2>
                <p 
                  className={`text-body max-w-2xl mx-auto transition-all duration-700 delay-200 ${
                    servicesReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.services.subtitle}
                </p>
              </div>

              {/* Service Cards */}
              <div ref={cardsStagger.containerRef} className="layout-grid layout-grid--2">
                {content.services.cards.map((card, index) => (
                  <Link
                    key={index}
                    to={card.link}
                    className={`card card--elevated card-hover flex flex-col justify-between min-h-[300px] group transition-all duration-700 ${
                      cardsStagger.visibleItems[index] 
                        ? 'opacity-100 translate-x-0' 
                        : 'opacity-0 -translate-x-10'
                    }`}
                  >
                    <div>
                      <h3 className="text-h3 mb-5 group-hover:text-orange-500 transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-body">{card.desc}</p>
                    </div>
                    <div className="mt-8 flex items-center gap-2 text-orange-500 group-hover:gap-4 transition-all">
                      <span className="text-sm font-medium">{card.cta}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WHAT WE DO Section - Service Cards */}
        <section
          ref={whatWeDo2Reveal.ref as React.RefObject<HTMLElement>}
          id="services-detail"
          className="section relative"
        >
          <div className="relative layout-container z-10">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
              {/* Left side - Title */}
              <div className="lg:w-[30vw] lg:pr-8 text-center lg:text-left">
                <span 
                  className={`section-label block mb-4 transition-all duration-700 ${
                    whatWeDo2Reveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.whatWeDo2.label}
                </span>
                <h2 
                  className={`text-h1 mb-4 sm:mb-6 transition-all duration-700 delay-100 ${
                    whatWeDo2Reveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.whatWeDo2.title1}<br /><span className="text-gradient-gold">{content.whatWeDo2.title2}</span>
                </h2>
                <p 
                  className={`text-body max-w-sm mx-auto lg:mx-0 mb-4 sm:mb-6 transition-all duration-700 delay-200 ${
                    whatWeDo2Reveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.whatWeDo2.desc}
                </p>
                <a 
                  href="#process" 
                  className={`inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors duration-300 text-sm font-medium transition-all duration-700 delay-300 ${
                    whatWeDo2Reveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.whatWeDo2.cta} →
                </a>
              </div>

              {/* Right side - Cards */}
              <div className="lg:w-[58vw] lg:ml-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {content.whatWeDo2.cards.map((card, index) => (
                  <div 
                    key={index}
                    className={`relative h-[45vh] sm:h-[50vh] lg:h-[56vh] rounded-[22px] overflow-hidden transition-all duration-700 ${
                      whatWeDo2Reveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ 
                      transitionDelay: `${(index + 1) * 150}ms`,
                      boxShadow: 'rgba(0, 0, 0, 0.45) 0px 24px 70px'
                    }}
                  >
                    <img 
                      alt={card.title} 
                      className="absolute inset-0 w-full h-full object-cover" 
                      src={card.img}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05060B]/85 via-[#05060B]/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold text-[#F4F6FF] mb-1 sm:mb-2">{card.title}</h3>
                      <p className="text-xs sm:text-sm text-[#A7B0C8]">{card.desc}</p>
                    </div>
                    <div className="absolute inset-0 rounded-[22px] border border-gold/40" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Content Engine Section */}
        <section
          ref={contentEngineReveal.ref as React.RefObject<HTMLElement>}
          id="process"
          className="section relative"
        >
          <div className="relative layout-container z-10">
            <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-0">
              {/* Left side - Content */}
              <div className="w-full lg:w-[44vw] lg:pr-8 text-center lg:text-left">
                <h2 
                  className={`text-h2 mb-4 sm:mb-6 transition-all duration-900 ${
                    contentEngineReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                >
                  {content.contentEngine.title}
                </h2>
                <p 
                  className={`text-body mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0 transition-all duration-700 delay-150 ${
                    contentEngineReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.contentEngine.desc}
                </p>
                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  {content.contentEngine.features.map((feature, index) => (
                    <div 
                      key={index}
                      className={`flex items-center gap-2 sm:gap-3 justify-center lg:justify-start transition-all duration-700 ${
                        contentEngineReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                      }`}
                      style={{ transitionDelay: `${(index + 2) * 100}ms` }}
                    >
                      <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gold/20 flex items-center justify-center">
                        <Check className="w-3 h-3 sm:w-4 sm:h-4 text-gold" />
                      </div>
                      <span className="text-sm sm:text-base text-[#F4F6FF]">{feature}</span>
                    </div>
                  ))}
                </div>
                <a
                  href="https://calendly.com/evgrouphq/content-marketing-inquiry-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn--primary hover-glow inline-flex items-center gap-2 transition-all duration-700 delay-500 ${
                    contentEngineReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.contentEngine.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Right side - Image */}
              <div 
                className={`w-full lg:w-[40vw] h-[35vh] sm:h-[40vh] lg:h-[64vh] rounded-[22px] overflow-hidden lg:ml-auto transition-all duration-900 ${
                  contentEngineReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
                style={{ boxShadow: 'rgba(0, 0, 0, 0.45) 0px 24px 70px' }}
              >
                <img 
                  alt="Content System" 
                  className="w-full h-full object-cover" 
                  src={content.contentEngine.img}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section
          ref={processReveal.ref as React.RefObject<HTMLElement>}
          className="section relative"
        >
          <div className="relative layout-container z-10">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
              {/* Left side - Image */}
              <div 
                className={`w-full lg:w-[44vw] h-[35vh] sm:h-[40vh] lg:h-[64vh] rounded-[22px] overflow-hidden transition-all duration-900 ${
                  processReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ boxShadow: 'rgba(0, 0, 0, 0.45) 0px 24px 70px' }}
              >
                <img 
                  alt="Process" 
                  className="w-full h-full object-cover" 
                  src="/images/process_photo.jpg"
                />
              </div>

              {/* Right side - Steps */}
              <div className="w-full lg:w-[40vw] lg:ml-[6vw]">
                <h2 
                  className={`text-h1 mb-6 sm:mb-10 text-center lg:text-left transition-all duration-900 ${
                    processReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                >
                  {content.process.title}
                </h2>
                <div className="relative">
                  <div className="absolute left-[15px] sm:left-[19px] top-6 sm:top-8 bottom-6 sm:bottom-8 w-[2px] bg-gradient-to-b from-gold via-gold to-transparent origin-top hidden sm:block" />
                  <div className="space-y-4 sm:space-y-6">
                    {content.process.steps.map((step, index) => {
                      const IconComponent = step.icon;
                      return (
                        <div 
                          key={index}
                          className={`flex items-start gap-3 sm:gap-5 transition-all duration-700 ${
                            processReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                          }`}
                          style={{ transitionDelay: `${(index + 1) * 150}ms` }}
                        >
                          <div className="relative z-10 flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0B0E1A] border border-gold/40 flex items-center justify-center">
                            <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                          </div>
                          <div>
                            <h3 className="text-base sm:text-lg font-semibold text-[#F4F6FF] mb-0.5 sm:mb-1">{step.title}</h3>
                            <p className="text-xs sm:text-sm text-[#A7B0C8]">{step.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <a
                  href="https://calendly.com/evgrouphq/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 mt-6 sm:mt-8 text-gold hover:text-gold-light transition-colors duration-300 text-sm font-medium transition-all duration-700 delay-700 ${
                    processReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  {content.process.cta} →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section
          ref={ctaReveal.ref as React.RefObject<HTMLElement>}
          className="section-lg relative"
        >
          <div className="relative layout-container z-10">
            <div className="max-w-2xl mx-auto text-center">
              <h2 
                className={`text-h2 mb-6 transition-all duration-900 ${
                  ctaReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                {content.finalCta.title}
              </h2>
              <p 
                className={`text-body mb-12 max-w-lg mx-auto transition-all duration-700 delay-150 ${
                  ctaReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {content.finalCta.desc}
              </p>
              <div
                className={`transition-all duration-700 delay-300 pb-8 ${
                  ctaReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <a
                  href={WHATSAPP_COMMUNITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--lg hover-glow"
                >
                  {content.finalCta.button}
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}


// import { useEffect, useRef, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { ArrowRight, ArrowDown, Mic, Compass, Radio } from 'lucide-react';
// import { useLanguage } from '@/context/LanguageContext';
// import { WHATSAPP_COMMUNITY } from '@/lib/constants';
// import PageIntro from '@/components/animations/PageIntro';
// import HomeDecorations from '@/components/decorations/HomeDecorations';

// // Scroll animation hook
// function useScrollReveal(threshold = 0.1) {
//   const ref = useRef<HTMLElement>(null);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true);
//           observer.unobserve(entry.target);
//         }
//       },
//       { threshold, rootMargin: '0px 0px -50px 0px' }
//     );

//     if (ref.current) {
//       observer.observe(ref.current);
//     }

//     return () => observer.disconnect();
//   }, [threshold]);

//   return { ref, isVisible };
// }

// // Staggered animation hook
// function useStaggeredReveal(itemCount: number, baseDelay = 100) {
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(itemCount).fill(false));

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           for (let i = 0; i < itemCount; i++) {
//             setTimeout(() => {
//               setVisibleItems(prev => {
//                 const newState = [...prev];
//                 newState[i] = true;
//                 return newState;
//               });
//             }, i * baseDelay);
//           }
//           observer.unobserve(entry.target);
//         }
//       },
//       { threshold: 0.2 }
//     );

//     if (containerRef.current) {
//       observer.observe(containerRef.current);
//     }

//     return () => observer.disconnect();
//   }, [itemCount, baseDelay]);

//   return { containerRef, visibleItems };
// }

// export default function Home() {
//   const { language } = useLanguage();
//   const [introComplete, setIntroComplete] = useState(false);
  
//   // Scroll reveals
//   const heroReveal = useScrollReveal(0.1);
//   const believeReveal = useScrollReveal(0.15);
//   const whatWeDoReveal = useScrollReveal(0.15);
//   const bigPictureReveal = useScrollReveal(0.15);
//   const servicesReveal = useScrollReveal(0.15);
//   const ctaReveal = useScrollReveal(0.15);
  
//   // Staggered reveals
//   const pillarsStagger = useStaggeredReveal(3, 120);
//   const cardsStagger = useStaggeredReveal(2, 150);

//   const content = language === 'zh' ? {
//     hero: {
//       label: 'EV GROUP',
//       title1: '每個人背後，',
//       title2: '都有一個',
//       title3: '值得被聽見的故事',
//       desc: 'EV Group 走上街頭，尋找那些你從未想過的可能性',
//       ctaPrimary: '加入社群',
//       ctaSecondary: '了解更多',
//     },
//     believe: {
//       title: 'Everything is possible.',
//       lines: [
//         '不是口號。',
//         '是我們每次走上街頭，從真實的人身上，一次又一次印證的事。',
//         '我們相信，每個人都有值得被看見的可能性。',
//       ],
//     },
//     whatWeDo: {
//       label: '我們做什麼',
//       title: '用內容，呈現真實的世界',
//       body: 'EV Group 做街頭訪問——不是為了流量，是為了探索。我們對每一位受訪者都是第一次相遇，每一條問題都是真心想知道答案。',
//       pillars: [
//         { Icon: Mic, title: '真實訪問', desc: '每位嘉賓，每條問題，都是第一次、真心的對話' },
//         { Icon: Compass, title: '探索可能', desc: '我們不預設答案，只是好奇這個世界還有什麼' },
//         { Icon: Radio, title: '讓故事傳開', desc: '透過內容，把一個人的經歷變成更多人的啟發' },
//       ],
//     },
//     bigPicture: {
//       quote: '「EV 不代表一件事。',
//       quote2: '它代表你自己覺得它代表的那件事。」',
//       sub: '這是我們對這個品牌的想像——一個屬於所有相信可能性的人的符號。',
//     },
//     services: {
//       label: '我們的服務',
//       title: '我們也可以幫你',
//       subtitle: '無論你想壯大業務，還是建立個人品牌，我們把同一套對內容的信念，變成了可以幫到你的服務。',
//       cards: [
//         { title: '內容行銷服務', desc: '專為香港中小企。你只需出鏡，其餘全交給我們。', cta: '了解詳情', link: '/services' },
//         { title: '個人品牌課程', desc: '為在職人士設計。3 天掌握一套可持續執行的個人 IP 系統。', cta: '了解詳情', link: '/coaching' },
//       ],
//     },
//     finalCta: {
//       title: '準備好建立你的品牌了嗎？',
//       desc: '加入我們的社群，與志同道合的人一起，探索更多可能性。',
//       button: '加入社群',
//     },
//   } : {
//     hero: {
//       label: 'EV GROUP',
//       title1: 'Behind Every Person,',
//       title2: 'There is',
//       title3: 'A Story Worth Hearing',
//       desc: 'EV Group hits the streets, searching for possibilities you never imagined.',
//       ctaPrimary: 'Join Community',
//       ctaSecondary: 'Learn More',
//     },
//     believe: {
//       title: 'Everything is possible.',
//       lines: [
//         'Not just a slogan.',
//         'It\'s what we witness again and again, every time we hit the streets.',
//         'We believe everyone has possibilities worth seeing.',
//       ],
//     },
//     whatWeDo: {
//       label: 'WHAT WE DO',
//       title: 'Using Content to Show the Real World',
//       body: 'EV Group does street interviews—not for views, but for exploration. Every interviewee is a first encounter; every question is genuine curiosity.',
//       pillars: [
//         { Icon: Mic, title: 'Authentic Interviews', desc: 'Every guest, every question—a first-time, heartfelt conversation' },
//         { Icon: Compass, title: 'Explore Possibilities', desc: 'We don\'t preset answers; we\'re just curious about what else is out there' },
//         { Icon: Radio, title: 'Spread the Story', desc: 'Through content, turn one person\'s experience into inspiration for many' },
//       ],
//     },
//     bigPicture: {
//       quote: '"EV doesn\'t represent one thing.',
//       quote2: 'It represents whatever you believe it represents."',
//       sub: 'This is our vision for the brand—a symbol for everyone who believes in possibilities.',
//     },
//     services: {
//       label: 'OUR SERVICES',
//       title: 'We Can Help You Too',
//       subtitle: 'Whether you want to grow your business or build a personal brand, we\'ve turned our content philosophy into services that can help.',
//       cards: [
//         { title: 'Content Marketing', desc: 'For Hong Kong SMEs. You just show up; we handle the rest.', cta: 'Learn More', link: '/services' },
//         { title: 'Personal Brand Coaching', desc: 'Designed for working professionals. Master a sustainable personal IP system in 3 days.', cta: 'Learn More', link: '/coaching' },
//       ],
//     },
//     finalCta: {
//       title: 'Ready to Build Your Brand?',
//       desc: 'Join our community and explore more possibilities with like-minded people.',
//       button: 'Join Community',
//     },
//   };

//   return (
//     <>
//       {/* Page Intro Animation */}
//       {!introComplete && <PageIntro onComplete={() => setIntroComplete(true)} />}

//       <main className="page-dark relative overflow-hidden">
//         {/* Noise overlay */}
//         <div className="noise-overlay" />
        
//         {/* Darkroom-style decorations */}
//         <HomeDecorations />

//         {/* Hero Section */}
//         <section
//           ref={heroReveal.ref as React.RefObject<HTMLElement>}
//           className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-0"
//         >
//           <div className="relative layout-container z-10">
//             <div className="max-w-4xl mx-auto text-center">
//               {/* Label */}
//               <span 
//                 className={`text-label mb-8 block transition-all duration-700 ${
//                   introComplete && heroReveal.isVisible 
//                     ? 'opacity-100 translate-y-0' 
//                     : 'opacity-0 translate-y-6'
//                 }`}
//               >
//                 {content.hero.label}
//               </span>
              
//               {/* Headline */}
//               <h1 className="text-display mb-8">
//                 <span 
//                   className={`block transition-all duration-700 delay-100 ${
//                     introComplete && heroReveal.isVisible 
//                       ? 'opacity-100 translate-y-0' 
//                       : 'opacity-0 translate-y-10'
//                   }`}
//                 >
//                   {content.hero.title1}
//                 </span>
//                 <span 
//                   className={`block transition-all duration-700 delay-200 ${
//                     introComplete && heroReveal.isVisible 
//                       ? 'opacity-100 translate-y-0' 
//                       : 'opacity-0 translate-y-10'
//                   }`}
//                 >
//                   {content.hero.title2}
//                 </span>
//                 <span 
//                   className={`block text-gradient-orange transition-all duration-700 delay-300 ${
//                     introComplete && heroReveal.isVisible 
//                       ? 'opacity-100 translate-y-0' 
//                       : 'opacity-0 translate-y-10'
//                   }`}
//                 >
//                   {content.hero.title3}
//                 </span>
//               </h1>
              
//               {/* Accent line */}
//               <div 
//                 className={`accent-line mx-auto mb-10 transition-all duration-700 delay-400 ${
//                   introComplete && heroReveal.isVisible 
//                     ? 'opacity-100 scale-x-100' 
//                     : 'opacity-0 scale-x-0'
//                 }`}
//               />
              
//               {/* Description */}
//               <p 
//                 className={`text-body max-w-2xl mx-auto mb-12 transition-all duration-700 delay-500 ${
//                   introComplete && heroReveal.isVisible 
//                     ? 'opacity-100 translate-y-0' 
//                     : 'opacity-0 translate-y-6'
//                 }`}
//               >
//                 {content.hero.desc}
//               </p>
              
//               {/* CTAs */}
//               <div 
//                 className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-600 ${
//                   introComplete && heroReveal.isVisible 
//                     ? 'opacity-100 translate-y-0' 
//                     : 'opacity-0 translate-y-6'
//                 }`}
//               >
//                 <a
//                   href={WHATSAPP_COMMUNITY}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="btn btn--primary btn--lg hover-glow"
//                 >
//                   {content.hero.ctaPrimary}
//                   <ArrowRight className="w-5 h-5" />
//                 </a>
//                 <a
//                   href="#believe"
//                   className="btn btn--secondary btn--lg"
//                 >
//                   {content.hero.ctaSecondary}
//                   <ArrowDown className="w-5 h-5" />
//                 </a>
//               </div>
//             </div>
//           </div>
          
//           {/* Scroll indicator */}
//           <div 
//             className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-700 delay-700 ${
//               introComplete && heroReveal.isVisible ? 'opacity-100' : 'opacity-0'
//             }`}
//           >
//             <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
//               <div className="w-1 h-2 bg-orange-500 rounded-full animate-bounce" />
//             </div>
//           </div>
//         </section>

//         {/* Believe Section */}
//         <section
//           ref={believeReveal.ref as React.RefObject<HTMLElement>}
//           id="believe"
//           className="section relative"
//         >
//           <div className="relative layout-container z-10">
//             <div className="max-w-3xl mx-auto text-center">
//               <h2 
//                 className={`text-h1 mb-12 transition-all duration-900 ${
//                   believeReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//                 }`}
//               >
//                 {content.believe.title}
//               </h2>
//               <div className="space-y-6">
//                 {content.believe.lines.map((line, index) => (
//                   <p 
//                     key={index}
//                     className={`text-body text-lg transition-all duration-700 ${
//                       believeReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                     }`}
//                     style={{ transitionDelay: `${(index + 1) * 150}ms` }}
//                   >
//                     {line}
//                   </p>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* What We Do Section */}
//         <section
//           ref={whatWeDoReveal.ref as React.RefObject<HTMLElement>}
//           id="whatwedo"
//           className="section relative"
//         >
//           <div className="relative layout-container z-10">
//             <div className="max-w-6xl mx-auto">
//               <div className="text-center mb-20">
//                 <span 
//                   className={`section-label transition-all duration-700 ${
//                     whatWeDoReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                   }`}
//                 >
//                   {content.whatWeDo.label}
//                 </span>
//                 <h2 
//                   className={`text-h2 mb-8 transition-all duration-700 delay-100 ${
//                     whatWeDoReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                   }`}
//                 >
//                   {content.whatWeDo.title}
//                 </h2>
//                 <p 
//                   className={`text-body max-w-3xl mx-auto transition-all duration-700 delay-200 ${
//                     whatWeDoReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                   }`}
//                 >
//                   {content.whatWeDo.body}
//                 </p>
//               </div>

//               {/* Pillars */}
//               <div ref={pillarsStagger.containerRef} className="layout-grid layout-grid--3">
//                 {content.whatWeDo.pillars.map((pillar, index) => {
//                   const IconComponent = pillar.Icon;
//                   return (
//                     <div
//                       key={index}
//                       className={`card card--feature card-hover transition-all duration-600 ${
//                         pillarsStagger.visibleItems[index] 
//                           ? 'opacity-100 translate-y-0' 
//                           : 'opacity-0 translate-y-10'
//                       }`}
//                     >
//                       <div className="icon-box mx-auto mb-8">
//                         <IconComponent className="w-8 h-8" />
//                       </div>
//                       <h3 className="text-h4 mb-4">{pillar.title}</h3>
//                       <p className="text-body-sm">{pillar.desc}</p>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Big Picture Quote */}
//         <section
//           ref={bigPictureReveal.ref as React.RefObject<HTMLElement>}
//           className="section relative overflow-hidden"
//         >
//           <div className="relative layout-container z-10">
//             <div className="max-w-3xl mx-auto text-center">
//               <p 
//                 className={`text-h2 leading-tight mb-6 transition-all duration-900 ${
//                   bigPictureReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//                 }`}
//               >
//                 {content.bigPicture.quote}
//               </p>
//               <p 
//                 className={`text-h2 text-gradient-gold leading-tight mb-10 transition-all duration-900 delay-150 ${
//                   bigPictureReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//                 }`}
//               >
//                 {content.bigPicture.quote2}
//               </p>
//               <p 
//                 className={`text-body max-w-xl mx-auto transition-all duration-700 delay-300 ${
//                   bigPictureReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                 }`}
//               >
//                 {content.bigPicture.sub}
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Services Section */}
//         <section
//           ref={servicesReveal.ref as React.RefObject<HTMLElement>}
//           id="services"
//           className="section relative"
//         >
//           <div className="relative layout-container z-10">
//             <div className="max-w-5xl mx-auto">
//               <div className="text-center mb-16">
//                 <span 
//                   className={`section-label transition-all duration-700 ${
//                     servicesReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                   }`}
//                 >
//                   {content.services.label}
//                 </span>
//                 <h2 
//                   className={`text-h2 mb-6 transition-all duration-700 delay-100 ${
//                     servicesReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                   }`}
//                 >
//                   {content.services.title}
//                 </h2>
//                 <p 
//                   className={`text-body max-w-2xl mx-auto transition-all duration-700 delay-200 ${
//                     servicesReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                   }`}
//                 >
//                   {content.services.subtitle}
//                 </p>
//               </div>

//               {/* Service Cards */}
//               <div ref={cardsStagger.containerRef} className="layout-grid layout-grid--2">
//                 {content.services.cards.map((card, index) => (
//                   <Link
//                     key={index}
//                     to={card.link}
//                     className={`card card--elevated card-hover flex flex-col justify-between min-h-[300px] group transition-all duration-700 ${
//                       cardsStagger.visibleItems[index] 
//                         ? 'opacity-100 translate-x-0' 
//                         : 'opacity-0 -translate-x-10'
//                     }`}
//                   >
//                     <div>
//                       <h3 className="text-h3 mb-5 group-hover:text-orange-500 transition-colors">
//                         {card.title}
//                       </h3>
//                       <p className="text-body">{card.desc}</p>
//                     </div>
//                     <div className="mt-8 flex items-center gap-2 text-orange-500 group-hover:gap-4 transition-all">
//                       <span className="text-sm font-medium">{card.cta}</span>
//                       <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Final CTA */}
//         <section
//           ref={ctaReveal.ref as React.RefObject<HTMLElement>}
//           className="section-lg relative"
//         >
//           <div className="relative layout-container z-10">
//             <div className="max-w-2xl mx-auto text-center">
//               <h2 
//                 className={`text-h2 mb-6 transition-all duration-900 ${
//                   ctaReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
//                 }`}
//               >
//                 {content.finalCta.title}
//               </h2>
//               <p 
//                 className={`text-body mb-12 max-w-lg mx-auto transition-all duration-700 delay-150 ${
//                   ctaReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                 }`}
//               >
//                 {content.finalCta.desc}
//               </p>
//               <div
//                 className={`transition-all duration-700 delay-300 ${
//                   ctaReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
//                 }`}
//               >
//                 <a
//                   href={WHATSAPP_COMMUNITY}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="btn btn--primary btn--lg hover-glow"
//                 >
//                   {content.finalCta.button}
//                   <ArrowRight className="w-5 h-5" />
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }
