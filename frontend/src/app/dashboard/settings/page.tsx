"use client";

import { useEffect, useState } from "react";
import { User, Bell, Shield, Palette, Globe, Save, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function SettingsPage() {
  const { t, isRtl, language, setLanguage } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const [activeTab, setActiveTab] = useState(t("settings.profile"));

  useEffect(() => {
    fetchProfile();
  }, []);

  // Update active tab title when language changes
  useEffect(() => {
    if (activeTab === "الملف الشخصي" || activeTab === "Profile") setActiveTab(t("settings.profile"));
    if (activeTab === "التنبيهات" || activeTab === "Notifications") setActiveTab(t("settings.notifications"));
    if (activeTab === "الأمان" || activeTab === "Security") setActiveTab(t("settings.security"));
    if (activeTab === "المظهر" || activeTab === "Appearance") setActiveTab(t("settings.appearance"));
    if (activeTab === "اللغة" || activeTab === "Language") setActiveTab(t("settings.language"));
  }, [language]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        setFormData(prev => ({ ...prev, name: data.name, email: data.email }));
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'error', text: t('settings.passMismatch') });
      return;
    }

    try {
      setSaving(true);
      setMessage(null);
      const token = localStorage.getItem("token");
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword
        })
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ type: 'success', text: t('settings.success') });
        setFormData(prev => ({ ...prev, currentPassword: "", newPassword: "", confirmPassword: "" }));
      } else {
        setMessage({ type: 'error', text: data.error || 'Error' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  const tabs = [
    { name: t("settings.profile"), icon: User, key: "settings.profile" },
    { name: t("settings.notifications"), icon: Bell, key: "settings.notifications" },
    { name: t("settings.security"), icon: Shield, key: "settings.security" },
    { name: t("settings.appearance"), icon: Palette, key: "settings.appearance" },
    { name: t("settings.language"), icon: Globe, key: "settings.language" },
  ];

  return (
    <div className={`max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 ${isRtl ? 'text-right' : 'text-left'}`}>
      <div>
        <h1 className="text-4xl font-black text-white tracking-tight leading-none mb-3">{t('settings.title')}</h1>
        <p className="text-slate-500 font-medium">{t('settings.desc')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1 space-y-2">
           {tabs.map((item, i) => (
             <button 
              key={i} 
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === item.name ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
             >
               <item.icon className="h-4 w-4" />
               {item.name}
             </button>
           ))}
        </aside>

        <div className="md:col-span-3 space-y-8">
           <div className="bg-[#0B1121]/80 backdrop-blur-xl border border-slate-800/60 rounded-3xl p-10 shadow-xl min-h-[500px]">
              {activeTab === t("settings.profile") ? (
                <div className="space-y-10">
                  {message && (
                    <div className={`p-4 rounded-2xl flex items-center gap-3 animate-in fade-in zoom-in-95 duration-500 ${message.type === 'success' ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'}`}>
                      {message.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
                      <span className="text-sm font-bold">{message.text}</span>
                    </div>
                  )}

                  <section className="space-y-6">
                    <h3 className="text-lg font-black text-white border-b border-slate-800 pb-4">{t('settings.personalInfo')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className={`text-xs font-black text-slate-500 uppercase tracking-widest ${isRtl ? 'pr-2' : 'pl-2'}`}>{t('settings.fullName')}</label>
                        <input 
                          type="text" 
                          value={formData.name} 
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full bg-[#030712] border border-slate-800 rounded-xl px-5 py-3.5 text-sm font-bold text-white focus:outline-none focus:border-blue-500 transition-all ${isRtl ? 'text-right' : 'text-left'}`} 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className={`text-xs font-black text-slate-500 uppercase tracking-widest ${isRtl ? 'pr-2' : 'pl-2'}`}>{t('settings.email')}</label>
                        <input 
                          type="email" 
                          value={formData.email} 
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full bg-[#030712] border border-slate-800 rounded-xl px-5 py-3.5 text-sm font-bold text-white focus:outline-none focus:border-blue-500 transition-all ${isRtl ? 'text-right' : 'text-left'}`} 
                        />
                      </div>
                    </div>
                  </section>

                  <section className="space-y-6">
                    <h3 className="text-lg font-black text-white border-b border-slate-800 pb-4">{t('settings.changePassword')}</h3>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className={`text-xs font-black text-slate-500 uppercase tracking-widest ${isRtl ? 'pr-2' : 'pl-2'}`}>{t('settings.currentPassword')}</label>
                        <input 
                          type="password"  
                          value={formData.currentPassword}
                          onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                          className={`w-full bg-[#030712] border border-slate-800 rounded-xl px-5 py-3.5 text-sm font-bold text-white focus:outline-none focus:border-blue-500 transition-all ${isRtl ? 'text-right' : 'text-left'}`} 
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className={`text-xs font-black text-slate-500 uppercase tracking-widest ${isRtl ? 'pr-2' : 'pl-2'}`}>{t('settings.newPassword')}</label>
                          <input 
                            type="password"  
                            value={formData.newPassword}
                            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                            className={`w-full bg-[#030712] border border-slate-800 rounded-xl px-5 py-3.5 text-sm font-bold text-white focus:outline-none focus:border-blue-500 transition-all ${isRtl ? 'text-right' : 'text-left'}`} 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className={`text-xs font-black text-slate-500 uppercase tracking-widest ${isRtl ? 'pr-2' : 'pl-2'}`}>{t('settings.confirmPassword')}</label>
                          <input 
                            type="password"  
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            className={`w-full bg-[#030712] border border-slate-800 rounded-xl px-5 py-3.5 text-sm font-bold text-white focus:outline-none focus:border-blue-500 transition-all ${isRtl ? 'text-right' : 'text-left'}`} 
                          />
                        </div>
                      </div>
                    </div>
                  </section>

                  <div className={`pt-6 border-t border-slate-800 flex ${isRtl ? 'justify-end' : 'justify-start'}`}>
                    <button 
                      onClick={handleSave}
                      disabled={saving}
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-2xl font-black text-sm shadow-xl shadow-blue-900/40 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                      {t('settings.save')}
                    </button>
                  </div>
                </div>
              ) : activeTab === t("settings.language") ? (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                   <section className="space-y-6">
                    <h3 className="text-lg font-black text-white border-b border-slate-800 pb-4">{t('settings.language')}</h3>
                    <div className="space-y-4">
                      <label className="text-sm font-bold text-slate-400">{t('settings.lang.select')}</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                          { id: 'en', name: t('settings.lang.en') },
                          { id: 'ar', name: t('settings.lang.ar') }
                        ].map((lang) => (
                          <button
                            key={lang.id}
                            onClick={() => setLanguage(lang.id as 'en' | 'ar')}
                            className={`flex items-center justify-between px-6 py-4 rounded-2xl border-2 transition-all ${language === lang.id ? 'border-blue-600 bg-blue-600/10 text-white' : 'border-slate-800 bg-slate-800/20 text-slate-400 hover:border-slate-700'}`}
                          >
                            <span className="font-bold">{lang.name}</span>
                            {language === lang.id && <CheckCircle2 className="h-5 w-5 text-blue-500" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  </section>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20 animate-in fade-in zoom-in-95 duration-500">
                   <div className="bg-slate-800/30 p-6 rounded-3xl">
                      <Loader2 className="h-10 w-10 text-slate-600 animate-pulse" />
                   </div>
                   <div>
                     <h3 className="text-xl font-black text-white">{activeTab}</h3>
                     <p className="text-slate-500 font-bold mt-2">{t('settings.comingSoon')}</p>
                   </div>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}
