import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export default function Contact() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  return (
    <section id="contact" className="py-20 bg-green-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('contact.title')}</h2>
          <div className="w-24 h-1 bg-green-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-green-100">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                <Phone size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{t('contact.phone')}</h3>
              <p className={`text-gray-600 ${isAr ? 'dir-ltr text-right' : ''}`}>+20 123 456 7890</p>
              <p className={`text-gray-600 ${isAr ? 'dir-ltr text-right' : ''}`}>+20 100 000 0000</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-green-100">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                <Mail size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{t('contact.email')}</h3>
              <p className="text-gray-600">info@shareinagency.com</p>
              <p className="text-gray-600">support@shareinagency.com</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-green-100">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{t('contact.location')}</h3>
              <p className="text-gray-600">{t('contact.location.desc')}</p>
              <p className="text-gray-600">Office 402, Business Building</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3">
            <form className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-green-100">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('contact.form.title')}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.form.name')}</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.form.email')}</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.form.subject')}</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">{t('contact.form.message')}</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all resize-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-green-600/20 flex items-center justify-center gap-2">
                {t('contact.form.submit')}
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}