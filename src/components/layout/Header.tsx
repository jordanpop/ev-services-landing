import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { WHATSAPP_COMMUNITY } from '@/lib/constants';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Add this: Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/content-marketing', label: t('nav.services') },
    { path: '/coaching', label: t('nav.coaching') },
    { path: '/contact-us', label: t('nav.collaboration') },
    { path: '/community', label: t('nav.community') },
    { path: '/blog', label: t('nav.blog') },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  // Add this: Handler for navigation clicks
  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="layout-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" onClick={handleNavClick} className="flex items-center gap-3">
            <img 
              src="/images/logo_icon.png" 
              alt="EV Group" 
              className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-lg object-cover"
            />
            <span className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-white">
              EV Group
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={handleNavClick}
                className={`text-sm font-medium transition-colors duration-300 hover-line ${
                  isActive(link.path)
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Toggle */}
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg border border-white/10 bg-white/5">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-xs sm:text-sm font-medium transition-all duration-300 rounded ${
                  language === 'en'
                    ? 'text-black bg-orange-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <span className="text-white/20">|</span>
              <button
                onClick={() => setLanguage('zh')}
                className={`px-2 py-1 text-xs sm:text-sm font-medium transition-all duration-300 rounded ${
                  language === 'zh'
                    ? 'text-black bg-orange-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                中文
              </button>
            </div>

            {/* CTA Button - Desktop */}
            <a
              href={WHATSAPP_COMMUNITY}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:block btn btn--primary text-sm whitespace-nowrap"
            >
              {t('nav.enter_community')}
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-16 bg-black/98 backdrop-blur-lg transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-6 sm:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={handleNavClick}
              className={`text-xl sm:text-2xl font-semibold tracking-wide transition-colors duration-300 ${
                isActive(link.path)
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={WHATSAPP_COMMUNITY}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary mt-4"
          >
            {t('nav.enter_community')}
          </a>
        </nav>
      </div>
    </header>
  );
}