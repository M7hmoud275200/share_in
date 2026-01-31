import React, { useState, useEffect } from 'react';
import { Menu, X, UserPlus, Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logoImg from 'figma:asset/e323e9747efd7c356a6944983f53698bb0cd63cd.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const { t, toggleLang, lang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const servicesList = [
    { id: 'social-media', key: 'service.socialmedia', label: lang === 'ar' ? 'التسويق عبر وسائل التواصل الاجتماعي' : 'Social Media Marketing' },
    { id: 'media-production', key: 'service.mediaproduction', label: lang === 'ar' ? 'إنتاج الميديا' : 'Media Production' },
    { id: 'advertising', key: 'service.advertising', label: lang === 'ar' ? 'الإعلانات' : 'Advertising' },
    { id: 'production-house', key: 'service.productionhouse', label: lang === 'ar' ? 'بيت إنتاج' : 'Production House' },
    { id: 'branding', key: 'service.branding', label: lang === 'ar' ? 'العلامة التجارية والتصميم الفني' : 'Branding & Art Design' },
    { id: 'conferences', key: 'service.conferences', label: lang === 'ar' ? 'المؤتمرات' : 'Conferences' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = location.pathname === '/';

  return (
    <>
      <nav
        dir="ltr" // Keep LTR for layout stability
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-none ${
          isScrolled || !isHomePage ? 'bg-white/80 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center relative z-20">
          
          {/* LEFT: Logo */}
          <Link to="/" className="flex items-center gap-2 relative z-30">
            <div className="flex items-center gap-2">
              <img 
                src={logoImg} 
                alt="Share In Agency" 
                className={`h-12 w-auto object-contain transition-all duration-500 ${
                  isScrolled || !isHomePage ? '' : 'brightness-0 invert'
                }`}
              />
            </div>
          </Link>

          {/* CENTER: Glassy Menu Pill - Absolutely Centered */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:block z-20">
            <div className={`transition-all duration-500 ${
              isScrolled || !isHomePage
                ? 'bg-gray-100/60 backdrop-blur-md border border-gray-200/50 text-gray-800' 
                : 'bg-black/40 backdrop-blur-xl border border-white/10 text-white'
              } rounded-full px-8 py-3 shadow-lg`}
            >
              <ul className={`flex items-center gap-8 text-sm font-medium ${lang === 'ar' ? 'flex-row-reverse' : 'flex-row'}`}>
                <li>
                  <Link to="/" className="hover:text-green-500 transition-colors">
                    {t('nav.home')}
                  </Link>
                </li>
                
                {/* Services Dropdown */}
                <li 
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <Link to="/services" className="hover:text-green-500 transition-colors flex items-center gap-1">
                    {t('nav.services')}
                    <ChevronDown size={16} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </Link>
                  
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className={`absolute top-full ${lang === 'ar' ? 'right-0' : 'left-0'} mt-4 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden`}
                      >
                        <div className="p-2">
                          {servicesList.map((service, index) => (
                            <motion.div
                              key={service.key}
                              initial={{ opacity: 0, x: lang === 'ar' ? 20 : -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.2, delay: index * 0.05 }}
                            >
                              <Link
                                to={`/services/${service.id}`}
                                onClick={() => setIsServicesOpen(false)}
                                className={`block px-4 py-3 rounded-xl hover:bg-green-50 text-gray-700 hover:text-green-600 transition-all ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                              >
                                <div className="font-medium text-sm">{service.label}</div>
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
                
                <li>
                  <Link to="/conferences" className="hover:text-green-500 transition-colors">
                    {t('nav.conferences')}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-green-500 transition-colors">
                    {t('nav.about')}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-green-500 transition-colors">
                    {t('nav.contact')}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT: Register Button & Language Toggle */}
          <div className="hidden md:flex items-center gap-3 relative z-30">
            <button 
              onClick={toggleLang}
              className={`p-2 rounded-full transition-colors font-bold text-xs flex items-center gap-1 ${
                isScrolled || !isHomePage ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              <Globe size={18} />
              {lang === 'ar' ? 'EN' : 'AR'}
            </button>

            <Link to="/login">
              <button className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:scale-105 shadow-lg ${
                isScrolled || !isHomePage
                  ? 'bg-green-600 text-white shadow-green-600/20' 
                  : 'bg-white text-gray-800 shadow-black/10'
              }`}>
                <UserPlus size={16} />
                {t('nav.register')}
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden focus:outline-none transition-colors ${isScrolled || !isHomePage ? 'text-black' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg absolute top-full left-0 right-0 p-6 border-t border-gray-100 shadow-xl" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="flex flex-col gap-6 text-center">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 text-lg hover:text-green-600 font-medium">
                {t('nav.home')}
              </Link>
              <Link to="/services" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 text-lg hover:text-green-600 font-medium">
                {t('nav.services')}
              </Link>
              <Link to="/conferences" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 text-lg hover:text-green-600 font-medium">
                {t('nav.conferences')}
              </Link>
              <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 text-lg hover:text-green-600 font-medium">
                {t('nav.about')}
              </Link>
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-800 text-lg hover:text-green-600 font-medium">
                {t('nav.contact')}
              </Link>
              <hr className="border-gray-100" />
              <div className="flex justify-center">
                <button onClick={toggleLang} className="text-gray-600 flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-full">
                  <Globe size={18} /> {lang === 'ar' ? 'English' : 'العربية'}
                </button>
              </div>
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="bg-green-600 text-white px-6 py-3 rounded-full text-lg font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-600/20 w-full">
                  <UserPlus size={20} />
                  {t('nav.register')}
                </button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}