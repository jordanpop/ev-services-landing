import { useState } from 'react';
import { ArrowRight, ChevronDown, Check, Clock, TrendingDown, Compass } from 'lucide-react';
import { SCHEDULING_LINK } from '@/lib/constants';
import { useIntersectionObserver, useStaggeredAnimation } from '@/hooks/useIntersectionObserver';
import ServicesDecorations from '@/components/decorations/ServicesDecorations';

const hero = {
  label: '內容行銷服務',
  title: '你只需出鏡，',
  titleEm: '其餘交給我們',
  desc: '想在 Instagram 上建立真實連結，但時間根本不夠？我們幫你把這件事做好。',
  ctaPrimary: '預約免費諮詢',
  ctaSecondary: '了解服務流程',
  stats: [
    { num: '20+', label: '服務客戶' },
    { num: '3M+', label: '累計觸及' },
    { num: '30K+', label: '粉絲增長' },
  ],
};

const painPoints = [
  {
    Icon: Clock,
    title: '本業已經夠忙，哪有餘力做內容',
    desc: '顧客、員工、日常營運——每天已經滿檔。內容想做，但總是排在最後，一拖就是幾個月。',
  },
  {
    Icon: TrendingDown,
    title: '偶爾發一兩條，效果微乎其微',
    desc: '沒有固定節奏，風格不統一，演算法自然不推。不是你做得差，是缺少一套系統。',
  },
  {
    Icon: Compass,
    title: '不知道從哪裡入手',
    desc: '目標受眾想看什麼？什麼格式有效？試過自己做、試過找人做，結果都一樣——花了錢，換來幾個 like。不是你的問題，是你從來沒有一套真正適合香港市場的內容系統。',
  },
];

const solution = {
  label: '我們的解決方案',
  title: '你只需做兩件事',
  subtitle: '策略、腳本、剪輯、發布——全部我們負責。',
  things: [
    { num: '1', title: '每週發 3 條語音訊息給我們', desc: '我們會根據市場研究提供主題方向，你只需用最自然的方式錄製語音。' },
    { num: '2', title: '按照腳本自行拍攝', desc: '我們提供逐字稿和拍攝指導，你只需按指示完成。' },
  ],
  restHeading: '其餘的，交給我們',
  restList: [
    '每月 12 條專業 Reels 短片',
    '完整內容策略及主題規劃',
    '腳本撰寫（逐字稿，配合你的語氣）',
    '拍攝指導',
    '後期剪輯、字幕、視覺效果',
    '排程發布',
    '專屬客戶經理對接',
  ],
};

const diff = {
  title: '我們只做真正有效的事',
  body: 'Instagram Reels 的核心是真實，不是製作。用戶滑動時，他們在找的是一個真實的人——不是一個品牌。我們的工作，是讓你的影片看起來像你自己在說話，而不是在賣東西。這樣的內容，觀眾才會停下來，演算法才會推。我們用同一套方法把自家帳號做到 30K+，我們只教我們自己在用的東西。',
};

const process = {
  label: '合作流程',
  title: '五步啟動你的品牌成長',
  subtitle: '從諮詢到上線，清晰透明。',
  steps: [
    { num: '1', title: '免費品牌諮詢', desc: '30 分鐘線上會議，了解品牌定位、目標客群和業務需求。' },
    { num: '2', title: '策略規劃', desc: '制定專屬內容策略、主題日曆和視覺風格指南。' },
    { num: '3', title: '內容製作', desc: '腳本撰寫、拍攝指導、影片剪輯和文案優化。' },
    { num: '4', title: '審核發佈', desc: '內容經你確認後，按最佳時段排程發佈。' },
    { num: '5', title: '分析與優化', desc: '基於數據和洞察持續改進。' },
  ],
};

const pkg = {
  label: '服務配套',
  title: '一個月費，全部幫你搞掂',
  subtitle: '你只需配合兩件事：發語音、對住鏡頭。其餘全部我們處理。',
  name: 'Instagram Reels 內容行銷方案',
  subname: '專為香港中小企業而設',
  features: [
    '每月 12 條專業 Reels 短片',
    '完整內容策略及主題規劃',
    '腳本撰寫（逐字稿，配合你的語氣）',
    '拍攝指導',
    '後期剪輯、字幕、視覺效果',
    '排程發布',
    '專屬客戶經理對接',
  ],
  note: '最低合約期 3 個月。首月包含品牌調研及帳號優化，不另收費。',
  cta: '預約 30 分鐘免費諮詢，了解是否適合。',
};

