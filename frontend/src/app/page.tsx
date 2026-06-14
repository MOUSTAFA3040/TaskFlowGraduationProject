"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  CheckCircle, 
  ArrowRight, 
  Zap, 
  Target, 
  ShieldCheck, 
  Star, 
  UserCircle, 
  LayoutDashboard, 
  CalendarDays, 
  ListChecks, 
  Bell, 
  HelpCircle, 
  Sparkles,
  Loader2 
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion, useInView, AnimatePresence } from "framer-motion";

export default function LandingPage() {
  const { t, isRtl } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);

  // --- حالات الذكاء الاصطناعي ---
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: t('ai.welcome') || 'مرحباً بك! أنا مساعدك الذكي في TaskFlow. كيف يمكنني مساعدتك في إدارة مهامك اليوم؟' }
  ]);

  // دالة إرسال الرسالة
  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', text: data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: t('ai.error') || 'عذراً، حدث خطأ في الاتصال بالسيرفر.' }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
  };

  // مصفوفة خطوات العمل محمية بالكامل بالـ Fallback
  const steps = [
    { number: "01", title: t('steps.step1.title') || "أنشئ حسابك", desc: t('steps.step1.desc') || "ابدأ رحلتك بالتسجيل السريع في المنصة مجاناً." },
    { number: "02", title: t('steps.step2.title') || "نظم مهامك", desc: t('steps.step2.desc') || "أضف مهامك اليومية، حدد الأولويات والمواعيد النهائية." },
    { number: "03", title: t('steps.step3.title') || "حقق أهدافك", desc: t('steps.step3.desc') || "تتبع تقدمك من خلال لوحة البيانات الذكية والتقارير." },
  ];

  // مصفوفة المميزات محمية بالكامل بالـ Fallback
  const features = [
    { icon: Zap, title: t('feat.speed') || "سرعة فائقة", desc: t('feat.speed.desc') || "تحديث فوري لمهامك بدون أي تأخير في الواجهة." },
    { icon: Target, title: t('feat.focus') || "تركيز كامل", desc: t('feat.focus.desc') || "واجهة مستخدم مريحة للعين تساعدك على إنجاز الأهم أولاً." },
    { icon: ShieldCheck, title: t('feat.security') || "أمان وحماية", desc: t('feat.security.desc') || "بياناتك ومهامك مشفرة ومحمية بأعلى معايير الأمان." },
  ];

  // مصفوفة الأسئلة الشائعة
  const faqs = [
    { q: t('faq.q1') || "هل التطبيق مجاني بالكامل؟", a: t('faq.a1') || "نعم، نوفر نسخة مجانية قوية للأفراد مع خيارات مدفوعة للفرق الكبيرة." },
    { q: t('faq.q2') || "كيف يساعدني الذكاء الاصطناعي؟", a: t('faq.a2') || "يقوم بتحليل ضغط المهام لديك واقتراح أفضل الأوقات لإنجازها لتجنب الإرهاق." },
    { q: t('faq.q3') || "هل بياناتي آمنة؟", a: t('faq.a3') || "بالتأكيد، نحن نستخدم أحدث بروتوكولات التشفير لضمان خصوصية مهامك وبياناتك الشخصية." }
  ];

  // مصفوفة الإحصائيات
  const statistics = [
    { label: t('stats.users') || "مستخدم نشط", value: "10K+" },
    { label: t('stats.tasks') || "مهمة منجزة", value: "150K+" },
    { label: t('stats.rating') || "تقييم إيجابي", value: "4.9/5" },
    { label: t('stats.countries') || "دولة يدعمها", value: "25+" },
  ];

  return (
    <div className={`min-h-screen bg-[#020617] text-white flex flex-col selection:bg-blue-500/30 overflow-x-hidden scroll-smooth ${isRtl ? 'text-right' : 'text-left'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-600 rounded-full blur-[120px]" 
        />
      </div>

      {/* --- Navbar --- */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? 'bg-[#020617]/90 border-b border-blue-500/20 backdrop-blur-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
            <CheckCircle className="h-7 w-7 text-blue-500" />
            <span className="text-2xl font-bold tracking-tight text-white">{t('logo.name') || "TaskFlow"}</span>
          </motion.div>
          
          <div className="flex items-center gap-4 md:gap-8">
            <Link href="/login" className="hidden sm:block text-sm font-medium text-slate-400 hover:text-white transition-colors">
              {t('nav.login') || "تسجيل الدخول"}
            </Link>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden sm:block">
              <Link href="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-md text-sm font-bold transition-all shadow-lg shadow-blue-600/20">
                {t('nav.register') || "حساب جديد"}
              </Link>
            </motion.div>
            <div className="h-8 w-[1px] bg-slate-800 mx-2 hidden sm:block"></div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Link href="/dashboard">
                <UserCircle className="h-8 w-8 text-slate-400 hover:text-blue-500 transition-colors cursor-pointer" />
              </Link>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* --- Floating AI Button & Chat Box --- */}
      <div className={`fixed bottom-8 z-[110] ${isRtl ? 'left-8' : 'right-8'}`}>
        <AnimatePresence>
          {isAiOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className={`absolute bottom-20 ${isRtl ? 'left-0' : 'right-0'} w-[320px] md:w-[380px] bg-[#0B1121] border border-slate-800 rounded-2xl shadow-3xl overflow-hidden`}
            >
              <div className="p-4 bg-blue-600 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-white" />
                  <span className="text-sm font-bold text-white">TaskFlow AI Assistant</span>
                </div>
                <button onClick={() => setIsAiOpen(false)} className="text-white/70 hover:text-white">✕</button>
              </div>
              
              <div className="p-6 h-72 overflow-y-auto space-y-4 bg-slate-900/50 flex flex-col">
                {messages.map((msg, i) => (
                  <div 
                    key={i} 
                    className={`p-3 rounded-2xl text-[11px] max-w-[85%] leading-relaxed ${
                      msg.role === 'ai' 
                      ? 'bg-slate-800 text-slate-300 rounded-tl-none self-start' 
                      : 'bg-blue-600 text-white rounded-tr-none self-end'
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
                {loading && (
                  <div className="flex items-center gap-2 text-[10px] text-blue-400 animate-pulse">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    {t('ai.thinking') || "جاري التفكير..."}
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-slate-800 flex gap-2 bg-[#0B1121]">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={t('ai.placeholder') || "اسأل الذكاء الاصطناعي..."} 
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500 text-white" 
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={loading}
                  className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <ArrowRight className={`w-4 h-4 text-white ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button 
          onClick={() => setIsAiOpen(!isAiOpen)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/40 border border-white/20"
        >
          <Sparkles className={`text-white w-6 h-6 ${!isAiOpen && 'animate-pulse'}`} />
        </motion.button>
      </div>

      {/* المحتوى الرئيسي */}
      <motion.main 
        variants={containerVariants} 
        initial="hidden" 
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 flex-1 flex flex-col items-center text-center px-6 max-w-7xl mx-auto pt-44 pb-32"
      >
        <motion.div 
          variants={itemVariants} 
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-10"
        >
          <Star className="h-3.5 w-3.5 fill-current" />
          {t('landing.badge') || "مستقبلك المنظم يبدأ من هنا"}
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1] text-white max-w-4xl mx-auto">
          {t('landing.title1') || "أدر مهامك اليومية بذكاء"} <br/>
          <span className="text-blue-500">{t('landing.title2') || "دون أي تعقيد"}</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-500 font-medium mb-12 max-w-2xl leading-relaxed">
          {t('landing.desc') || "المنصة الأسهل لتنظيم أهدافك، تتبع إنتاجيتك، ومشاركة مهامك مع فريقك باستخدام قوة الذكاء الاصطناعي."}
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto mb-20">
          <Link href="/register" className="group bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-md text-base font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-3">
            {t('landing.cta') || "ابدأ مجاناً الآن"}
            <ArrowRight className={`h-5 w-5 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
          </Link>
          <Link href="#showcase" className="px-10 py-4 rounded-md text-base font-bold text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all">
            {t('landing.demo') || "شاهد الديمو"}
          </Link>
        </motion.div>

        {/* قسم: كيف يعمل التطبيق */}
        <section className="mt-20 w-full mb-48">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('steps.heading.part1') || "كيف يعمل"}
            </h2>
            <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/4 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-slate-700 to-transparent -z-0" />
            {steps.map((step, i) => (
              <motion.div key={i} variants={itemVariants} whileHover={{ y: -5 }} className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-[#030712] border border-blue-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(37,99,235,0.1)]">
                  <span className="text-2xl font-black text-blue-500">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-[220px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* قسم استعراض التطبيق */}
        <section id="showcase" className="mt-32 w-full relative mb-48">
          <motion.div variants={itemVariants} className="relative mx-auto max-w-[1100px] group">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-80 transition duration-1000 p-10"></div>
            
            <div className="relative bg-[#0B1121] rounded-2xl border border-slate-800/60 overflow-hidden shadow-[0_0_60px_-15px_rgba(0,0,0,0.7)] transform group-hover:scale-[1.01] transition-transform duration-500">
              <div className="bg-slate-900/50 px-5 py-4 border-b border-slate-800/60 flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500/20 border border-red-500/30"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-amber-500/20 border border-amber-500/30"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/20 border border-emerald-500/30"></div>
                </div>
                <div className="mx-auto bg-slate-800 rounded-lg px-12 py-1.5 text-xs text-slate-400 font-mono flex items-center gap-2 border border-slate-700/50 relative md:left-[-20px]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  taskflow-app.com/dashboard
                </div>
              </div>

              <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8 font-sans" dir="ltr">
                <div className="hidden lg:block space-y-8 border-r border-slate-800/50 pr-8">
                  <div className="flex items-center gap-3 mb-10">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/50">
                      <span className="text-white font-black text-2xl">T</span>
                    </div>
                    <span className="text-xl font-bold text-white">TaskFlow</span>
                  </div>
                  <div className="space-y-3 text-left">
                    {[
                      { icon: LayoutDashboard, label: "Dashboard", active: true },
                      { icon: ListChecks, label: "My Tasks" },
                      { icon: CalendarDays, label: "Calendar" },
                      { icon: UserCircle, label: "Profile" },
                    ].map((item, i) => (
                      <div key={i} className={`flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${item.active ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}>
                        <item.icon className="w-5 h-5" />
                        {item.label}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-8 relative text-left">
                  <header className="flex justify-between items-center mb-10">
                    <h2 className="text-xl md:text-2xl font-bold text-white">Welcome Back, Alaa! 👋</h2>
                    <div className="flex items-center gap-4">
                      <Bell className="w-6 h-6 text-slate-500" />
                      <img src="https://avatar.vercel.sh/alaa.png?s=40" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-slate-700" />
                    </div>
                  </header>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                      { label: "Total Tasks", value: "12", color: "text-blue-400", shadow: "group-hover:shadow-blue-500/10" },
                      { label: "Completed", value: "8", color: "text-emerald-400", shadow: "group-hover:shadow-emerald-500/10" },
                      { label: "Pending", value: "4", color: "text-amber-400", shadow: "group-hover:shadow-amber-500/10" },
                    ].map((stat, i) => (
                      <motion.div 
                        key={i} 
                        whileHover={{ y: -8 }}
                        className={`bg-[#030712] border border-slate-800 rounded-xl p-6 space-y-2 flex flex-col justify-between transition-all hover:border-slate-600 ${stat.shadow}`}
                      >
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</span>
                        <span className={`text-4xl font-black ${stat.color}`}>{stat.value}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="bg-[#030712] border border-slate-800 rounded-xl p-6 text-left">
                    <h3 className="text-lg font-bold text-white mb-5">Upcoming Tasks</h3>
                    <div className="space-y-4">
                      {[
                        { title: "Design Landing Page Hero", time: "Today, 4:00 PM", priority: "High" },
                        { title: "Setup API Routes", time: "Tomorrow, 10:00 AM", priority: "Medium" },
                      ].map((task, i) => (
                        <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-slate-900 border border-slate-800 gap-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-1 h-8 rounded-full ${task.priority === 'High' ? 'bg-red-500' : 'bg-blue-500'}`} />
                            <div>
                              <p className="text-sm font-semibold text-white">{task.title}</p>
                              <p className="text-xs text-slate-500">{task.time}</p>
                            </div>
                          </div>
                          <span className={`w-fit text-xs font-bold px-3 py-1 rounded-full ${task.priority === 'High' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'}`}>{task.priority}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
        
        {/* قسم الميزات */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {features.map((feat, i) => (
            <motion.div key={i} variants={itemVariants} whileHover={{ y: -10 }} className={`p-8 rounded-xl bg-[#030712] border border-slate-800/50 flex flex-col`}>
              <div className="bg-blue-600/10 p-3.5 rounded-xl w-fit mb-8 border border-blue-500/10">
                <feat.icon className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feat.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed text-sm">{feat.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* الأسئلة الشائعة */}
        <section className="w-full max-w-3xl mx-auto mt-32 mb-32 px-6">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('faq.title') || "الأسئلة الشائعة"}</h2>
            <div className="h-1.5 w-16 bg-blue-600 mx-auto rounded-full" />
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} variants={itemVariants} className="p-6 rounded-2xl bg-[#030712] border border-slate-800/50 hover:border-blue-500/30 transition-colors">
                <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  {faq.q}
                </h4>
                <p className={`text-slate-500 text-sm leading-relaxed ${isRtl ? 'pr-8' : 'pl-8'}`}>{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* قسم الإحصائيات المتحركة */}
        <section className="w-full max-w-7xl mx-auto mb-20 grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
          {statistics.map((stat, i) => (
            <motion.div key={i} variants={itemVariants} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-2" dir="ltr">
                <Counter value={stat.value} />
              </div>
              <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </section>
      </motion.main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-slate-800/50 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 opacity-60">
          <div className="flex items-center gap-2.5">
            <CheckCircle className="h-5 w-5 text-blue-500" />
            <span className="text-lg font-bold text-white">{t('logo.name') || "TaskFlow"}</span>
          </div>
          <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
            © 2026 {t('logo.name') || "TaskFlow"} — {t('footer.rights') || "جميع الحقوق محفوظة."}
          </p>
        </div>
      </footer>
    </div>
  );
}

// العداد التصاعدي لأسفل الملف
function Counter({ value, duration = 2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const parsed = parseInt(value.replace(/\D/g, ""));
      const end = isNaN(parsed) ? 0 : parsed;
      
      if (start === end) return;
      
      let totalMiliseconds = duration * 1000;
      let incrementTime = totalMiliseconds / end;
      
      let timer = setInterval(() => {
        start += 1;
        setDisplayValue(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {displayValue}
      {value.includes('+') ? '+' : ''}
      {value.includes('/') ? value.slice(value.indexOf('/')) : ''}
    </span>
  );
}