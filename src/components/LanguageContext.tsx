import React, { createContext, useState, useContext } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navbar
  'nav.home': { ar: 'الرئيسية', en: 'Home' },
  'nav.services': { ar: 'خدماتنا', en: 'Service' },
  'nav.about': { ar: 'من نحن', en: 'About Us' },
  'nav.contact': { ar: 'تواصل معنا', en: 'Contact Us' },
  'nav.conferences': { ar: 'المؤتمرات', en: 'Conferences' },
  'nav.company': { ar: 'الشركات', en: 'Companies' },
  'nav.reviews': { ar: 'آراء العملاء', en: 'Reviews' },
  'nav.register': { ar: 'سجل الآن', en: 'Register' },
  'nav.login': { ar: 'دخول', en: 'Login' },

  // Hero
  'hero.title.1': { ar: 'نبتكر مستقبلك', en: 'Innovating Your' },
  'hero.title.2': { ar: 'الرقمي', en: 'Digital' },
  'hero.title.3': { ar: 'بتميز', en: 'Future' },
  'hero.desc': { ar: 'في Share In Agency، نحول أفكارك إلى واقع ملموس من خلال حلول برمجية وتسويقية مبتكرة تساعدك على النمو.', en: 'At Share In Agency, we turn your ideas into reality through innovative software and marketing solutions that help you grow.' },
  'hero.cta.start': { ar: 'ابدأ مشروعك الآن', en: 'Start Project' },
  'hero.cta.learn': { ar: 'تعرف علينا', en: 'Learn More' },

  // Services
  'services.title': { ar: 'خدماتنا المتميزة', en: 'Our Services' },
  'services.subtitle': { ar: 'نقدم مجموعة متكاملة من الخدمات الرقمية لتلبية جميع احتياجات مشروعك من الألف إلى الياء.', en: 'We provide a comprehensive range of digital services to meet all your project needs from A to Z.' },
  
  // Service 1: Social Media Marketing
  'service.socialmedia': { ar: 'التسويق عبر وسائل التواصل الاجتماعي', en: 'Social Media Marketing' },
  'service.socialmedia.desc': { ar: 'نبني استراتيجيات تسويقية مبتكرة على منصات التواصل الاجتماعي لزيادة تفاعل جمهورك وتحقيق أهدافك.', en: 'We build innovative marketing strategies on social media platforms to increase audience engagement and achieve your goals.' },
  
  // Service 2: Media Production
  'service.mediaproduction': { ar: 'إنتاج الميديا', en: 'Media Production' },
  'service.mediaproduction.desc': { ar: 'نقدم خدمات إنتاج فيديو احترافية، تصوير فوتوغرافي، ومونتاج لتقديم محتوى إبداعي عالي الجودة.', en: 'We offer professional video production, photography, and editing services to deliver high-quality creative content.' },
  
  // Service 3: Advertising
  'service.advertising': { ar: 'الإعلانات', en: 'Advertising' },
  'service.advertising.desc': { ar: 'حملات إعلانية مدفوعة على جميع المنصات لزيادة الوعي بعلامتك التجارية وتحقيق نتائج ملموسة.', en: 'Paid advertising campaigns across all platforms to increase brand awareness and achieve tangible results.' },
  
  // Service 4: Production House
  'service.productionhouse': { ar: 'بيت إنتاج', en: 'Production House' },
  'service.productionhouse.desc': { ar: 'نوفر خدمات إنتاج متكاملة من الفكرة إلى التنفيذ لكل احتياجاتك الإبداعية والإنتاجية.', en: 'We provide complete production services from concept to execution for all your creative and production needs.' },
  
  // Service 5: Branding & Art Design
  'service.branding': { ar: 'العلامة التجارية والتصميم الفني', en: 'Branding & Art Design' },
  'service.branding.desc': { ar: 'نصمم هويات بصرية قوية ومبتكرة تعكس شخصية علامتك التجارية وتميزك عن المنافسين.', en: 'We design strong and innovative visual identities that reflect your brand personality and distinguish you from competitors.' },
  
  // Service 6: Conferences
  'service.conferences': { ar: 'المؤتمرات', en: 'Conferences' },
  'service.conferences.desc': { ar: 'ننظم ونشارك في المؤتمرات والفعاليات التقنية بأعلى معايير الاحترافية والإبداع.', en: 'We organize and participate in conferences and tech events with the highest standards of professionalism and creativity.' },
  
  'service.web': { ar: 'تطوير المواقع', en: 'Web Development' },
  'service.web.desc': { ar: 'نصمم ونطور مواقع إلكترونية سريعة، متجاوبة، ومبنية بأحدث التقنيات.', en: 'We design and develop fast, responsive websites using the latest technologies.' },
  'service.app': { ar: 'تطبيقات الجوال', en: 'Mobile Apps' },
  'service.app.desc': { ar: 'تطبيقات مبتكرة لنظامي iOS و Android توفر تجربة مستخدم سلسة.', en: 'Innovative apps for iOS and Android providing a seamless user experience.' },
  'service.marketing': { ar: 'التسويق الرقمي', en: 'Digital Marketing' },
  'service.marketing.desc': { ar: 'خطط تسويقية استراتيجية، إدارة حسابات التواصل الاجتماعي، و SEO.', en: 'Strategic marketing plans, social media management, and SEO.' },
  'service.hosting': { ar: 'حلول الاستضافة', en: 'Hosting Solutions' },
  'service.hosting.desc': { ar: 'خدمات استضافة سحابية آمنة وسريعة تضمن عمل موقعك بكفاءة.', en: 'Secure and fast cloud hosting services ensuring your site runs efficiently.' },
  'service.design': { ar: 'تصميم الهوية', en: 'Brand Design' },
  'service.design.desc': { ar: 'تصميم شعارات وهويات بصرية تعكس قيم علامتك التجارية.', en: 'Logo and visual identity design that reflects your brand values.' },
  'service.data': { ar: 'تحليل البيانات', en: 'Data Analysis' },
  'service.data.desc': { ar: 'نساعدك في فهم بيانات عملائك وسوقك لاتخاذ قرارات مدروسة.', en: 'We help you understand your customer and market data to make informed decisions.' },

  // About
  'about.title': { ar: 'من نحن؟', en: 'Who Are We?' },
  'about.desc.1': { ar: 'شركة Share In Agency هي شريكك الرقمي الموثوق. نحن فريق من المبدعين والمطورين.', en: 'Share In Agency is your trusted digital partner. We are a team of creators and developers.' },
  'about.desc.2': { ar: 'نؤمن بأن النجاح الحقيقي يأتي من فهم عميق لاحتياجات العميل.', en: 'We believe true success comes from a deep understanding of client needs.' },
  'about.exp': { ar: 'سنوات من الخبرة', en: 'Years of Experience' },
  'about.projects': { ar: 'مشروع ناجح', en: 'Successful Projects' },
  'about.clients': { ar: 'شريك وعميل', en: 'Clients & Partners' },

  // Contact
  'contact.title': { ar: 'تواصل معنا', en: 'Contact Us' },
  'contact.subtitle': { ar: 'نحن هنا للإجابة على استفساراتك ومساعدتك في بدء مشروعك القادم.', en: 'We are here to answer your questions and help you start your next project.' },
  'contact.phone': { ar: 'اتصل بنا', en: 'Call Us' },
  'contact.email': { ar: 'البريد الإلكتروني', en: 'Email' },
  'contact.location': { ar: 'الموقع', en: 'Location' },
  'contact.location.desc': { ar: 'القاهرة، التجمع الخامس', en: 'Cairo, Fifth Settlement' },
  'contact.form.title': { ar: 'أرسل لنا رسالة', en: 'Send Message' },
  'contact.form.name': { ar: 'الاسم', en: 'Name' },
  'contact.form.email': { ar: 'البريد الإلكتروني', en: 'Email' },
  'contact.form.subject': { ar: 'الموضوع', en: 'Subject' },
  'contact.form.message': { ar: 'الرسالة', en: 'Message' },
  'contact.form.submit': { ar: 'إرسال الرسالة', en: 'Send Message' },

  // Conferences
  'conferences.title': { ar: 'المؤتمرات', en: 'Conferences' },
  'conferences.subtitle': { ar: 'نشارك وننظم أهم الفعاليات التقنية وريادة الأعمال في المنطقة.', en: 'We participate in and organize the most important tech and entrepreneurship events in the region.' },

  // Footer
  'footer.desc': { ar: 'شريكك الاستراتيجي للتحول الرقمي. نصنع الناح معاً.', en: 'Your strategic partner for digital transformation. Creating success together.' },
  'footer.links': { ar: 'روابط سريعة', en: 'Quick Links' },
  'footer.contactInfo': { ar: 'معلومات التواصل', en: 'Contact Info' },
  'footer.newsletter': { ar: 'النشرة البريدية', en: 'Newsletter' },
  'footer.subscribe': { ar: 'اشترك الآن', en: 'Subscribe Now' },
  'footer.rights': { ar: 'جميع الحقوق محفوظة.', en: 'All rights reserved.' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('ar');

  const toggleLang = () => {
    setLang(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const t = (key: string) => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className={lang === 'ar' ? 'font-sans' : 'font-sans'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};