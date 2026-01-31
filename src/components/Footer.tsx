import React from 'react';
import { useLanguage } from './LanguageContext';
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from 'figma:asset/e323e9747efd7c356a6944983f53698bb0cd63cd.png';

export default function Footer() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  return (
    <footer className="bg-black text-white pt-20 pb-8" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-16">
          
          {/* Column 1: Brand & Social */}
          <div className="space-y-6">
            <img src={logoImg} alt="Share In Agency" className="h-16 w-auto object-contain" />
            <p className="text-gray-300 leading-relaxed text-sm lg:text-base max-w-sm">
              {t('footer.desc')}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-green-500 rounded-full flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-black transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 border border-green-500 rounded-full flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-black transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 border border-green-500 rounded-full flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-black transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 border border-green-500 rounded-full flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-black transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <div className="inline-block mb-8">
              <h3 className="text-xl font-bold text-green-500 mb-2">{t('footer.links')}</h3>
              <div className="h-0.5 bg-green-500 w-12"></div>
            </div>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-300 hover:text-green-500 transition-colors block">{t('nav.home')}</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-green-500 transition-colors block">{t('nav.services')}</Link></li>
              <li><Link to="/conferences" className="text-gray-300 hover:text-green-500 transition-colors block">{t('nav.conferences')}</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-green-500 transition-colors block">{t('nav.about')}</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-green-500 transition-colors block">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <div className="inline-block mb-8">
              <h3 className="text-xl font-bold text-green-500 mb-2">{t('footer.contactInfo')}</h3>
              <div className="h-0.5 bg-green-500 w-12"></div>
            </div>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="text-green-500 shrink-0 mt-1" size={20} />
                <span className="text-gray-300">{isAr ? 'القاهرة، التجمع الخامس، مصر' : 'Cairo, Fifth Settlement, Egypt'}</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-green-500 shrink-0" size={20} />
                <span className="text-gray-300" dir="ltr">+20 123 456 7890</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-green-500 shrink-0" size={20} />
                <span className="text-gray-300">info@shareinagency.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Share in Agency. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}