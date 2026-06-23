import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type Language = 'en' | 'zh';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string | string[];
  refreshKey: number;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Content Marketing',
    'nav.coaching': 'Coaching',
    'nav.collaboration': 'Contact Us',
    'nav.community': 'Community',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.schedule': 'Book a Call',
    'nav.enter_community': 'Enter Community',
    
    // Hero
    'hero.label': 'EV GROUP',
    'hero.headline1': 'Behind Every Person,',
    'hero.headline2': 'A Story',
    'hero.headline3': 'Worth Hearing',
    'hero.subheadline': 'EV Group hits the streets, searching for possibilities you never imagined.',
    'hero.cta_primary': 'Enter Community',
    'hero.cta_secondary': 'See services',
    
    // Services Section
    'services.title1': 'WHAT',
    'services.title2': 'WE DO',
    'services.subtitle': 'Three ways we help you show up consistently—and convert attention into trust.',
    'services.card1.title': 'Content Marketing',
    'services.card1.desc': 'Editorial strategy + publishing systems.',
    'services.card2.title': 'Personal Branding',
    'services.card2.desc': 'Positioning, voice, and visual identity.',
    'services.card3.title': '1:1 Coaching',
    'services.card3.desc': 'Build your own content engine.',
    'services.link': 'Explore the process →',
    
    // Process Section
    'process.title': 'HOW IT WORKS',
    'process.step1.title': 'Discovery',
    'process.step1.desc': 'Goals, audience, and content audit.',
    'process.step2.title': 'Strategy',
    'process.step2.desc': 'Positioning, topics, and channel plan.',
    'process.step3.title': 'System',
    'process.step3.desc': 'Templates, workflows, and publishing rhythm.',
    'process.step4.title': 'Optimize',
    'process.step4.desc': 'Iterate based on data and feedback.',
    'process.cta': 'Get your custom plan →',
    
    // Content System Section
    'system.headline': 'BUILD A CONTENT ENGINE THAT RUNS WEEK AFTER WEEK',
    'system.body': 'One strong idea becomes a week of posts—without the daily chaos.',
    'system.check1': 'Repurposing workflow',
    'system.check2': 'Scheduling + handoffs',
    'system.check3': 'Weekly consistency score',
    'system.cta': 'See the system in action',
    
    // Results Section
    'results.stat1': '12+',
    'results.stat1.label': 'Clients launched',
    'results.stat2': '8.2M+',
    'results.stat2.label': 'Impressions generated',
    'results.stat3': '180+',
    'results.stat3.label': 'Pieces of content shipped',
    'results.quote': 'The best investment we made this year was building a system around our founder\'s voice.',
    'results.attribution': '— Creative Director, SaaS Brand',
    'results.cta': 'Read the case studies',
    
    // Coaching Section
    'coaching.headline': '1:1 COACHING TO BUILD YOUR PERSONAL BRAND',
    'coaching.body': 'Weekly sessions, feedback, and a plan you can execute—whether you\'re starting or scaling.',
    'coaching.bullet1': 'Clarity on positioning and voice',
    'coaching.bullet2': 'Content templates and feedback loops',
    'coaching.bullet3': 'Accountability + weekly action items',
    'coaching.cta': 'Apply for coaching',
    
    // Collaboration Section
    'collab.headline': 'COLLABORATE TO AMPLIFY YOUR MESSAGE',
    'collab.body': 'Joint campaigns, co-branded content, and shared audiences—built with care.',
    'collab.cta': 'Start a partnership',
    
    // Blog Section
    'blog.title': 'LATEST INSIGHTS',
    'blog.subtitle': 'Short reads on positioning, content systems, and growth.',
    'blog.post1.title': 'What is Personal Branding and Why You Need It',
    'blog.post1.category': 'Strategy',
    'blog.post1.time': '6 min',
    'blog.post2.title': 'How to Position Yourself in a Crowded Market',
    'blog.post2.category': 'Systems',
    'blog.post2.time': '7 min',
    'blog.post3.title': 'The EV Group Method: From Content to Revenue',
    'blog.post3.category': 'Growth',
    'blog.post3.time': '5 min',
    'blog.link': 'Browse all articles →',
    
    // Blog Post Categories
    'blog.category.strategy': 'Strategy',
    'blog.category.systems': 'Systems',
    'blog.category.growth': 'Growth',
    
    // Contact Section
    'contact.headline': 'READY TO BUILD YOUR BRAND?',
    'contact.body': 'Tell us what you\'re building. We\'ll reply within 2 business days.',
    'contact.cta_primary': 'Book a discovery call',
    'contact.cta_secondary': 'Or email hello@evgroup.hk',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.company': 'Company / Role',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send message',
    
    // Footer
    'footer.copyright': '© EV Group Limited. All rights reserved.',
    'footer.links': ['Content Marketing', 'Coaching', 'Contact', 'Community', 'Blog'],
    
    // Blog Posts Content
    'blog.post1.content': [
      'Every world-class company has one thing in common: a powerful personal brand behind it.',
      'Think about it: Tesla? Elon Musk. Apple? Steve Jobs. Amazon? Jeff Bezos.',
      'Many people believe that to build a successful personal brand, you first need strong credentials - university degrees, impressive job titles, major company experience, professional certifications.',
      'But the truth? You don\'t need to wait a single second.',
      'Building your personal brand IS the fastest and most effective way to build your credentials and position.',
      'What You Can Become:',
      '1. Disciplined with Strong Image: Develop self-discipline and create a recognizable professional image',
      '2. Accountable and Capable: Build reputation for reliability and competence',
      '3. Responsible Leader: Establish yourself as someone others can depend on',
      'What You Can Have:',
      '1. Professional Network: Connect with industry leaders and collaborators',
      '2. Social Media Influence: Build engaged following that trusts your expertise',
      '3. Business Opportunities: Attract partnerships, clients, and high-value projects',
      'Real Success Stories:',
      'Personal branding has created some of the most successful entrepreneurs of our time:',
      '- Iman Gadzhi: Built 10-year personal brand, achieved multi-million dollar net worth',
      '- Gary Vee: Became social media marketing authority, founded 9-figure company VaynerMedia',
      '- Alex Hormozi: Overcame multiple startup failures, leveraged 8 million followers across platforms to reach $100M net worth by age 31',
      'The Success Formula:',
      'The most successful people = The most needed by the market',
      'This comes from two essential elements:',
      '1. Technical Skills: Your expertise, systems, and professional capabilities',
      '2. Influence: Your PERSONAL BRAND',
      'Every successful person will have a personal brand. EV Group helps you master both: building your own powerful personal brand and learning how to build brands for others.',
      'Ready to start? Let\'s build your influence together.'
    ],
    
    'blog.post2.content': [
      'In a world where everyone is creating content, how do you stand out? The answer isn\'t creating more content - it\'s about positioning yourself uniquely.',
      'Positioning is how you occupy a specific space in your audience\'s mind. It\'s the answer to: "When someone needs what I offer, why should they think of me first?"',
      'Understanding Your Unique Value Proposition:',
      'Your positioning starts with your Unique Value Proposition (UVP) - the compelling reason why clients should choose you over others.',
      'Finding Your UVP:',
      '1. Reflect on Your Strengths: What skills do you have that others don\'t? What experiences have shaped your perspective? What do people consistently come to you for?',
      '2. Identify Your Passion: What topics can you discuss endlessly? What problems do you genuinely care about solving?',
      '3. Research Your Audience: What challenges keep them up at night? What solutions have they already tried?',
      '4. Analyze the Competition: What are others in your space doing? Where are the gaps in the market?',
      'The Positioning Formula:',
      'Your unique positioning exists at the intersection of: What you\'re exceptionally good at, What you\'re passionate about, What the market needs, What competitors aren\'t providing.',
      'Crafting Your Positioning Statement:',
      'Template: "I help [specific audience] achieve [specific outcome] through [unique approach]."',
      'Examples:',
      '- "I help corporate professionals transition to entrepreneurship through personal brand building and digital presence."',
      '- "I help fitness coaches scale their income through content marketing and automated client acquisition systems."',
      'Testing Your Positioning:',
      'Strong positioning should be immediately clear, specific, different, believable, and memorable.',
      'Taking Action:',
      '1. This week: Write down 3 things you\'re uniquely good at',
      '2. This month: Interview 5 potential clients about their biggest challenges',
      '3. This quarter: Test your positioning statement in your content and conversations',
      '4. This year: Become known for ONE specific thing',
      'Remember: The riches are in the niches. The more specific your positioning, the more magnetic you become to your ideal clients.'
    ],
    
    'blog.post3.content': [
      'Content creation is everywhere. But most creators face the same problem: lots of content, little revenue.',
      'At EV Group, we don\'t just help you create content. We help you build a systematic approach that turns your expertise into income.',
      'The Traditional Content Problem:',
      'Most people approach content like this: Create content randomly, Post when they remember, Hope someone notices, Wonder why nothing happens.',
      'This approach leads to burnout, frustration, confusion, and giving up entirely.',
      'The EV Group Method:',
      'We\'ve developed a proven system that transforms content from a time drain into a revenue engine.',
      'Phase 1: Strategic Foundation',
      'Define Your Monetization Goal: Before creating content, know how you\'ll make money - Coaching services? Digital products? Consulting? Speaking engagements?',
      'Identify Your Ideal Client: Who pays for your services? What problems do they have? Where do they spend time online?',
      'Phase 2: Content Architecture',
      'The Content Pyramid:',
      'Top (Awareness): Free valuable content, Social media posts, Blog articles - Purpose: Attract attention',
      'Middle (Consideration): Lead magnets, Email sequences, Webinars - Purpose: Build trust',
      'Bottom (Conversion): Sales pages, Strategy calls, Payment processing - Purpose: Generate revenue',
      'Phase 3: The Content Engine',
      'Core Content: Create one substantial piece weekly - Long-form blog post, YouTube video, Podcast episode, Newsletter',
      'Content Repurposing: Turn that one piece into 20+ smaller pieces - Social media posts, Quote graphics, Short videos, Email snippets',
      'Phase 4: Conversion System',
      'Every piece of content should: Provide genuine value, Showcase your expertise, Include a clear next step, Lead toward your offer',
      'Phase 5: Optimization & Scale',
      'Track What Matters: Which content gets most engagement? Where do leads come from? What converts to sales?',
      'Real Results:',
      'Our clients typically see: 3-5x increase in qualified leads within 90 days, 40-60% reduction in content creation time, 2-3x increase in conversion rates',
      'Ready to Transform Your Content?',
      'Schedule a strategy call with EV Group. We\'ll review your current approach, identify opportunities, and create a custom plan for turning your content into consistent revenue.',
      'Because content without strategy is just noise. But strategic content? That\'s a business.'
    ],
    
    // Service Pages
    'content_marketing.hero.title': 'CONTENT MARKETING THAT POSITIONS YOU AS THE EXPERT',
    'content_marketing.hero.subtitle': 'Editorial strategy and publishing systems that convert attention into trust.',
    'content_marketing.whatwedo.title': 'What We',
    'content_marketing.whatwedo.title2': 'Do',
    'content_marketing.process.title': 'Our',
    'content_marketing.process.title2': 'Process',
    'content_marketing.cta.title': 'Ready to Transform Your Content?',
    'content_marketing.cta.subtitle': 'Schedule a free strategy call and discover how we can help you build a content system that drives real results.',
    
    'coaching.hero.title': 'PERSONAL BRAND COACHING',
    'coaching.hero.subtitle': 'One-on-one guidance for building an influential personal brand.',
    'coaching.learn.title': 'What You\'ll',
    'coaching.learn.title2': 'Learn',
    'coaching.learn.subtitle': 'Personal branding is not about packaging yourself—it\'s about authentically showing who you truly are.',
    'coaching.includes.title': 'Coaching',
    'coaching.includes.title2': 'Includes',
    'coaching.for.title': 'Who This',
    'coaching.for.title2': 'Is For',
    'coaching.truth.title': 'The Truth About Personal Branding',
    'coaching.truth.subtitle': 'Many think you need credentials first—degrees, certifications, big company experience. But the truth is:',
    'coaching.truth.highlight': 'You don\'t need to wait a single second.',
    'coaching.truth.body': 'Building your personal brand IS the fastest way to build your credentials and position.',
    'coaching.cta.title': 'Start Your Brand',
    'coaching.cta.title2': 'Journey',
    'coaching.cta.subtitle': 'Apply for coaching today and take the first step toward building a personal brand that opens doors.',
    
    'collaboration.hero.title': 'PARTNER WITH EV GROUP',
    'collaboration.hero.subtitle': 'Strategic brand partnerships and collaborations.',
    'collaboration.types.title': 'Collaboration',
    'collaboration.types.title2': 'Types',
    'collaboration.partner.title': 'Who We',
    'collaboration.partner.title2': 'Partner With',
    'collaboration.benefits.title': 'Partnership',
    'collaboration.benefits.title2': 'Benefits',
    'collaboration.how.title': 'How It',
    'collaboration.how.title2': 'Works',
    'collaboration.cta.title': 'Let\'s Build Something',
    'collaboration.cta.title2': 'Together',
    'collaboration.cta.subtitle': 'Ready to explore a partnership? Let\'s discuss how we can create value together.',
    
    // Blog Page
    'blog.cta.title': 'Want to',
    'blog.cta.title2': 'Learn More?',
    'blog.cta.subtitle': 'Schedule a free strategy call and let\'s discuss how we can help you build your personal brand.',
    
    // Blog Post Page
    'blogpost.cta.title': 'Ready to Build Your Brand?',
    'blogpost.cta.subtitle': 'Schedule a free strategy call and let\'s discuss how we can help you achieve your goals.',
    
    // Common
    'common.learn_more': 'Learn More',
    'common.schedule_call': 'Schedule a Call',
    'common.read_more': 'Read More',
    'common.back': 'Back',
    'common.get_started': 'Get Started',
    'common.apply_now': 'Apply Now',
  },
  
  zh: {
    // Navigation
    'nav.home': '首頁',
    'nav.services': '內容行銷',
    'nav.coaching': '個人品牌',
    'nav.collaboration': '訪問合作',
    'nav.community': '社群',
    'nav.blog': '最新觀點',
    'nav.contact': '聯絡',
    'nav.schedule': '預約通話',
    'nav.enter_community': '加入社群',
    
    // Hero
    'hero.label': 'EV GROUP',
    'hero.headline1': '每個人背後，',
    'hero.headline2': '都有一個',
    'hero.headline3': '值得被聽見的故事',
    'hero.subheadline': 'EV Group 是一個為有創業心的年輕人而建的社群——提供資源、內容和工具，幫你實現你想做的事。',
    'hero.cta_primary': '加入社群',
    'hero.cta_secondary': '查看服務',
    
    // Services Section
    'services.title1': '從這裡',
    'services.title2': '開始',
    'services.subtitle': '無論你想壯大業務，還是建立個人品牌，我們把同一套對內容的信念，變成了兩個可以幫到你的資源。',
    'services.card1.title': '內容行銷',
    'services.card1.desc': '專為香港中小企及個人創業者。你只需出鏡，其餘全交給我們。',
    'services.card2.title': '個人品牌',
    'services.card2.desc': '為在職人士設計。一套可持續執行的個人 IP 系統。',
    'services.card3.title': '免費社群',
    'services.card3.desc': '一個為有創業心的年輕人而建的免費 WhatsApp 社群。',
    'services.link': '探索流程 →',
    
    // Process Section
    'process.title': '合作流程',
    'process.step1.title': '諮詢',
    'process.step1.desc': '了解你的業務現況、目標和受眾。',
    'process.step2.title': '策略規劃',
    'process.step2.desc': '制定內容方向、主題和發布節奏。',
    'process.step3.title': '內容製作',
    'process.step3.desc': '腳本、拍攝指導、剪輯、發布——全部我們負責。',
    'process.step4.title': '審核發佈',
    'process.step4.desc': '內容經您確認後，按最佳時段排程發佈。',
    'process.cta': '獲取你的定制計劃 →',
    
    // Content System Section
    'system.headline': '建立一個每週持續運作的內容引擎',
    'system.body': '一個強大的想法可以變成一整週的內容——無需每日混亂。',
    'system.check1': '內容再利用工作流程',
    'system.check2': '排程和交接',
    'system.check3': '每週一致性評分',
    'system.cta': '查看系統實際運作',
    
    // Results Section
    'results.stat1': '12+',
    'results.stat1.label': '客戶成功啟動',
    'results.stat2': '820萬+',
    'results.stat2.label': '產生的曝光次數',
    'results.stat3': '180+',
    'results.stat3.label': '發布的內容作品',
    'results.quote': '今年我們最好的投資是圍繞創辦人的聲音建立一個系統。',
    'results.attribution': '— SaaS 品牌創意總監',
    'results.cta': '閱讀案例研究',
    
    // Coaching Section
    'coaching.headline': '一對一教練幫助你建立個人品牌',
    'coaching.body': '每週會議、反饋和可執行的計劃——無論你是剛起步還是擴展規模。',
    'coaching.bullet1': '定位和品牌聲音的清晰度',
    'coaching.bullet2': '內容模板和反饋循環',
    'coaching.bullet3': '問責制 + 每週行動項目',
    'coaching.cta': '申請教練服務',
    
    // Collaboration Section
    'collab.headline': '合作擴大你的影響力',
    'collab.body': '聯合活動、聯合品牌內容和共享受眾——用心打造。',
    'collab.cta': '開始合作',
    
    // Blog Section
    'blog.title': '最新觀點',
    'blog.subtitle': '關於定位、內容系統和成長的簡短閱讀。',
    'blog.post1.title': '什麼是個人品牌？為什麼你需要它？',
    'blog.post1.category': '策略',
    'blog.post1.time': '6 分鐘',
    'blog.post2.title': '如何在擁擠的市場中定位自己',
    'blog.post2.category': '系統',
    'blog.post2.time': '7 分鐘',
    'blog.post3.title': 'EV Group 方法：從內容到收入',
    'blog.post3.category': '成長',
    'blog.post3.time': '5 分鐘',
    'blog.link': '瀏覽所有文章 →',
    
    // Blog Post Categories
    'blog.category.strategy': '策略',
    'blog.category.systems': '系統',
    'blog.category.growth': '成長',
    
    // Contact Section
    'contact.headline': '準備好建立你的品牌了嗎？',
    'contact.body': '告訴我們你正在建立什麼。我們會在2個工作日內回覆。',
    'contact.cta_primary': '預約諮詢通話',
    'contact.cta_secondary': '或發送電子郵件至 hello@evgroup.hk',
    'contact.form.name': '姓名',
    'contact.form.email': '電子郵件',
    'contact.form.company': '公司 / 職位',
    'contact.form.message': '訊息',
    'contact.form.submit': '發送訊息',
    
    // Footer
    'footer.copyright': '© EV Group Limited。保留所有權利。',
    'footer.links': ['内容行銷', '個人品牌', '聯絡我們', '社群', '最新觀點'],
    
    // Blog Posts Content
    'blog.post1.content': [
      '每一個世界頂尖的企業，其實都有一個共通點：背後都有一個強大的個人品牌。',
      '可以試著想像：Tesla？Elon Musk。Apple？Steve Jobs。Amazon？Jeff Bezos。',
      '有好多人可能會覺得，要建立一個成功的個人品牌，就要先擁有一些強的履歷或證明，例如：大學學位、新創公司創辦人、大公司實習、專業證書等等。',
      '但事實上，你一秒都不用等。',
      '建立你自己的個人品牌，是增長自己履歷和地位最快、最有效的方法。',
      '你可以成為：',
      '1. 自律與形象：培養自律並建立專業形象',
      '2. 責任能力：建立可靠和有能力的聲譽',
      '3. 負責任的領導者：成為他人可以依靠的人',
      '你可以擁有：',
      '1. 人脈關係：與行業領袖和合作者建立聯繫',
      '2. 流量影響力：建立信任你專業知識的參與追隨者',
      '3. 商業合作機會：吸引合作夥伴、客戶和高價值項目',
      '真實成功案例：',
      '個人品牌創造了我們時代最成功的企業家：',
      '- Iman Gadzhi：建立10年個人品牌，達到數百萬美元淨資產',
      '- Gary Vee：成為社交媒體營銷權威，創立9位數公司 VaynerMedia',
      '- Alex Hormozi：克服多次創業失敗，利用全網800萬追蹤個人品牌，31歲達到1億美金身價',
      '成功公式：',
      '最成功的人 = 市場最需要的人',
      '這來自兩個基本元素：',
      '1. 技術能力：你的專業知識、系統和專業能力',
      '2. 影響力：你的個人品牌',
      '每一個成功人士都會有個人品牌。EV Group 幫你精通兩方面：建立你自己強大的個人品牌，以及學習如何為他人建立品牌。',
      '準備好開始了嗎？讓我們一起建立你的影響力。'
    ],
    
    'blog.post2.content': [
      '在一個人人都在創作內容的世界，你如何脫穎而出？答案不是創作更多內容——而是獨特地定位自己。',
      '定位是你如何在受眾心中佔據特定空間。它回答了：「當有人需要我提供的東西時，為什麼他們應該首先想到我？」',
      '了解你的獨特價值主張：',
      '你的定位始於你的獨特價值主張（UVP）——客戶選擇你而不是其他人的有力理由。',
      '尋找你的 UVP：',
      '1. 反思你的優勢：你有哪些別人沒有的技能？哪些經歷塑造了你的視角？人們經常因為什麼來找你？',
      '2. 確定你的熱情：你可以無休止討論什麼話題？你真正關心解決什麼問題？',
      '3. 研究你的受眾：什麼挑戰讓他們夜不能寐？他們已經嘗試過什麼解決方案？',
      '4. 分析競爭對手：你所在領域的其他人在做什麼？市場上有哪些空白？',
      '定位公式：',
      '你的獨特定位存在於以下交叉點：你特別擅長的事情、你熱衷的事情、市場需要的東西、競爭對手沒有提供的東西。',
      '制定你的定位陳述：',
      '模板：「我幫助[特定受眾]通過[獨特方法]實現[特定成果]。」',
      '例子：',
      '- 「我幫助企業專業人士通過個人品牌建設和數位存在過渡到創業。」',
      '- 「我幫助健身教練通過內容營銷和自動化客戶獲取系統擴大收入。」',
      '測試你的定位：',
      '強大的定位應該：立即清晰、具體、與眾不同、可信、令人難忘。',
      '採取行動：',
      '1. 本週：寫下你獨特擅長的3件事',
      '2. 本月：採訪5位潛在客戶了解他們最大的挑戰',
      '3. 本季度：在你的內容和對話中測試你的定位陳述',
      '4. 今年：因一件特定的事情而聞名',
      '記住：財富在於利基市場。你的定位越具體，你對理想客戶就越有吸引力。'
    ],
    
    'blog.post3.content': [
      '內容創作無處不在。但大多數創作者面臨同樣的問題：很多內容，很少收入。',
      '在 EV Group，我們不只是幫助你創作內容。我們幫助你建立一個系統方法，將你的專業知識轉化為收入。',
      '傳統內容問題：',
      '大多數人這樣處理內容：隨機創作內容、記得的時候發布、希望有人注意、想知道為什麼什麼都沒發生。',
      '這種方法導致：持續內容創作的倦怠、缺乏結果的挫折、對實際有效的方法感到困惑、完全放棄。',
      'EV Group 方法：',
      '我們開發了一個經過驗證的系統，將內容從時間消耗轉變為收入引擎。',
      '階段1：戰略基礎',
      '定義你的變現目標：在創建內容之前，知道你將如何賺錢——教練服務？數位產品？諮詢？演講活動？',
      '確定你的理想客戶：誰為你的服務付費？他們有什麼問題？他們在網上花時間在哪裡？',
      '階段2：內容架構',
      '內容金字塔：',
      '頂部（認知）：免費有價值的內容、社交媒體帖子、博客文章——目的：吸引注意力',
      '中間（考慮）：引導磁鐵、電子郵件序列、網絡研討會——目的：建立信任',
      '底部（轉換）：銷售頁面、策略電話、支付處理——目的：產生收入',
      '階段3：內容引擎',
      '核心內容：每週創建一個實質性作品——長篇博客文章、YouTube 視頻、播客節目、通訊',
      '內容再利用：將那一件作品變成20多個小片段——社交媒體帖子、引用圖形、短視頻、電子郵件片段',
      '階段4：轉換系統',
      '每個內容應該：提供真正的價值、展示你的專業知識、包含明確的下一步、引導向你的提供',
      '階段5：優化和規模',
      '追蹤重要的事情：哪些內容獲得最多參與？潛在客戶來自哪裡？什麼轉化為銷售？',
      '真實結果：',
      '我們的客戶通常看到：90天內合格潛在客戶增加3-5倍、內容創作時間減少40-60%、轉換率增加2-3倍',
      '準備好轉變你的內容了嗎？',
      '與 EV Group 安排策略電話。我們將審核你當前的方法，識別機會，並創建一個將你的內容轉化為持續收入的定制計劃。',
      '因為沒有策略的內容只是噪音。但戰略性內容？那是一個生意。'
    ],
    
    // Service Pages
    'content_marketing.hero.title': '內容行銷讓你成為專家',
    'content_marketing.hero.subtitle': '將關注轉化為信任的編輯策略和發布系統。',
    'content_marketing.whatwedo.title': '我們的',
    'content_marketing.whatwedo.title2': '服務',
    'content_marketing.process.title': '我們的',
    'content_marketing.process.title2': '流程',
    'content_marketing.cta.title': '準備好轉變你的內容了嗎？',
    'content_marketing.cta.subtitle': '預約免費策略電話，了解我們如何幫助你建立帶來實際成果的內容系統。',
    
    'coaching.hero.title': '個人品牌咨詢',
    'coaching.hero.subtitle': '建立有影響力的個人品牌的一對一指導。',
    'coaching.learn.title': '你將',
    'coaching.learn.title2': '學到',
    'coaching.learn.subtitle': '個人品牌不是包裝自己——而是真實地展現你是誰。',
    'coaching.includes.title': '咨詢服務',
    'coaching.includes.title2': '包含',
    'coaching.for.title': '適合',
    'coaching.for.title2': '對象',
    'coaching.truth.title': '關於個人品牌的真相',
    'coaching.truth.subtitle': '很多人認為你需要先擁有證書、學位、大公司經驗。但真相是：',
    'coaching.truth.highlight': '你一秒都不用等。',
    'coaching.truth.body': '建立你的個人品牌，是增長你的履歷和地位最快的方法。',
    'coaching.cta.title': '開啟你的品牌',
    'coaching.cta.title2': '之旅',
    'coaching.cta.subtitle': '今天就申請咨詢服務，邁出建立能打開大門的個人品牌的第一步。',
    
    'collaboration.hero.title': '與 EV GROUP 合作',
    'collaboration.hero.subtitle': '戰略品牌合作和協作。',
    'collaboration.types.title': '合作',
    'collaboration.types.title2': '類型',
    'collaboration.partner.title': '合作',
    'collaboration.partner.title2': '夥伴',
    'collaboration.benefits.title': '合作',
    'collaboration.benefits.title2': '優勢',
    'collaboration.how.title': '合作',
    'collaboration.how.title2': '流程',
    'collaboration.cta.title': '讓我們一起',
    'collaboration.cta.title2': '創造',
    'collaboration.cta.subtitle': '準備好探索合作了嗎？讓我們討論如何一起創造價值。',
    
    // Blog Page
    'blog.cta.title': '想要',
    'blog.cta.title2': '了解更多？',
    'blog.cta.subtitle': '預約免費策略電話，讓我們討論如何幫助你建立個人品牌。',
    
    // Blog Post Page
    'blogpost.cta.title': '準備好建立你的品牌了嗎？',
    'blogpost.cta.subtitle': '預約免費策略電話，讓我們討論如何幫助你實現目標。',
    
    // Common
    'common.learn_more': '了解更多',
    'common.schedule_call': '預約通話',
    'common.read_more': '閱讀更多',
    'common.back': '返回',
    'common.get_started': '開始使用',
    'common.apply_now': '立即申請',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('elite-voice-language') as Language;
    if (saved && (saved === 'en' || saved === 'zh')) {
      setLanguageState(saved);
    } else {
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith('zh')) {
        setLanguageState('zh');
      }
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('elite-voice-language', lang);
    setRefreshKey(prev => prev + 1);
    // Force a re-render by dispatching a custom event
    window.dispatchEvent(new CustomEvent('languageChange', { detail: lang }));
  }, []);

  const t = useCallback((key: string): string | string[] => {
    // First try direct key lookup (for flat keys like 'nav.home')
    const directValue = (translations[language] as Record<string, string | string[]>)[key];
    if (directValue !== undefined) {
      return directValue;
    }
    
    // Fallback to nested traversal if direct lookup fails
    const keys = key.split('.');
    let value: any = translations[language];
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key;
      }
    }
    return value || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, refreshKey }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
