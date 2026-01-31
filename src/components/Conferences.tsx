import React, { useEffect } from 'react';
import Slider from 'react-slick';
import { useLanguage } from './LanguageContext';
import { Calendar, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Conferences() {
  const { t, lang } = useLanguage();
  const isAr = lang === 'ar';

  // Inject CSS for React Slick manually to avoid esbuild errors with relative assets in the package
  useEffect(() => {
    const link1 = document.createElement('link');
    link1.rel = 'stylesheet';
    link1.href = 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.css';
    document.head.appendChild(link1);

    const link2 = document.createElement('link');
    link2.rel = 'stylesheet';
    link2.href = 'https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick-theme.min.css';
    document.head.appendChild(link2);

    return () => {
      document.head.removeChild(link1);
      document.head.removeChild(link2);
    };
  }, []);

  const conferences = [
    {
      image: "https://images.unsplash.com/photo-1762968269894-1d7e1ce8894e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29uZmVyZW5jZSUyMHN0YWdlJTIwc3BlYWtlcnxlbnwxfHx8fDE3Njk2OTcwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: { ar: "قمة الابتكار الرقمي 2024", en: "Digital Innovation Summit 2024" },
      desc: { ar: "أكبر تجمع لرواد التكنولوجيا في الشرق الأوسط لمناقشة مستقبل الذكاء الاصطناعي.", en: "The largest gathering of tech leaders in the Middle East to discuss the future of AI." },
      date: "15 Oct 2024",
      location: { ar: "دبي، الإمارات", en: "Dubai, UAE" }
    },
    {
      image: "https://images.unsplash.com/photo-1675716921224-e087a0cca69a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG5ldHdvcmtpbmclMjBldmVudHxlbnwxfHx8fDE3Njk3MTQ5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: { ar: "ملتقى ريادة الأعمال", en: "Entrepreneurship Forum" },
      desc: { ar: "فرصة فريدة للتواصل مع المستثمرين وبناء شراكات استراتيجية للشركات الناشئة.", en: "A unique opportunity to network with investors and build strategic partnerships for startups." },
      date: "22 Nov 2024",
      location: { ar: "الرياض، السعودية", en: "Riyadh, KSA" }
    },
    {
      image: "https://images.unsplash.com/photo-1768448808550-3148cce53a19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBzZW1pbmFyJTIwYXVkaWVuY2V8ZW58MXx8fHwxNzY5Nzc3OTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: { ar: "مؤتمر التسويق الحديث", en: "Modern Marketing Conference" },
      desc: { ar: "ورش عمل مكثفة حول أحدث استراتيجيات التسويق الرقمي ونمو العلامات التجارية.", en: "Intensive workshops on the latest digital marketing strategies and brand growth." },
      date: "05 Dec 2024",
      location: { ar: "القاهرة، مصر", en: "Cairo, Egypt" }
    },
    {
      image: "https://images.unsplash.com/photo-1762028892701-692dc360db08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGhpYml0aW9uJTIwYm9vdGglMjB0cmFkZSUyMHNob3d8ZW58MXx8fHwxNzY5Njg4MzAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: { ar: "معرض التقنية المالية", en: "FinTech Expo" },
      desc: { ar: "استعراض لأحدث حلول الدفع الإلكتروني والتقنيات المالية المبتكرة.", en: "Showcasing the latest e-payment solutions and innovative financial technologies." },
      date: "12 Jan 2025",
      location: { ar: "الدوحة، قطر", en: "Doha, Qatar" }
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    rtl: isAr,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <section id="conferences" className="py-20 bg-gray-50 overflow-hidden" dir={isAr ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">{t('conferences.title')}</h2>
          <div className="w-24 h-1 bg-green-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            {t('conferences.subtitle')}
          </p>
        </div>

        <div className="px-4">
          <Slider {...settings} className="conference-slider -mx-4">
            {conferences.map((item, index) => (
              <div key={index} className="px-4 pb-8 pt-2">
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300 transform hover:-translate-y-1 h-full">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title[lang]} 
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-green-700 font-bold text-sm shadow-sm flex items-center gap-2">
                      <Calendar size={14} />
                      {item.date}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                      <MapPin size={16} className="text-green-500" />
                      {item.location[lang]}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-1">
                      {item.title[lang]}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {item.desc[lang]}
                    </p>
                    
                    <button className="text-green-600 font-bold text-sm hover:text-green-700 transition-colors flex items-center gap-2 group">
                      {isAr ? 'تفاصيل أكثر' : 'More Details'}
                      {isAr ? 
                        <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" /> : 
                        <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                      }
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      <style>{`
        .conference-slider .slick-dots li button:before {
          font-size: 12px;
          color: #10b981;
        }
        .conference-slider .slick-dots li.slick-active button:before {
          color: #059669;
        }
      `}</style>
    </section>
  );
}