const results = {
  label: '真實客戶',
  title: '真實數據',
  subtitle: '以下為部分合作客戶的真實數據。',
  cases: [
    {
      tag: '遊戲業', tagColor: 'orange', name: '本地遊戲品牌',
      image: '/images/services/Service_result1.png',
      followersBefore: '4000+', followersAfter: '6000+',
      viewsBefore: '~2000', viewsAfter: '5000-10k+',
    },
    {
      tag: '教育業', tagColor: 'pink', name: '補習老師',
      image: '/images/services/Service_result2.png',
      followersBefore: '~700', followersAfter: '1800+',
      viewsBefore: '~1-2k', viewsAfter: '4k-10k+',
    },
    {
      tag: '保險業', tagColor: 'blue', name: '保險從業員個人品牌',
      image: '/images/services/Service_result3.png',
      followersBefore: '0', followersAfter: '4800+',
      viewsBefore: '-', viewsAfter: '平均10k',
    },
  ],
  metrics: { followers: '粉絲', views: '平均觀看' },
};

const faq = [
  { q: '我需要自己想內容嗎？', a: '不需要——內容方向全部由我們負責。你每週只需發 3 段語音給我們，我們會把它轉化成完整的 Reels 腳本。當然，如果你有自己的想法，我們也非常歡迎，會幫你優化和整合。' },
  { q: '我不懂拍片，可以嗎？', a: '可以。我們會提供逐字腳本和拍攝指導，你只需按照指示拍攝。不需要任何拍攝經驗，用手機已經足夠。' },
  { q: '多快可以見到效果？', a: '一般首月已會看到觸及率和互動率的提升。粉絲穩定增長通常在第 2-3 個月開始加速。我們建議最少合作 3 個月，讓內容系統有足夠時間建立。' },
  { q: '適合哪些行業？', a: '只要你的業務面向消費者，基本上都適合。現有客戶包括餐飲、零售、美容、健康、專業服務等行業。如不確定是否適合，可以先預約免費諮詢了解。' },
  { q: '我可以選擇適合自己的方案嗎？', a: '可以。預約免費諮詢後，我們會先了解你的業務現況和需求，再建議最合適的合作方式。方案有一定的框架，但具體細節可以在諮詢時討論。' },
];

const cta = {
  title: '想知道這套方法適不適合你的業務？',
  desc: '預約 30 分鐘免費諮詢。我們會了解你的業務現況，直接告訴你適不適合、能帶來什麼效果。',
  button: '立即預約免費諮詢',
};

