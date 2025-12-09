import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'uz' | 'ru';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.services': 'Services',
    'nav.why': 'Why Me',
    'nav.contact': 'Contact',

    // Hero
    'hero.name': 'Otabek Xusniddinov',
    'hero.title': 'Junior UI Designer & Junior Frontend Developer',
    'hero.subtitle': 'I am a young specialist focused on creating modern interfaces and clean user experiences.',
    'hero.cta': 'Get in touch',
    'hero.scroll': 'Scroll to explore',
    'hero.available': 'Available for work',
    'hero.viewServices': 'View Services',
    'hero.technologies': 'Technologies I work with',

    // About
    'about.label': 'About Me',
    'about.title': 'Otabek Xusniddinov',
    'about.text': "I am a 22-year-old Junior UI Designer and Junior Frontend Developer. My main focus is on simplicity, clarity, and creating user-friendly interfaces. I am learning new technologies every day and constantly improving my knowledge and experience.",

    // Skills
    'skills.label': 'Skills',
    'skills.title': 'My Expertise',
    'skill.1': 'React Development',
    'skill.2': 'UI/UX Design (Figma)',
    'skill.3': 'Telegram Bot Development',
    'skill.4': 'Responsive Frontend',
    'skill.5': 'Multilingual Websites (UZ | RU | EN)',

    // Services
    'services.label': 'Services',
    'services.title': 'What I Offer',
    'service.frontend.title': 'Frontend Development',
    'service.frontend.desc': 'Building responsive and modern web applications using React and current web technologies.',
    'service.uiux.title': 'UI/UX Design',
    'service.uiux.desc': 'Creating intuitive and beautiful user interfaces with a focus on user experience.',
    'service.brand.title': 'Brand Visual Setup',
    'service.brand.desc': 'Developing visual identities including logos, color schemes and design concepts.',
    'service.bot.title': 'Telegram Bot Development',
    'service.bot.desc': 'Building custom Telegram bots for automation and business solutions.',

    // Why Me
    'why.label': 'Why Work With Me',
    'why.title': 'The Difference',
    'why.text': 'I deliver clean and modern user interfaces with attention to detail.',
    'why.point1': 'Pixel-perfect implementation',
    'why.point2': 'Clean, maintainable code',
    'why.point3': 'Fast turnaround time',
    'why.point4': 'Clear communication',

    // Contact
    'contact.label': 'Contact',
    'contact.title': "Let's Work Together",
    'contact.subtitle': 'Have a project in mind? Let\'s discuss how we can bring your ideas to life.',
    'contact.name': 'Your Name',
    'contact.email': 'Your Email',
    'contact.message': 'Your Message',
    'contact.send': 'Send Message',
    'contact.or': 'Or reach me at',
  },
  uz: {
    // Navigation
    'nav.about': 'Men haqimda',
    'nav.skills': 'Ko\'nikmalar',
    'nav.services': 'Xizmatlar',
    'nav.why': 'Nega men',
    'nav.contact': 'Aloqa',

    // Hero
    'hero.name': 'Otabek Xusniddinov',
    'hero.title': 'Junior UI Dizayner & Junior Frontend Dasturchi',
    'hero.subtitle': 'Men zamonaviy interfeyslar va toza foydalanuvchi tajribasini yaratishga ixtisoslashgan yosh mutaxassisman.',
    'hero.cta': "Bog'lanish",
    'hero.scroll': "Ko'rish uchun pastga aylantiring",
    'hero.available': 'Ish uchun tayyor',
    'hero.viewServices': 'Xizmatlarni ko\'rish',
    'hero.technologies': 'Men ishlaydigan texnologiyalar',

    // About
    'about.label': 'Men haqimda',
    'about.title': 'Otabek Xusniddinov',
    'about.text': "Men 22 yoshli Junior UI dizayner va Junior Frontend dasturchiman. Asosiy e'tiborim soddalik, aniqlik va foydalanuvchi uchun qulay interfeyslar yaratishga qaratilgan. Har kuni yangi texnologiyalarni o'rganib, bilim va tajribamni oshirib boryapman.",

    // Skills
    'skills.label': "Ko'nikmalar",
    'skills.title': 'Mening Tajribam',
    'skill.1': 'React Dasturlash',
    'skill.2': 'UI/UX Dizayn (Figma)',
    'skill.3': 'Telegram Bot Yaratish',
    'skill.4': 'Moslashuvchan Frontend',
    'skill.5': 'Ko\'p tilli veb-saytlar (UZ | RU | EN)',

    // Services
    'services.label': 'Xizmatlar',
    'services.title': 'Nima Taklif Qilaman',
    'service.frontend.title': 'Frontend Dasturlash',
    'service.frontend.desc': 'React va zamonaviy veb texnologiyalari yordamida moslashuvchan va zamonaviy veb-ilovalar yaratish.',
    'service.uiux.title': 'UI/UX Dizayn',
    'service.uiux.desc': "Foydalanuvchi tajribasiga e'tibor qaratgan holda intuitiv va chiroyli interfeyslar yaratish.",
    'service.brand.title': 'Brend Vizual Sozlamalari',
    'service.brand.desc': "Logolar, rang sxemalari va dizayn konseptlarini o'z ichiga olgan vizual identifikatsiya ishlab chiqish.",
    'service.bot.title': 'Telegram Bot Yaratish',
    'service.bot.desc': "Avtomatlashtirish va biznes yechimlari uchun maxsus Telegram botlari yaratish.",

    // Why Me
    'why.label': 'Nega Men Bilan Ishlash Kerak',
    'why.title': 'Farq',
    'why.text': 'Men toza va zamonaviy interfeyslarni tafsilotlarga e\'tibor berib yarataman.',
    'why.point1': "Pikselgacha aniq amalga oshirish",
    'why.point2': "Toza, texnik xizmat ko'rsatish mumkin bo'lgan kod",
    'why.point3': 'Tez bajarish muddati',
    'why.point4': 'Aniq aloqa',

    // Contact
    'contact.label': 'Aloqa',
    'contact.title': 'Keling Birga Ishlaylik',
    'contact.subtitle': "Loyihangiz bormi? Keling, g'oyalaringizni qanday amalga oshirishni muhokama qilaylik.",
    'contact.name': 'Ismingiz',
    'contact.email': 'Elektron pochtangiz',
    'contact.message': 'Xabaringiz',
    'contact.send': 'Xabar yuborish',
    'contact.or': "Yoki men bilan bog'laning",
  },
  ru: {
    // Navigation
    'nav.about': 'Обо мне',
    'nav.skills': 'Навыки',
    'nav.services': 'Услуги',
    'nav.why': 'Почему я',
    'nav.contact': 'Контакт',

    // Hero
    'hero.name': 'Отабек Хусниддинов',
    'hero.title': 'Junior UI Дизайнер & Junior Frontend Разработчик',
    'hero.subtitle': 'Я молодой специалист, который специализируется на создании современных интерфейсов и удобного пользовательского опыта.',
    'hero.cta': 'Связаться',
    'hero.scroll': 'Прокрутите для просмотра',
    'hero.available': 'Доступен для работы',
    'hero.viewServices': 'Посмотреть услуги',
    'hero.technologies': 'Технологии, с которыми я работаю',

    // About
    'about.label': 'Обо мне',
    'about.title': 'Отабек Хусниддинов',
    'about.text': 'Мне 22 года, я Junior UI дизайнер и Junior Frontend разработчик. Основное внимание уделяю простоте, ясности и созданию удобных интерфейсов. Каждый день изучаю новые технологии и постоянно совершенствую свои знания и опыт.',

    // Skills
    'skills.label': 'Навыки',
    'skills.title': 'Мой Опыт',
    'skill.1': 'React Разработка',
    'skill.2': 'UI/UX Дизайн (Figma)',
    'skill.3': 'Разработка Telegram Ботов',
    'skill.4': 'Адаптивная Верстка',
    'skill.5': 'Многоязычные сайты (UZ | RU | EN)',

    // Services
    'services.label': 'Услуги',
    'services.title': 'Что Я Предлагаю',
    'service.frontend.title': 'Frontend Разработка',
    'service.frontend.desc': 'Создание адаптивных и современных веб-приложений с использованием React и современных веб-технологий.',
    'service.uiux.title': 'UI/UX Дизайн',
    'service.uiux.desc': 'Создание интуитивно понятных и красивых пользовательских интерфейсов с акцентом на пользовательский опыт.',
    'service.brand.title': 'Визуальная Настройка Бренда',
    'service.brand.desc': 'Разработка визуальной идентичности, включая логотипы, цветовые схемы и концепции дизайна.',
    'service.bot.title': 'Разработка Telegram Ботов',
    'service.bot.desc': 'Создание пользовательских Telegram ботов для автоматизации и бизнес-решений.',

    // Why Me
    'why.label': 'Почему Работать Со Мной',
    'why.title': 'Отличие',
    'why.text': 'Я создаю чистые и современные интерфейсы с вниманием к деталям.',
    'why.point1': 'Пиксельная точность',
    'why.point2': 'Чистый, поддерживаемый код',
    'why.point3': 'Быстрые сроки выполнения',
    'why.point4': 'Четкая коммуникация',

    // Contact
    'contact.label': 'Контакт',
    'contact.title': 'Давайте Работать Вместе',
    'contact.subtitle': 'Есть проект? Давайте обсудим, как воплотить ваши идеи в жизнь.',
    'contact.name': 'Ваше имя',
    'contact.email': 'Ваш email',
    'contact.message': 'Ваше сообщение',
    'contact.send': 'Отправить сообщение',
    'contact.or': 'Или свяжитесь со мной',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('uz');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};