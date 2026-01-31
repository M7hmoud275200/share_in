import React from 'react';
import { useLanguage } from '../components/LanguageContext';
import { motion } from 'motion/react';
import { Calendar, MapPin, Users, Award, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function ConferencesPage() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  const upcomingConferences = [
    {
      id: 1,
      title: { ar: 'مؤتمر التكنولوجيا والابتكار 2026', en: 'Tech & Innovation Summit 2026' },
      date: { ar: '15-17 مارس 2026', en: 'March 15-17, 2026' },
      location: { ar: 'القاهرة، مصر', en: 'Cairo, Egypt' },
      attendees: '500+',
      description: { ar: 'مؤتمر سنوي يجمع قادة التكنولوجيا والابتكار من جميع أنحاء العالم', en: 'Annual conference bringing together technology and innovation leaders from around the world' },
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      status: { ar: 'قريباً', en: 'Upcoming' }
    },
    {
      id: 2,
      title: { ar: 'قمة ريادة الأعمال', en: 'Entrepreneurship Summit' },
      date: { ar: '20-22 أبريل 2026', en: 'April 20-22, 2026' },
      location: { ar: 'دبي، الإمارات', en: 'Dubai, UAE' },
      attendees: '800+',
      description: { ar: 'ملتقى رواد الأعمال والمستثمرين لمناقشة أحدث الاتجاهات', en: 'Gathering of entrepreneurs and investors to discuss latest trends' },
      image: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800',
      status: { ar: 'التسجيل مفتوح', en: 'Registration Open' }
    },
    {
      id: 3,
      title: { ar: 'مؤتمر التسويق الرقمي', en: 'Digital Marketing Conference' },
      date: { ar: '10-12 مايو 2026', en: 'May 10-12, 2026' },
      location: { ar: 'الرياض، السعودية', en: 'Riyadh, Saudi Arabia' },
      attendees: '600+',
      description: { ar: 'أحدث استراتيجيات التسويق الرقمي ووسائل التواصل الاجتماعي', en: 'Latest digital marketing and social media strategies' },
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800',
      status: { ar: 'التسجيل مفتوح', en: 'Registration Open' }
    }
  ];

  const pastConferences = [
    {
      id: 4,
      title: { ar: 'مؤتمر الذكاء الاصطناعي 2025', en: 'AI Conference 2025' },
      date: { ar: 'ديسمبر 2025', en: 'December 2025' },
      location: { ar: 'القاهرة، مصر', en: 'Cairo, Egypt' },
      attendees: '450+',
      highlights: { ar: '3 أيام من الجلسات المكثفة', en: '3 days of intensive sessions' },
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800'
    },
    {
      id: 5,
      title: { ar: 'قمة الإبداع والتصميم', en: 'Creativity & Design Summit' },
      date: { ar: 'أكتوبر 2025', en: 'October 2025' },
      location: { ar: 'دبي، الإمارات', en: 'Dubai, UAE' },
      attendees: '350+',
      highlights: { ar: 'أكثر من 30 متحدث عالمي', en: '30+ international speakers' },
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800'
    },
    {
      id: 6,
      title: { ar: 'مؤتمر التجارة الإلكترونية', en: 'E-Commerce Conference' },
      date: { ar: 'سبتمبر 2025', en: 'September 2025' },
      location: { ar: 'الإسكندرية، مصر', en: 'Alexandria, Egypt' },
      attendees: '400+',
      highlights: { ar: 'أكثر من 50 شركة عارضة', en: '50+ exhibiting companies' },
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800'
    }
  ];

  const stats = [
    { number: '15+', label: { ar: 'مؤتمر نظمناه', en: 'Conferences Organized' }, icon: <Award size={40} /> },
    { number: '5000+', label: { ar: 'حضور إجمالي', en: 'Total Attendees' }, icon: <Users size={40} /> },
    { number: '100+', label: { ar: 'متحدث عالمي', en: 'International Speakers' }, icon: <Calendar size={40} /> },
    { number: '8', label: { ar: 'دول', en: 'Countries' }, icon: <MapPin size={40} /> }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-black text-white py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              {t('conferences.title')}
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-8">
              {t('conferences.subtitle')}
            </p>
            <button className="bg-white text-green-600 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg">
              {isAr ? 'سجل الآن' : 'Register Now'}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-green-100 text-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{isAr ? stat.label.ar : stat.label.en}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Conferences */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {isAr ? 'المؤتمرات القادمة' : 'Upcoming Conferences'}
            </h2>
            <p className="text-xl text-gray-600">
              {isAr ? 'انضم إلينا في أهم الفعاليات التقنية القادمة' : 'Join us at the most important upcoming tech events'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {upcomingConferences.map((conf, index) => (
              <motion.div
                key={conf.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-56 overflow-hidden">
                  <ImageWithFallback
                    src={conf.image}
                    alt={isAr ? conf.title.ar : conf.title.en}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    {isAr ? conf.status.ar : conf.status.en}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {isAr ? conf.title.ar : conf.title.en}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar size={18} className="text-green-600" />
                      <span>{isAr ? conf.date.ar : conf.date.en}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={18} className="text-green-600" />
                      <span>{isAr ? conf.location.ar : conf.location.en}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users size={18} className="text-green-600" />
                      <span>{conf.attendees} {isAr ? 'حضور متوقع' : 'Expected Attendees'}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">
                    {isAr ? conf.description.ar : conf.description.en}
                  </p>

                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-full font-semibold transition-colors flex items-center justify-center gap-2">
                    {isAr ? 'معرفة المزيد' : 'Learn More'}
                    {isAr ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Conferences */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {isAr ? 'مؤتمرات سابقة' : 'Past Conferences'}
            </h2>
            <p className="text-xl text-gray-600">
              {isAr ? 'نجاحات حققناها معاً' : 'Successes we achieved together'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {pastConferences.map((conf, index) => (
              <motion.div
                key={conf.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={conf.image}
                    alt={isAr ? conf.title.ar : conf.title.en}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {isAr ? conf.title.ar : conf.title.en}
                  </h3>

                  <div className="space-y-1 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{isAr ? conf.date.ar : conf.date.en}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{isAr ? conf.location.ar : conf.location.en}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      <span>{conf.attendees} {isAr ? 'حضور' : 'Attendees'}</span>
                    </div>
                  </div>

                  <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                    {isAr ? conf.highlights.ar : conf.highlights.en}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-black to-green-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">
              {isAr ? 'هل تريد تنظيم مؤتمر أو فعالية؟' : 'Want to Organize a Conference or Event?'}
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {isAr ? 'نحن هنا لمساعدتك في تنظيم فعاليتك القادمة باحترافية عالية' : 'We are here to help you organize your next event with high professionalism'}
            </p>
            <Link to="/contact">
              <button className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-green-600/30">
                {isAr ? 'تواصل معنا' : 'Contact Us'}
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}