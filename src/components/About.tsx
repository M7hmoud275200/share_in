import React from 'react';
import { useLanguage } from './LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-black text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-green-900/20 border border-gray-800">
              <img
                src="https://images.unsplash.com/photo-1603201667141-5a2d4c673378?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2OTcyMDI3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Our Team"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-6 right-6 text-white">
                <p className="text-4xl font-bold text-green-400">10+</p>
                <p className="font-medium">{t('about.exp')}</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold mb-6">{t('about.title')}</h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              {t('about.desc.1')}
            </p>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              {t('about.desc.2')}
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <h4 className="text-2xl font-bold text-green-400 mb-1">200+</h4>
                <p className="text-gray-400 text-sm">{t('about.projects')}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <h4 className="text-2xl font-bold text-green-400 mb-1">50+</h4>
                <p className="text-gray-400 text-sm">{t('about.clients')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}