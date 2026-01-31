import React from 'react';
import { Share2, Video, Megaphone, Clapperboard, Palette, Users } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { motion } from 'motion/react';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      icon: <Share2 size={40} />,
      title: t('service.socialmedia'),
      description: t('service.socialmedia.desc')
    },
    {
      icon: <Video size={40} />,
      title: t('service.mediaproduction'),
      description: t('service.mediaproduction.desc')
    },
    {
      icon: <Megaphone size={40} />,
      title: t('service.advertising'),
      description: t('service.advertising.desc')
    },
    {
      icon: <Clapperboard size={40} />,
      title: t('service.productionhouse'),
      description: t('service.productionhouse.desc')
    },
    {
      icon: <Palette size={40} />,
      title: t('service.branding'),
      description: t('service.branding.desc')
    },
    {
      icon: <Users size={40} />,
      title: t('service.conferences'),
      description: t('service.conferences.desc')
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('services.title')}</h2>
          <div className="w-24 h-1 bg-green-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="group p-8 rounded-2xl bg-gray-50 hover:bg-white border border-gray-100 hover:border-green-100 hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300 transform hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.div 
                className="text-green-600 mb-6"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}