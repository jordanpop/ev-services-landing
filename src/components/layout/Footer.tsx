import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Youtube } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const links = t('footer.links') as string[];

  const navLinks = [
    { path: '/content-marketing', label: links[0] || 'Content Marketing' },
    { path: '/coaching', label: links[1] || 'Coaching' },
    { path: '/contact-us', label: links[2] || 'Collaboration' },
    { path: '/blog', label: links[3] || 'Community' },
    { path: '/blog', label: links[4] || 'Blog' }
  ];

  // Add this: Handler to scroll to top
  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <footer className="bg-black border-t border-white/5 py-12 sm:py-16 lg:py-20">
      <div className="layout-container">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center lg:items-start gap-4">
            <Link 
              to="/" 
              onClick={handleNavClick}
              className="text-xl sm:text-2xl font-bold tracking-tight text-white"
            >
              EV Group
            </Link>
            <p className="text-xs sm:text-sm text-gray-500">{t('footer.copyright')}</p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6 sm:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={handleNavClick}
                className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors duration-300 hover-line"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="https://www.instagram.com/elitevoice.hk/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-orange-500 hover:border-orange-500/30 transition-all duration-300"
            >
              <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://www.linkedin.com/company/elitesvoice-hk/?originalSubdomain=hk"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-orange-500 hover:border-orange-500/30 transition-all duration-300"
            >
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://www.youtube.com/@elitevoice-hk"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-orange-500 hover:border-orange-500/30 transition-all duration-300"
            >
              <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}