export default function Services() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const heroAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.1 });
  const painPointsAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const solutionAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const diffAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.2 });
  const processAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const packageAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const resultsAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const faqAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.15 });
  const ctaAnim = useIntersectionObserver<HTMLElement>({ threshold: 0.2 });

  const painPointsStagger = useStaggeredAnimation(3, 150);
  const processStagger = useStaggeredAnimation(5, 120);
  const resultsStagger = useStaggeredAnimation(3, 150);
  const faqStagger = useStaggeredAnimation(5, 100);

  return (
    <main className="page-dark relative min-h-screen">
      <div className="noise-overlay" />
      <ServicesDecorations />

      {/* Hero */}
      <section
        ref={heroAnim.ref}
        className="relative pt-20 pb-12 lg:pt-24 lg:pb-16 overflow-hidden"
      >
        <div className="relative layout-container z-10">
          <div className="max-w-5xl mx-auto text-center">
            <span
              className={`text-label mb-6 block transition-all duration-800 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {hero.label}
            </span>
            <h1
              className={`text-display font-bold text-white mb-6 transition-all duration-800 delay-100 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {hero.title}<br />
              <span className="text-gradient-orange">{hero.titleEm}</span>
            </h1>
            <p
              className={`text-body max-w-2xl mx-auto mb-8 leading-relaxed transition-all duration-800 delay-200 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {hero.desc}
            </p>
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-800 delay-300 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <a
                href={SCHEDULING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--lg hover-glow"
              >
                {hero.ctaPrimary}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#process" className="btn btn--secondary btn--lg">
                {hero.ctaSecondary}
              </a>
            </div>
            <div
              className={`flex flex-wrap justify-center gap-8 lg:gap-16 transition-all duration-800 delay-400 ${
                heroAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {hero.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{stat.num}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section ref={painPointsAnim.ref} className="section relative" id="pain">
        <div className="relative layout-container z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span
                className={`text-label transition-all duration-800 ${
                  painPointsAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                你是否也有同感？
              </span>
              <h2
                className={`text-h2 font-bold text-white mb-4 transition-all duration-800 delay-100 ${
                  painPointsAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                想做 Instagram，但現實係咁
              </h2>
            </div>
            <div ref={painPointsStagger.containerRef} className="layout-grid layout-grid--3">
              {painPoints.map((item, index) => {
                const IconComponent = item.Icon;
                return (
                  <div
                    key={index}
                    className={`card card-hover transition-all duration-700 ${
                      painPointsStagger.visibleItems[index]
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-10'
                    }`}
                  >
                    <div className="icon-box mb-6">
                      <IconComponent className="w-7 h-7" />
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

      {/* Solution */}
      <section ref={solutionAnim.ref} className="section relative" id="solution">
        <div className="relative layout-container z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span
                className={`text-label transition-all duration-800 ${
                  solutionAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {solution.label}
              </span>
              <h2
                className={`text-h2 font-bold text-white mb-4 transition-all duration-800 delay-100 ${
                  solutionAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {solution.title}
              </h2>
              <p
                className={`text-body transition-all duration-800 delay-200 ${
                  solutionAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {solution.subtitle}
              </p>
            </div>
            <div className="layout-grid layout-grid--2 mb-12">
              {solution.things.map((thing, index) => (
                <div
                  key={index}
                  className={`card card--elevated relative overflow-hidden transition-all duration-700 ${
                    solutionAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${(index + 3) * 100}ms` }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl" />
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-black text-2xl font-bold mb-6">
                      {thing.num}
                    </div>
                    <h3 className="text-h4 font-bold text-white mb-3">{thing.title}</h3>
                    <p className="text-body-sm text-gray-400 leading-relaxed">{thing.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div
              className={`card transition-all duration-800 delay-500 ${
                solutionAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h3 className="text-h4 font-bold text-white mb-6 text-center">{solution.restHeading}</h3>
              <div className="layout-grid layout-grid--3 gap-4">
                {solution.restList.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-orange-500" />
                    </div>
                    <span className="text-gray-400 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Difference */}
      <section ref={diffAnim.ref} className="section relative" id="diff">
        <div className="relative layout-container z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className={`text-h2 font-bold text-white mb-8 transition-all duration-800 ${
                diffAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {diff.title}
            </h2>
            <p
              className={`text-body text-lg leading-relaxed transition-all duration-800 delay-200 ${
                diffAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {diff.body}
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section ref={processAnim.ref} className="section relative" id="process">
        <div className="relative layout-container z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span
                className={`text-label transition-all duration-800 ${
                  processAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {process.label}
              </span>
              <h2
                className={`text-h2 font-bold text-white mb-4 transition-all duration-800 delay-100 ${
                  processAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {process.title}
              </h2>
              <p
                className={`text-body transition-all duration-800 delay-200 ${
                  processAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {process.subtitle}
              </p>
            </div>
            <div ref={processStagger.containerRef} className="space-y-6">
              {process.steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex gap-6 transition-all duration-700 ${
                    processStagger.visibleItems[index]
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-8'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-black font-bold ${
                        index % 2 === 0 ? 'bg-orange-500' : 'bg-blue-600'
                      }`}
                    >
                      {step.num}
                    </div>
                    {index < process.steps.length - 1 && (
                      <div className="w-0.5 flex-1 bg-white/10 mt-4" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="text-h4 font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-gray-400">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Package */}
      <section ref={packageAnim.ref} className="section relative" id="package">
        <div className="orb orb--orange w-96 h-96 top-1/2 right-0 opacity-50" />
        <div className="relative layout-container z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span
                className={`text-label transition-all duration-800 ${
                  packageAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {pkg.label}
              </span>
              <h2
                className={`text-h2 font-bold text-white mb-4 transition-all duration-800 delay-100 ${
                  packageAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {pkg.title}
              </h2>
              <p
                className={`text-body transition-all duration-800 delay-200 ${
                  packageAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {pkg.subtitle}
              </p>
            </div>
            <div
              className={`bg-gradient-to-br from-[#0f0f0f] to-[#0a0a0a] rounded-3xl p-1 border border-orange-500/20 overflow-hidden transition-all duration-800 delay-300 ${
                packageAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="bg-black/50 rounded-[22px] p-6 lg:p-10">
                <div className="text-center mb-8 pb-8 border-b border-white/5">
                  <h3 className="text-h3 font-bold text-white mb-2">{pkg.name}</h3>
                  <p className="text-gray-500">{pkg.subname}</p>
                </div>
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-5 h-5 text-orange-500" />
                      </div>
                      <span className="text-white">{feature}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-gray-500 mb-8 text-center">{pkg.note}</p>
                <a
                  href={SCHEDULING_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary w-full btn--lg hover-glow"
                >
                  {pkg.cta}
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section ref={resultsAnim.ref} className="section relative" id="results">
        <div className="relative layout-container z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span
                className={`text-label transition-all duration-800 ${
                  resultsAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {results.label}
              </span>
              <h2
                className={`text-h2 font-bold text-white mb-4 transition-all duration-800 delay-100 ${
                  resultsAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {results.title}
              </h2>
              <p
                className={`text-body transition-all duration-800 delay-200 ${
                  resultsAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {results.subtitle}
              </p>
            </div>
            <div ref={resultsStagger.containerRef} className="layout-grid layout-grid--3">
              {results.cases.map((item, index) => (
                <div
                  key={index}
                  className={`card overflow-hidden card-hover transition-all duration-700 ${
                    resultsStagger.visibleItems[index]
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-10'
                  }`}
                >
                  <div className="aspect-video bg-gradient-to-br from-[#1a1d2e] to-[#0a0a0a] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${
                        item.tagColor === 'orange' ? 'bg-orange-500/20 text-orange-400' :
                        item.tagColor === 'pink' ? 'bg-pink-500/20 text-pink-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <h3 className="text-h4 font-bold text-white mb-4">{item.name}</h3>
                    <div className="space-y-3">
                      <div>
                        <span className="text-xs text-gray-500 block mb-1">{results.metrics.followers}</span>
                        <div className="flex items-center gap-2">
                          {item.followersBefore && (
                            <span className="text-gray-400">{item.followersBefore}</span>
                          )}
                          {item.followersBefore && <ArrowRight className="w-4 h-4 text-orange-500" />}
                          <span className="text-xl font-bold text-orange-500">{item.followersAfter}</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 block mb-1">{results.metrics.views}</span>
                        <div className="flex items-center gap-2">
                          {item.viewsBefore && item.viewsBefore !== '-' && (
                            <span className="text-gray-400">{item.viewsBefore}</span>
                          )}
                          {item.viewsBefore && item.viewsBefore !== '-' && <ArrowRight className="w-4 h-4 text-orange-500" />}
                          <span className="text-xl font-bold text-orange-500">{item.viewsAfter}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section ref={faqAnim.ref} className="section relative" id="faq">
        <div className="relative layout-container z-10">
          <div className="max-w-3xl mx-auto">
            <h2
              className={`text-h2 font-bold text-white mb-12 text-center transition-all duration-800 ${
                faqAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              常見問題
            </h2>
            <div ref={faqStagger.containerRef} className="space-y-4">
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
                    <p className="px-5 pb-5 text-gray-400">{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section ref={ctaAnim.ref} className="section-lg relative">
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
              {cta.title}
            </h2>
            <p
              className={`text-body mb-8 max-w-2xl mx-auto transition-all duration-800 delay-150 ${
                ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              {cta.desc}
            </p>
            <div className="pb-8">
              <a
                href={SCHEDULING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn--primary btn--lg hover-glow transition-all duration-800 delay-300 ${
                  ctaAnim.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {cta.button}
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
