import React, { useState } from 'react';
import { useLanguage } from '../components/LanguageContext';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // Simulate sending
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      setTimeout(() => {
        setFormStatus('idle');
      }, 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Phone size={30} />,
      title: t('contact.phone'),
      value: '+20 123 456 7890',
      link: 'tel:+201234567890'
    },
    {
      icon: <Mail size={30} />,
      title: t('contact.email'),
      value: 'info@shareinagency.com',
      link: 'mailto:info@shareinagency.com'
    },
    {
      icon: <MapPin size={30} />,
      title: t('contact.location'),
      value: t('contact.location.desc'),
      link: '#'
    },
    {
      icon: <Clock size={30} />,
      title: { ar: 'ساعات العمل', en: 'Working Hours' },
      value: { ar: 'السبت - الخميس: 9 صباحاً - 6 مساءً', en: 'Sat - Thu: 9 AM - 6 PM' },
      link: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-black text-white py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              {t('contact.title')}
            </h1>
            <p className="text-xl md:text-2xl text-green-100">
              {t('contact.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center group"
              >
                <div className="bg-green-100 text-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-600 group-hover:text-white transition-all">
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {typeof info.title === 'string' ? info.title : (isAr ? info.title.ar : info.title.en)}
                </h3>
                <p className="text-gray-600" dir={info.link.startsWith('tel:') || info.link.startsWith('mailto:') ? 'ltr' : undefined}>
                  {typeof info.value === 'string' ? info.value : (isAr ? info.value.ar : info.value.en)}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-green-100 text-green-600 p-3 rounded-xl">
                    <MessageSquare size={28} />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {t('contact.form.title')}
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      {t('contact.form.name')} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                      placeholder={isAr ? 'أدخل اسمك' : 'Enter your name'}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        {t('contact.form.email')} *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                        placeholder={isAr ? 'example@email.com' : 'example@email.com'}
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        {isAr ? 'رقم الهاتف' : 'Phone'}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                        placeholder="+20 123 456 7890"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      {t('contact.form.subject')} *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all"
                      placeholder={isAr ? 'موضوع الرسالة' : 'Message subject'}
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      {t('contact.form.message')} *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all resize-none"
                      placeholder={isAr ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-green-600/30"
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        {isAr ? 'جاري الإرسال...' : 'Sending...'}
                      </>
                    ) : formStatus === 'success' ? (
                      <>
                        ✓ {isAr ? 'تم الإرسال بنجاح!' : 'Sent Successfully!'}
                      </>
                    ) : (
                      <>
                        {t('contact.form.submit')}
                        <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Map */}
              <div className="bg-gray-200 rounded-2xl overflow-hidden shadow-xl h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55251.37709371481!2d31.428898!3d30.0131556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583d4b10f37091%3A0x31f1d4e3e4c68c91!2sNew%20Cairo%2C%20Cairo%20Governorate!5e0!3m2!1sen!2seg!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* Why Contact Us */}
              <div className="bg-gradient-to-br from-green-600 to-green-800 text-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold mb-6">
                  {isAr ? 'لماذا تتواصل معنا؟' : 'Why Contact Us?'}
                </h3>
                <ul className="space-y-4">
                  {[
                    { ar: 'استشارة مجانية لمشروعك', en: 'Free consultation for your project' },
                    { ar: 'فريق محترف ومتخصص', en: 'Professional and specialized team' },
                    { ar: 'حلول مخصصة لاحتياجاتك', en: 'Customized solutions for your needs' },
                    { ar: 'رد سريع خلال 24 ساعة', en: 'Quick response within 24 hours' }
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span className="text-lg">{isAr ? item.ar : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
              {isAr ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: { ar: 'كم يستغرق الرد على استفساري؟', en: 'How long does it take to respond to my inquiry?' },
                  a: { ar: 'نحرص على الرد على جميع الاستفسارات خلال 24 ساعة من استلامها.', en: 'We make sure to respond to all inquiries within 24 hours of receipt.' }
                },
                {
                  q: { ar: 'هل الاستشارة الأولية مجانية؟', en: 'Is the initial consultation free?' },
                  a: { ar: 'نعم، نقدم استشارة مجانية لجميع العملاء الجدد لفهم احتياجاتهم بشكل أفضل.', en: 'Yes, we offer free consultation to all new clients to better understand their needs.' }
                },
                {
                  q: { ar: 'ما هي طرق الدفع المتاحة؟', en: 'What payment methods are available?' },
                  a: { ar: 'نقبل التحويلات البنكية، البطاقات الائتمانية، والدفع الإلكتروني.', en: 'We accept bank transfers, credit cards, and electronic payments.' }
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {isAr ? faq.q.ar : faq.q.en}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {isAr ? faq.a.ar : faq.a.en}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}