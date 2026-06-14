"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRtl: boolean;
}

const translations = {
  en: {
    // Navigation
    "nav.features": "Features",
    "nav.pricing": "Pricing",
    "nav.login": "Login",
    "nav.register": "Get Started",
    "nav.dashboard": "Dashboard",
    "nav.tasks": "Tasks",
    "nav.calendar": "Calendar",
    "nav.settings": "Settings",
    "nav.logout": "Logout",
    "logo.name": "TaskFlow",

    // Landing Page
    "landing.badge": "THE ULTIMATE SMART TASK SOLUTION",
    "landing.title1": "Organize your work and life,",
    "landing.title2": "Smartly and Professionally.",
    "landing.desc": "TaskFlow is a smart task management and reminder platform designed to help you organize your daily tasks, schedule appointments, and receive automated alerts to ensure you always stay on top.",
    "landing.cta": "Start Free Today",
    "landing.demo": "Watch Demo",
    "feat.speed": "Ultra Fast",
    "feat.speed.desc": "Add and edit tasks in a blink with an intuitive interface.",
    "feat.focus": "High Focus",
    "feat.focus.desc": "Organization techniques that help you finish tough tasks first.",
    "feat.security": "Full Security",
    "feat.security.desc": "Your data is encrypted and secured with world-class protection.",
    "footer.rights": "© 2024 TaskFlow. All rights reserved.",
    "faq.title": "FAQ TaskFlow",
    "faq.q1": "Is TaskFlow free?",
    "faq.a1": "Yes, you can use TaskFlow for free with basic features. We have paid plans for users who need advanced features.",
    "faq.q2": "Can I sync my tasks across devices?",
    "faq.a2": "Absolutely! TaskFlow supports cloud syncing, allowing you to access your tasks from any device.",
    "faq.q3": "How is my data secured?",
    "faq.a3": "We use AES-256 encryption to protect your data, along with multiple security measures to ensure its safety.",
    "steps.heading.part1": "How does TaskFlow work?",
    "steps.desc": "Follow these simple steps to efficiently organize your tasks.",
    "steps.step1.title": "1. Create a Free Account",
    "steps.step1.desc": "Start your journey by signing up quickly on the platform for free.",
    "steps.step2.title": "2. Add Your Daily Tasks",
    "steps.step2.desc": "Add your daily tasks, set priorities and deadlines.",
    "steps.step3.title": "3. Organize Your Tasks with Lists and Labels",
    "steps.step3.desc": "Organize your tasks with lists and labels for easy tracking.",

    // Dashboard
    "dashboard.welcome": "Welcome back",
    "dashboard.overview": "Here's what's happening today.",
    "dashboard.search": "Search here...",
    "dashboard.stats.total": "Total Tasks",
    "dashboard.stats.completed": "Completed",
    "dashboard.stats.pending": "Pending",
    "dashboard.stats.overdue": "Overdue",
    "dashboard.upcoming": "Upcoming Tasks",
    "dashboard.viewAll": "View All",
    "dashboard.noUpcoming": "No upcoming tasks",
    "dashboard.completionRate": "Completion Rate",
    "dashboard.tipTitle": "Tip of the Day",
    "dashboard.activityLog": "Activity Log",
    "dashboard.tipText": "\"The only way to do great work is to love what you do.\"",
    "dashboard.addedTask": "Added a new task",
    "dashboard.hoursAgo": "hours ago",

    // Settings
    "settings.title": "Settings",
    "settings.desc": "Manage your account preferences, notifications, and appearance.",
    "settings.profile": "Profile",
    "settings.notifications": "Notifications",
    "settings.security": "Security",
    "settings.appearance": "Appearance",
    "settings.language": "Language",
    "settings.personalInfo": "Personal Information",
    "settings.fullName": "Full Name",
    "settings.email": "Email Address",
    "settings.changePassword": "Change Password",
    "settings.currentPassword": "Current Password",
    "settings.newPassword": "New Password",
    "settings.confirmPassword": "Confirm Password",
    "settings.save": "Save Changes",
    "settings.success": "Profile updated successfully",
    "settings.passMismatch": "New passwords do not match",
    "settings.lang.select": "Select Language",
    "settings.lang.en": "English",
    "settings.lang.ar": "Arabic",
    "settings.comingSoon": "This feature will be available in the next update.",

    // Auth
    "auth.login.title": "Welcome Back",
    "auth.login.desc": "Enter your credentials to access your tasks",
    "auth.login.email": "Email",
    "auth.login.password": "Password",
    "auth.login.submit": "Login",
    "auth.login.noAccount": "Don't have an account?",
    "auth.login.signup": "Sign Up Now",
    "auth.register.title": "Create Account",
    "auth.register.desc": "Join TaskFlow and stay organized",
    "auth.register.name": "Full Name",
    "auth.register.email": "Email",
    "auth.register.password": "Password",
    "auth.register.submit": "Sign Up",
    "auth.register.haveAccount": "Already have an account?",
    "auth.register.login": "Login",
  },
  ar: {
    // Navigation
    "nav.features": "المميزات",
    "nav.pricing": "الأسعار",
    "nav.login": "تسجيل الدخول",
    "nav.register": "ابدأ الآن",
    "nav.dashboard": "لوحة التحكم",
    "nav.tasks": "المهام",
    "nav.calendar": "التقويم",
    "nav.settings": "الإعدادات",
    "nav.logout": "تسجيل الخروج",
    "logo.name": "Task Flow",

    // Landing Page
    "landing.badge": "الحل الأمثل لإدارة المهام الذكية",
    "landing.title1": "نظم عملك وحياتك،",
    "landing.title2": "بذكاء واحترافية.",
    "landing.desc": "TaskFlow هي منصة إدارة المهام والتذكيرات الذكية المصممة لمساعدتك على تنظيم مهامك اليومية، وجدولة المواعيد، وتلقي تنبيهات آلية تضمن بقاءك في القمة دائماً.",
    "landing.cta": "ابدأ مجانًا اليوم",
    "landing.demo": "شاهد العرض التوضيحي",
    "feat.speed": "سرعة فائقة",
    "feat.speed.desc": "إضافة وتعديل المهام بلمح البصر مع واجهة بديهية.",
    "feat.focus": "تركيز عالي",
    "feat.focus.desc": "تقنيات تنظيم تساعدك على إنهاء المهمات الصعبة أولاً.",
    "feat.security": "أمان تام",
    "feat.security.desc": "بياناتك مشفرة ومؤمنة بأحدث تقنيات الحماية العالمية.",
    "footer.rights": "© 2024 TaskFlow. جميع الحقوق محفوظة.",
    "faq.title": "الأسئلة الشائعة لتدفق المهام",
    "faq.q1": "هل TaskFlow مجاني؟",
    "faq.a1": "نعم، يمكنك استخدام TaskFlow مجانًا مع ميزات أساسية. لدينا خطط مدفوعة للمستخدمين الذين يحتاجون إلى ميزات متقدمة.",
    "faq.q2": "هل يمكنني مزامنة مهامي عبر الأجهزة؟",
    "faq.a2": "بالتأكيد! TaskFlow يدعم المزامنة السحابية، مما يتيح لك الوصول إلى مهامك من أي جهاز.",
    "faq.q3": "كيف يتم تأمين بياناتي؟",
    "faq.a3": "نحن نستخدم تشفير AES-256 لحماية بياناتك، بالإضافة إلى تدابير أمان متعددة لضمان سلامتها.",
    "steps.heading.part1": "كيف يعمل TaskFlow؟",
    "steps.desc": "اتبع هذه الخطوات البسيطة لتنظيم مهامك بكفاءة.",
    "steps.step1.title": "1. قم بإنشاء حساب مجاني",
    "steps.step1.desc": "ابدأ رحلتك بالتسجيل السريع في المنصة مجاناً.",
    "steps.step2.title": "2. أضف مهامك اليومية",
    "steps.step2.desc": "أضف مهامك اليومية، حدد الأولويات والمواعيد النهائية.",
    "steps.step3.title": "3. نظم مهامك باستخدام القوائم والتسميات",
    "steps.step3.desc": "نظم مهامك باستخدام القوائم والتسميات لتسهيل تتبعها.",
    // Dashboard
    "dashboard.welcome": "مرحباً بك مجدداً",
    "dashboard.overview": "إليك ما يحدث اليوم.",
    "dashboard.search": "ابحث هنا...",
    "dashboard.stats.total": "إجمالي المهام",
    "dashboard.stats.completed": "المكتملة",
    "dashboard.stats.pending": "قيد الانتظار",
    "dashboard.stats.overdue": "المتأخرة",
    "dashboard.upcoming": "المهام القادمة",
    "dashboard.viewAll": "عرض الكل",
    "dashboard.noUpcoming": "لا يوجد مهام قادمة حالياً",
    "dashboard.completionRate": "نسبة الإنجاز",
    "dashboard.tipTitle": "نصيحة اليوم",
    "dashboard.activityLog": "سجل النشاط",
    "dashboard.tipText": "\"الطريقة الوحيدة للقيام بعمل عظيم هي أن تحب ما تفعله.\"",
    "dashboard.addedTask": "تمت إضافة مهمة جديدة",
    "dashboard.hoursAgo": "ساعات",

    // Settings
    "settings.title": "الإعدادات",
    "settings.desc": "تحكم في تفضيلات الحساب، التنبيهات، والمظهر العام.",
    "settings.profile": "الملف الشخصي",
    "settings.notifications": "التنبيهات",
    "settings.security": "الأمان",
    "settings.appearance": "المظهر",
    "settings.language": "اللغة",
    "settings.personalInfo": "المعلومات الشخصية",
    "settings.fullName": "الاسم الكامل",
    "settings.email": "البريد الإلكتروني",
    "settings.changePassword": "تغيير كلمة المرور",
    "settings.currentPassword": "كلمة المرور الحالية",
    "settings.newPassword": "كلمة المرور الجديدة",
    "settings.confirmPassword": "تأكيد كلمة المرور",
    "settings.save": "حفظ التغييرات",
    "settings.success": "تم تحديث الملف الشخصي بنجاح",
    "settings.passMismatch": "كلمة المرور الجديدة غير متطابقة",
    "settings.lang.select": "اختر اللغة",
    "settings.lang.en": "الإنجليزية",
    "settings.lang.ar": "العربية",
    "settings.comingSoon": "هذه الميزة ستكون متوفرة قريباً في التحديث القادم.",

    // Auth
    "auth.login.title": "مرحباً بك مجدداً",
    "auth.login.desc": "أدخل بياناتك للوصول إلى مهامك",
    "auth.login.email": "البريد الإلكتروني",
    "auth.login.password": "كلمة المرور",
    "auth.login.submit": "تسجيل الدخول",
    "auth.login.noAccount": "ليس لديك حساب؟",
    "auth.login.signup": "سجل الآن",
    "auth.register.title": "إنشاء حساب",
    "auth.register.desc": "انضم إلى تدفك المهام وابق منظماً",
    "auth.register.name": "الاسم الكامل",
    "auth.register.email": "البريد الإلكتروني",
    "auth.register.password": "كلمة المرور",
    "auth.register.submit": "تسجيل حساب",
    "auth.register.haveAccount": "لديك حساب بالفعل؟",
    "auth.register.login": "تسجيل الدخول",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'ar')) {
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  const isRtl = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      <div dir={isRtl ? 'rtl' : 'ltr'} className={isRtl ? 'font-arabic' : 'font-sans'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
