import React from 'react';
import { useLanguage } from '../components/LanguageContext';
import { motion } from 'motion/react';
import { Target, Eye, Award, Users, Zap, Heart, TrendingUp, Globe } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function AboutPage() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  const values = [
    {
      icon: <Target size={40} />,
      title: { ar: 'الإبداع والابتكار', en: 'Creativity & Innovation' },
      description: { ar: 'نؤمن بقوة الأفكار الإبداعية والحلول المبتكرة', en: 'We believe in the power of creative ideas and innovative solutions' }
    },
    {
      icon: <Heart size={40} />,
      title: { ar: 'الشغف والالتزام', en: 'Passion & Commitment' },
      description: { ar: 'نعمل بشغف لتحقيق أهداف عملائنا', en: 'We work passionately to achieve our clients\' goals' }
    },
    {
      icon: <Award size={40} />,
      title: { ar: 'الجودة والتميز', en: 'Quality & Excellence' },
      description: { ar: 'نلتزم بأعلى معايير الجودة في كل ما نقدمه', en: 'We commit to the highest quality standards in everything we deliver' }
    },
    {
      icon: <Users size={40} />,
      title: { ar: 'العمل الجماعي', en: 'Teamwork' },
      description: { ar: 'نعمل كفريق واحد لتحقيق النجاح', en: 'We work as one team to achieve success' }
    }
  ];

  const team = [
    {
      name: { ar: 'أحمد محمد', en: 'Ahmed Mohamed' },
      position: { ar: 'المدير التنفيذي', en: 'CEO' },
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
    },
    {
      name: { ar: 'سارة علي', en: 'Sara Ali' },
      position: { ar: 'مديرة التسويق', en: 'Marketing Director' },
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'
    },
    {
      name: { ar: 'محمود حسن', en: 'Mahmoud Hassan' },
      position: { ar: 'مدير الإنتاج', en: 'Production Manager' },
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'
    },
    {
      name: { ar: 'نور أحمد', en: 'Nour Ahmed' },
      position: { ar: 'مديرة التصميم', en: 'Design Director' },
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400'
    }
  ];

  const achievements = [
    {
      icon: <TrendingUp size={50} />,
      number: '150+',
      label: { ar: 'مشروع ناجح', en: 'Successful Projects' }
    },
    {
      icon: <Users size={50} />,
      number: '100+',
      label: { ar: 'عميل راضٍ', en: 'Happy Clients' }
    },
    {
      icon: <Award size={50} />,
      number: '8+',
      label: { ar: 'سنوات خبرة', en: 'Years of Experience' }
    },
    {
      icon: <Globe size={50} />,
      number: '15+',
      label: { ar: 'دولة', en: 'Countries' }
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
              {t('about.title')}
            </h1>
            <p className="text-xl md:text-2xl text-green-100">
              {isAr ? 'شريكك الاستراتيجي للتحول الرقمي والنجاح' : 'Your Strategic Partner for Digital Transformation and Success'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                {isAr ? 'قصتنا' : 'Our Story'}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                {t('about.desc.1')}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                {t('about.desc.2')}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {isAr 
                  ? 'منذ تأسيسنا، نجحنا في تنفيذ أكثر من 150 مشروعاً متنوعاً، ونعمل مع عملاء من مختلف الصناعات والقطاعات في المنطقة العربية وخارجها.'
                  : 'Since our establishment, we have successfully executed over 150 diverse projects, working with clients from various industries and sectors in the Arab region and beyond.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg mt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400"
                  alt="Office workspace"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-10 rounded-2xl shadow-xl"
            >
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-gray-900">
                {isAr ? 'رسالتنا' : 'Our Mission'}
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                {isAr 
                  ? 'تمكين الأعمال والأفراد من تحقيق أهدافهم الرقمية من خلال حلول مبتكرة ومتكاملة تجمع بين الإبداع والتكنولوجيا والاستراتيجية.'
                  : 'Empowering businesses and individuals to achieve their digital goals through innovative and integrated solutions combining creativity, technology, and strategy.'}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-10 rounded-2xl shadow-xl"
            >
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-gray-900">
                {isAr ? 'رؤيتنا' : 'Our Vision'}
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                {isAr 
                  ? 'أن نكون الشريك الأول في المنطقة للتحول الرقمي والابتكار، نُحدث تأثيراً إيجابياً في كل مشروع نعمل عليه.'
                  : 'To be the premier partner in the region for digital transformation and innovation, making a positive impact on every project we undertake.'}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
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
              {isAr ? 'قيمنا' : 'Our Values'}
            </h2>
            <p className="text-xl text-gray-600">
              {isAr ? 'المبادئ التي نؤمن بها ونعمل بها' : 'The principles we believe in and work by'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="bg-green-100 text-green-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-110">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {isAr ? value.title.ar : value.title.en}
                </h3>
                <p className="text-gray-600">
                  {isAr ? value.description.ar : value.description.en}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {isAr ? 'إنجازاتنا' : 'Our Achievements'}
            </h2>
            <p className="text-xl text-gray-400">
              {isAr ? 'أرقام تتحدث عن نفسها' : 'Numbers that speak for themselves'}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-green-500 mb-4 flex justify-center">
                  {achievement.icon}
                </div>
                <div className="text-5xl font-bold text-white mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-400">
                  {isAr ? achievement.label.ar : achievement.label.en}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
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
              {isAr ? 'فريقنا' : 'Our Team'}
            </h2>
            <p className="text-xl text-gray-600">
              {isAr ? 'تعرف على الفريق المبدع وراء نجاحنا' : 'Meet the creative team behind our success'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="h-64 overflow-hidden">
                  <ImageWithFallback
                    src={member.image}
                    alt={isAr ? member.name.ar : member.name.en}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {isAr ? member.name.ar : member.name.en}
                  </h3>
                  <p className="text-green-600 font-medium">
                    {isAr ? member.position.ar : member.position.en}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">
              {isAr ? 'هل أنت مستعد لتكون جزءاً من قصة نجاحنا؟' : 'Are you ready to be part of our success story?'}
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              {isAr ? 'انضم إلينا اليوم ودعنا نبني المستقبل معاً' : 'Join us today and let\'s build the future together'}
            </p>
            <button className="bg-white text-green-600 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg">
              {isAr ? 'تواصل معنا' : 'Contact Us'}
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
