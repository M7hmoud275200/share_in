import React from 'react';
import { useLanguage } from '../components/LanguageContext';
import { Share2, Video, Megaphone, Clapperboard, Palette, Users, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  const services = [
    {
      id: 'social-media',
      icon: <Share2 size={50} />,
      title: t('service.socialmedia'),
      description: t('service.socialmedia.desc'),
      color: 'bg-blue-500',
      features: [
        { ar: 'إدارة حسابات التواصل الاجتماعي', en: 'Social Media Account Management' },
        { ar: 'تصميم وإنشاء محتوى إبداعي', en: 'Creative Content Design & Creation' },
        { ar: 'استراتيجيات تسويقية متقدمة', en: 'Advanced Marketing Strategies' },
        { ar: 'تحليل الأداء والتفاعل', en: 'Performance & Engagement Analytics' }
      ]
    },
    {
      id: 'media-production',
      icon: <Video size={50} />,
      title: t('service.mediaproduction'),
      description: t('service.mediaproduction.desc'),
      color: 'bg-purple-500',
      features: [
        { ar: 'إنتاج فيديو احترافي', en: 'Professional Video Production' },
        { ar: 'تصوير فوتوغرافي', en: 'Professional Photography' },
        { ar: 'مونتاج وإخراج', en: 'Editing & Post-Production' },
        { ar: 'محتوى إبداعي متعدد الوسائط', en: 'Creative Multimedia Content' }
      ]
    },
    {
      id: 'advertising',
      icon: <Megaphone size={50} />,
      title: t('service.advertising'),
      description: t('service.advertising.desc'),
      color: 'bg-red-500',
      features: [
        { ar: 'حملات إعلانية مدفوعة', en: 'Paid Advertising Campaigns' },
        { ar: 'إعلانات Google و Facebook', en: 'Google & Facebook Ads' },
        { ar: 'استهداف دقيق للجمهور', en: 'Precise Audience Targeting' },
        { ar: 'تحسين العائد على الاستثمار', en: 'ROI Optimization' }
      ]
    },
    {
      id: 'production-house',
      icon: <Clapperboard size={50} />,
      title: t('service.productionhouse'),
      description: t('service.productionhouse.desc'),
      color: 'bg-yellow-500',
      features: [
        { ar: 'إنتاج شامل من الفكرة للتنفيذ', en: 'Full Production from Concept to Execution' },
        { ar: 'فريق إبداعي محترف', en: 'Professional Creative Team' },
        { ar: 'معدات وتقنيات حديثة', en: 'Modern Equipment & Technology' },
        { ar: 'جودة عالية في الإنتاج', en: 'High-Quality Production Standards' }
      ]
    },
    {
      id: 'branding',
      icon: <Palette size={50} />,
      title: t('service.branding'),
      description: t('service.branding.desc'),
      color: 'bg-pink-500',
      features: [
        { ar: 'تصميم هوية بصرية متكاملة', en: 'Complete Visual Identity Design' },
        { ar: 'تصميم شعارات احترافية', en: 'Professional Logo Design' },
        { ar: 'دليل الهوية البصرية', en: 'Brand Guidelines Manual' },
        { ar: 'تصميم مواد تسويقية', en: 'Marketing Materials Design' }
      ]
    },
    {
      id: 'conferences',
      icon: <Users size={50} />,
      title: t('service.conferences'),
      description: t('service.conferences.desc'),
      color: 'bg-green-500',
      features: [
        { ar: 'تنظيم مؤتمرات وفعاليات', en: 'Conference & Event Organization' },
        { ar: 'إدارة الفعاليات التقنية', en: 'Tech Event Management' },
        { ar: 'تغطية إعلامية شاملة', en: 'Comprehensive Media Coverage' },
        { ar: 'تنسيق لوجستي متكامل', en: 'Complete Logistical Coordination' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-black text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {t('services.title')}
            </h1>
            <p className="text-xl md:text-2xl text-green-100">
              {t('services.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={`/services/${service.id}`}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full border-t-4 border-green-500 group">
                    <div className={`${service.color} w-20 h-20 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                      {service.icon}
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-gray-800">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-3 mb-6">
                      {service.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span>{isAr ? feature.ar : feature.en}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-green-600 font-semibold group-hover:gap-4 transition-all">
                      <span>{isAr ? 'معرفة المزيد' : 'Learn More'}</span>
                      {isAr ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">
              {isAr ? 'هل أنت مستعد لبدء مشروعك؟' : 'Ready to Start Your Project?'}
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {isAr ? 'تواصل معنا اليوم ودعنا نحول رؤيتك إلى واقع' : 'Contact us today and let us turn your vision into reality'}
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