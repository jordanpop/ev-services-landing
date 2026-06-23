import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SCHEDULING_LINK } from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { t, language } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const form = formRef.current;

    if (!section || !content || !form) return;

    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(
        content.querySelectorAll('.animate-in'),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Form animation
      gsap.fromTo(
        form,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-[#05060B] py-16 sm:py-20 lg:py-32 z-[90]"
    >
      <div className="absolute inset-0 bg-gradient-overlay" />

      <div className="relative w-full px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16 max-w-6xl mx-auto">
          {/* Left Content */}
          <div ref={contentRef} className="lg:w-1/2 text-center lg:text-left">
            <h2 className="animate-in text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4F6FF] leading-[1.1] tracking-[0.04em] mb-4 sm:mb-6">
              {t('contact.headline')}
            </h2>

            <p className="animate-in text-sm sm:text-base lg:text-lg text-[#A7B0C8] mb-6 sm:mb-8 max-w-md mx-auto lg:mx-0">
              {t('contact.body')}
            </p>

            <div className="animate-in flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8 justify-center lg:justify-start">
              <a
                href={SCHEDULING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center justify-center gap-2"
              >
                {t('contact.cta_primary')}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <p className="animate-in text-xs sm:text-sm text-[#A7B0C8]">
              {t('contact.cta_secondary')}
            </p>
          </div>

          {/* Right Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:w-1/2 bg-[#0B0E1A]/60 rounded-2xl p-4 sm:p-6 lg:p-8 border border-[#D4A23A]/10"
          >
            {submitted ? (
              <div className="text-center py-8 sm:py-12">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#D4A23A]/20 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-6 h-6 sm:w-8 sm:h-8 text-[#D4A23A]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F4F6FF] mb-2">
                  {language === 'zh' ? '訊息已發送！' : 'Message Sent!'}
                </h3>
                <p className="text-sm sm:text-base text-[#A7B0C8]">
                  {language === 'zh' 
                    ? '我們會在2個工作日內回覆你。'
                    : 'We\'ll get back to you within 2 business days.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-[#A7B0C8] mb-1.5 sm:mb-2">
                    {t('contact.form.name')}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#05060B] border border-[#D4A23A]/20 text-[#F4F6FF] placeholder-[#A7B0C8]/50 focus:border-[#D4A23A]/50 focus:outline-none transition-colors duration-300 text-sm"
                    placeholder={language === 'zh' ? '你的姓名' : 'Your name'}
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-[#A7B0C8] mb-1.5 sm:mb-2">
                    {t('contact.form.email')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#05060B] border border-[#D4A23A]/20 text-[#F4F6FF] placeholder-[#A7B0C8]/50 focus:border-[#D4A23A]/50 focus:outline-none transition-colors duration-300 text-sm"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-[#A7B0C8] mb-1.5 sm:mb-2">
                    {t('contact.form.company')}
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#05060B] border border-[#D4A23A]/20 text-[#F4F6FF] placeholder-[#A7B0C8]/50 focus:border-[#D4A23A]/50 focus:outline-none transition-colors duration-300 text-sm"
                    placeholder={language === 'zh' ? '公司 / 職位（選填）' : 'Company / Role (optional)'}
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-[#A7B0C8] mb-1.5 sm:mb-2">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#05060B] border border-[#D4A23A]/20 text-[#F4F6FF] placeholder-[#A7B0C8]/50 focus:border-[#D4A23A]/50 focus:outline-none transition-colors duration-300 resize-none text-sm"
                    placeholder={language === 'zh' ? '告訴我們你的項目...' : 'Tell us about your project...'}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4 sm:h-5 sm:w-5"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      {language === 'zh' ? '發送中...' : 'Sending...'}
                    </span>
                  ) : (
                    <>
                      {t('contact.form.submit')}
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
