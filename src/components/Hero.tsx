import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export default function Hero() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1675434303635-c6fb2e4195ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkaWdpdGFsJTIwYWdlbmN5JTIwb2ZmaWNlJTIwZ3JlZW58ZW58MXx8fHwxNzY5Nzg2MDIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Office Background"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay with Green Tint */}
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-green-900/30 mix-blend-overlay"></div>
      </div>

      {/* Content */}
      <div className={`container mx-auto px-6 relative z-10 text-center ${isAr ? 'md:text-right' : 'md:text-left'}`}>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          {t('hero.title.1')} <br />
          <span className="text-green-400">{t('hero.title.2')}</span> {t('hero.title.3')}
        </h1>
        <p className={`text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl ${isAr ? 'mr-auto ml-auto md:ml-0 md:mr-0' : 'mx-auto md:mx-0'}`}>
          {t('hero.desc')}
        </p>
        <div className={`flex flex-col md:flex-row gap-4 justify-center ${isAr ? 'md:justify-start' : 'md:justify-start'}`}>
          <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-green-600/30">
            {t('hero.cta.start')}
            {isAr ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center">
            {t('hero.cta.learn')}
          </button>
        </div>
      </div>
    </section>
  );
}