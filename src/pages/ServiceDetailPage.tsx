import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../components/LanguageContext';
import { Share2, Video, Megaphone, Clapperboard, Palette, Users, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { unsplash_tool } from '../tools/unsplash';

export default function ServiceDetailPage() {
  const { serviceId } = useParams();
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  const servicesData: Record<string, any> = {
    'social-media': {
      icon: <Share2 size={60} />,
      title: t('service.socialmedia'),
      description: t('service.socialmedia.desc'),
      color: 'bg-blue-500',
      image: 'social media marketing team',
      fullDescription: {
        ar: 'نقدم حلول تسويق شاملة عبر وسائل التواصل الاجتماعي لتعزيز حضورك الرقمي وبناء علاقات قوية مع جمهورك. فريقنا المتخصص يعمل على تطوير استراتيجيات مبتكرة تتماشى مع أهدافك التجارية وتحقق نتائج قابلة للقياس.',
        en: 'We provide comprehensive social media marketing solutions to enhance your digital presence and build strong relationships with your audience. Our specialized team works on developing innovative strategies that align with your business goals and achieve measurable results.'
      },
      features: [
        { ar: 'إدارة حسابات التواصل الاجتماعي بشكل احترافي', en: 'Professional Social Media Account Management' },
        { ar: 'تصميم وإنشاء محتوى إبداعي وجذاب', en: 'Creative and Engaging Content Design & Creation' },
        { ar: 'استراتيجيات تسويقية متقدمة ومخصصة', en: 'Advanced and Customized Marketing Strategies' },
        { ar: 'تحليل الأداء والتفاعل بشكل دوري', en: 'Regular Performance & Engagement Analytics' },
        { ar: 'إدارة الحملات الإعلانية المدفوعة', en: 'Paid Advertising Campaign Management' },
        { ar: 'بناء المجتمع وإدارة التفاعلات', en: 'Community Building & Engagement Management' },
        { ar: 'تقارير شهرية مفصلة عن الأداء', en: 'Detailed Monthly Performance Reports' }
      ],
      benefits: [
        { ar: 'زيادة الوعي بالعلامة التجارية', en: 'Increased Brand Awareness' },
        { ar: 'تحسين التفاعل مع الجمهور', en: 'Improved Audience Engagement' },
        { ar: 'نمو في عدد المتابعين', en: 'Growth in Followers' },
        { ar: 'تحسين معدل التحويل', en: 'Improved Conversion Rate' }
      ]
    },
    'media-production': {
      icon: <Video size={60} />,
      title: t('service.mediaproduction'),
      description: t('service.mediaproduction.desc'),
      color: 'bg-purple-500',
      image: 'video production studio',
      fullDescription: {
        ar: 'نوفر خدمات إنتاج ميديا متكاملة من التخطيط والتصوير إلى المونتاج والإخراج النهائي. نستخدم أحدث المعدات والتقنيات لضمان جودة عالية في كل مشروع، مع فريق مبدع يحول أفكارك إلى محتوى مرئي احترافي.',
        en: 'We provide comprehensive media production services from planning and filming to editing and final production. We use the latest equipment and technologies to ensure high quality in every project, with a creative team that turns your ideas into professional visual content.'
      },
      features: [
        { ar: 'إنتاج فيديو احترافي بجودة عالية', en: 'High-Quality Professional Video Production' },
        { ar: 'تصوير فوتوغرافي تجاري وإبداعي', en: 'Commercial and Creative Photography' },
        { ar: 'مونتاج وإخراج احترافي', en: 'Professional Editing & Post-Production' },
        { ar: 'محتوى إبداعي متعدد الوسائط', en: 'Creative Multimedia Content' },
        { ar: 'تصوير جوي بالدرون', en: 'Aerial Drone Photography' },
        { ar: 'موشن جرافيك وأنيميشن', en: 'Motion Graphics & Animation' },
        { ar: 'بث مباشر احترافي', en: 'Professional Live Streaming' }
      ],
      benefits: [
        { ar: 'محتوى بصري عالي الجودة', en: 'High-Quality Visual Content' },
        { ar: 'زيادة تفاعل الجمهور', en: 'Increased Audience Engagement' },
        { ar: 'تعزيز هوية العلامة التجارية', en: 'Enhanced Brand Identity' },
        { ar: 'محتوى قابل للاستخدام على منصات متعددة', en: 'Multi-Platform Compatible Content' }
      ]
    },
    'advertising': {
      icon: <Megaphone size={60} />,
      title: t('service.advertising'),
      description: t('service.advertising.desc'),
      color: 'bg-red-500',
      image: 'digital advertising campaign',
      fullDescription: {
        ar: 'نصمم وننفذ حملات إعلانية مدفوعة فعالة عبر جميع المنصات الرقمية. من خلال استهداف دقيق وتحليل مستمر، نضمن وصول رسالتك للجمهور المناسب في الوقت المناسب، مع تحقيق أفضل عائد على الاستثمار.',
        en: 'We design and execute effective paid advertising campaigns across all digital platforms. Through precise targeting and continuous analysis, we ensure your message reaches the right audience at the right time, achieving the best return on investment.'
      },
      features: [
        { ar: 'حملات إعلانية على Google Ads', en: 'Google Ads Campaigns' },
        { ar: 'إعلانات Facebook و Instagram', en: 'Facebook & Instagram Advertising' },
        { ar: 'إعلانات LinkedIn للشركات', en: 'LinkedIn Business Advertising' },
        { ar: 'استهداف دقيق للجمهور المستهدف', en: 'Precise Target Audience Targeting' },
        { ar: 'تحسين العائد على الاستثمار (ROI)', en: 'ROI Optimization' },
        { ar: 'A/B Testing للإعلانات', en: 'Ad A/B Testing' },
        { ar: 'تقارير أداء شاملة', en: 'Comprehensive Performance Reports' }
      ],
      benefits: [
        { ar: 'وصول سريع للجمهور المستهدف', en: 'Quick Reach to Target Audience' },
        { ar: 'نتائج قابلة للقياس', en: 'Measurable Results' },
        { ar: 'مرونة في الميزانية', en: 'Budget Flexibility' },
        { ar: 'زيادة المبيعات والتحويلات', en: 'Increased Sales & Conversions' }
      ]
    },
    'production-house': {
      icon: <Clapperboard size={60} />,
      title: t('service.productionhouse'),
      description: t('service.productionhouse.desc'),
      color: 'bg-yellow-500',
      image: 'production house filming',
      fullDescription: {
        ar: 'بيت إنتاج متكامل يوفر كل ما تحتاجه من خدمات إنتاجية تحت سقف واحد. من تطوير الفكرة والسيناريو إلى التصوير والإخراج النهائي، نقدم حلول إنتاجية شاملة بأعلى معايير الجودة والاحترافية.',
        en: 'A complete production house providing all the production services you need under one roof. From concept and script development to filming and final production, we offer comprehensive production solutions with the highest standards of quality and professionalism.'
      },
      features: [
        { ar: 'تطوير الأفكار والسيناريوهات', en: 'Concept & Script Development' },
        { ar: 'إنتاج شامل من البداية للنهاية', en: 'Full End-to-End Production' },
        { ar: 'فريق إبداعي متكامل', en: 'Complete Creative Team' },
        { ar: 'معدات وتقنيات حديثة', en: 'Modern Equipment & Technology' },
        { ar: 'استوديوهات تصوير مجهزة', en: 'Fully Equipped Studios' },
        { ar: 'إنتاج إعلانات تجارية', en: 'Commercial Advertisement Production' },
        { ar: 'إنتاج محتوى للبراندات', en: 'Brand Content Production' }
      ],
      benefits: [
        { ar: 'حل شامل لجميع احتياجاتك الإنتاجية', en: 'Comprehensive Solution for All Production Needs' },
        { ar: 'توفير الوقت والجهد', en: 'Time & Effort Saving' },
        { ar: 'ضمان الجودة العالية', en: 'High Quality Assurance' },
        { ar: 'فريق واحد متناسق', en: 'One Cohesive Team' }
      ]
    },
    'branding': {
      icon: <Palette size={60} />,
      title: t('service.branding'),
      description: t('service.branding.desc'),
      color: 'bg-pink-500',
      image: 'brand design identity',
      fullDescription: {
        ar: 'نبني هويات بصرية قوية ومميزة تعكس شخصية علامتك التجارية وقيمها. من تصميم الشعار إلى دليل الهوية البصرية الشامل، نضمن أن تكون علامتك التجارية مميزة ولا تُنسى في ذهن جمهورك.',
        en: 'We build strong and distinctive visual identities that reflect your brand personality and values. From logo design to comprehensive brand guidelines, we ensure your brand is unique and memorable in your audience\'s mind.'
      },
      features: [
        { ar: 'تصميم شعار احترافي وفريد', en: 'Professional & Unique Logo Design' },
        { ar: 'تطوير الهوية البصرية الكاملة', en: 'Complete Visual Identity Development' },
        { ar: 'دليل الهوية البصرية (Brand Guidelines)', en: 'Brand Guidelines Manual' },
        { ar: 'تصميم مواد تسويقية', en: 'Marketing Materials Design' },
        { ar: 'تصميم عبوات المنتجات', en: 'Product Packaging Design' },
        { ar: 'تصميم قوالب تقديمية', en: 'Presentation Templates Design' },
        { ar: 'تطوير استراتيجية البراند', en: 'Brand Strategy Development' }
      ],
      benefits: [
        { ar: 'هوية بصرية قوية ومتسقة', en: 'Strong & Consistent Visual Identity' },
        { ar: 'تميز عن المنافسين', en: 'Stand Out from Competitors' },
        { ar: 'بناء الثقة مع العملاء', en: 'Build Trust with Customers' },
        { ar: 'قيمة طويلة الأمد', en: 'Long-Term Value' }
      ]
    },
    'conferences': {
      icon: <Users size={60} />,
      title: t('service.conferences'),
      description: t('service.conferences.desc'),
      color: 'bg-green-500',
      image: 'tech conference event',
      fullDescription: {
        ar: 'ننظم ونشارك في المؤتمرات والفعاليات التقنية بأعلى معايير الاحترافية. من التخطيط والتنسيق إلى التنفيذ والتغطية الإعلامية، نضمن نجاح فعاليتك وتحقيق أهدافها بشكل كامل.',
        en: 'We organize and participate in conferences and tech events with the highest standards of professionalism. From planning and coordination to execution and media coverage, we ensure your event\'s success and full achievement of its objectives.'
      },
      features: [
        { ar: 'تنظيم مؤتمرات وفعاليات تقنية', en: 'Tech Conference & Event Organization' },
        { ar: 'إدارة الفعاليات من الألف إلى الياء', en: 'A-to-Z Event Management' },
        { ar: 'تغطية إعلامية شاملة', en: 'Comprehensive Media Coverage' },
        { ar: 'تنسيق لوجستي متكامل', en: 'Complete Logistical Coordination' },
        { ar: 'إدارة المتحدثين والضيوف', en: 'Speaker & Guest Management' },
        { ar: 'تقنيات بث ومؤتمرات افتراضية', en: 'Virtual & Hybrid Event Technology' },
        { ar: 'تقارير ما بعد الفعالية', en: 'Post-Event Reports' }
      ],
      benefits: [
        { ar: 'فعاليات ناجحة ومنظمة', en: 'Successful & Organized Events' },
        { ar: 'توسيع الشبكة المهنية', en: 'Professional Network Expansion' },
        { ar: 'تعزيز حضور العلامة التجارية', en: 'Enhanced Brand Presence' },
        { ar: 'تجربة لا تُنسى للحضور', en: 'Unforgettable Attendee Experience' }
      ]
    }
  };

  const service = servicesData[serviceId || ''];

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">{isAr ? 'الخدمة غير موجودة' : 'Service Not Found'}</h1>
          <Link to="/services" className="text-green-600 hover:underline">
            {isAr ? 'العودة للخدمات' : 'Back to Services'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className={`relative ${service.color} text-white py-32 overflow-hidden`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                {service.icon}
              </div>
              <Link to="/services" className="text-white/80 hover:text-white transition-colors">
                {isAr ? '← الخدمات' : 'Services →'}
              </Link>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {service.title}
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              {service.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Full Description */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                {isAr ? 'نظرة عامة' : 'Overview'}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {isAr ? service.fullDescription.ar : service.fullDescription.en}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
            >
              <ImageWithFallback
                src={`https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800`}
                alt={service.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
              {isAr ? 'ما نقدمه' : 'What We Offer'}
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {service.features.map((feature: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-4 bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow"
                >
                  <div className={`${service.color} text-white p-2 rounded-lg shrink-0`}>
                    <Check size={20} />
                  </div>
                  <p className="text-gray-800 text-lg">
                    {isAr ? feature.ar : feature.en}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-12 text-center">
              {isAr ? 'الفوائد والمميزات' : 'Benefits & Advantages'}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {service.benefits.map((benefit: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className={`${service.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Check size={32} />
                  </div>
                  <p className="text-lg">
                    {isAr ? benefit.ar : benefit.en}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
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
              {isAr ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?'}
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              {isAr ? 'تواصل معنا اليوم للحصول على استشارة مجانية حول مشروعك' : 'Contact us today for a free consultation about your project'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <button className="bg-white text-green-600 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg flex items-center gap-2">
                  {isAr ? 'تواصل معنا' : 'Contact Us'}
                  {isAr ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
                </button>
              </Link>
              <Link to="/services">
                <button className="bg-transparent border-2 border-white hover:bg-white/10 px-10 py-4 rounded-full font-bold text-lg transition-all">
                  {isAr ? 'خدمات أخرى' : 'Other Services'}
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}