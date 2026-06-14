"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Clock, AlertCircle, LayoutList, ChevronRight, TrendingUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function DashboardPage() {
  const { t, isRtl, language } = useLanguage();
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0
  });
  
  const [upcoming, setUpcoming] = useState<any[]>([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/tasks", {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const tasks: any[] = await res.json();
          let completed = 0;
          let pending = 0;
          let overdue = 0;
          const now = new Date();

          tasks.forEach(task => {
            if (task.status === "COMPLETED") completed++;
            else {
              const taskDate = new Date(task.dueDate);
              if (taskDate < now) overdue++;
              else pending++;
            }
          });

          setStats({
            total: tasks.length,
            completed,
            pending,
            overdue
          });
          
          setUpcoming(tasks.filter(t => t.status !== "COMPLETED").slice(0, 4));
        }
      } catch (e) {}
    };

    fetchTasks();
  }, []);

  const cards = [
    { title: t("dashboard.stats.total"), value: stats.total, icon: LayoutList, color: "blue", bg: "bg-blue-500/10", text: "text-blue-400" },
    { title: t("dashboard.stats.completed"), value: stats.completed, icon: CheckCircle2, color: "emerald", bg: "bg-emerald-500/10", text: "text-emerald-400" },
    { title: t("dashboard.stats.pending"), value: stats.pending, icon: Clock, color: "amber", bg: "bg-amber-500/10", text: "text-amber-400" },
    { title: t("dashboard.stats.overdue"), value: stats.overdue, icon: AlertCircle, color: "red", bg: "bg-red-500/10", text: "text-red-400" },
  ];

  return (
    <div className={`space-y-12 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ${isRtl ? 'text-right' : 'text-left'}`}>
      {/* Welcome Section */}
      <div className={`flex flex-col md:flex-row justify-between items-end gap-6`}>
        <div>
          <h2 className="text-3xl font-black text-white mb-2">{t('dashboard.welcome')}! 👋</h2>
          <p className="text-slate-400 font-medium">{t('dashboard.overview')}</p>
        </div>
        <div className={`px-6 py-4 rounded-2xl bg-gradient-to-l from-blue-600/20 to-indigo-600/5 border border-blue-500/20 flex items-center gap-4`}>
          <div className="p-2 bg-blue-500/20 rounded-xl">
            <TrendingUp className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-blue-300 uppercase tracking-widest leading-none mb-1">{t('dashboard.completionRate')}</div>
            <div className="text-xl font-black text-white">{stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className={`group relative bg-[#0B1121]/80 backdrop-blur-md border border-slate-800/60 hover:border-slate-700 rounded-2xl p-7 transition-all duration-300 shadow-xl overflow-hidden self-stretch flex flex-col justify-between min-h-[160px] ${isRtl ? 'text-right' : 'text-left'}`}>
            <div className={`absolute ${isRtl ? '-right-4' : '-left-4'} -top-4 w-24 h-24 rounded-full opacity-10 blur-2xl group-hover:opacity-20 transition-opacity ${card.bg}`} />
            <div className="relative flex justify-between items-start mb-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{card.title}</span>
              <div className={`p-2.5 rounded-xl ${card.bg}`}>
                <card.icon className={`h-5 w-5 ${card.text}`} />
              </div>
            </div>
            <div className="relative text-4xl font-black text-white">{card.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#0B1121]/80 backdrop-blur-md border border-slate-800/60 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className={`absolute top-0 ${isRtl ? 'right-0' : 'left-0'} w-64 h-64 bg-blue-500/5 blur-[100px] pointer-events-none`} />
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-black text-white flex items-center gap-3">
              {t('dashboard.upcoming')}
              <span className="px-3 py-1 bg-slate-800/50 rounded-lg text-xs font-bold text-slate-400">{upcoming.length}</span>
            </h3>
            <button className="text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 group">
              {t('dashboard.viewAll')}
              <ChevronRight className={`h-4 w-4 transition-transform ${isRtl ? 'group-hover:-translate-x-1 rotate-180' : 'group-hover:translate-x-1'}`} />
            </button>
          </div>
          
          <div className="space-y-4 relative z-10">
            {upcoming.length > 0 ? upcoming.map((task, i) => (
              <div key={i} className="group flex items-center justify-between p-6 rounded-2xl bg-[#030712]/40 border border-slate-800/50 hover:bg-slate-800/30 hover:border-slate-700 transition-all duration-300">
                <div className="flex items-center gap-5">
                  <div className={`h-12 w-1.5 rounded-full ${task.priority === 'HIGH' ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]' : task.priority === 'LOW' ? 'bg-emerald-500' : 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]'}`} />
                  <div className={isRtl ? 'text-right' : 'text-left'}>
                    <div className="text-lg font-bold text-slate-100 group-hover:text-blue-400 transition-colors mb-1">{task.title}</div>
                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(task.dueDate).toLocaleDateString(language === 'ar' ? "ar-SA" : "en-US")} {task.dueTime || ''}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border ${task.priority === 'HIGH' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                    {task.priority || 'MEDIUM'}
                  </span>
                </div>
              </div>
            )) : (
              <div className="flex flex-col items-center justify-center py-16 opacity-40">
                <LayoutList className="h-16 w-16 mb-4 text-slate-600" />
                <p className="text-lg font-bold text-slate-400">{t('dashboard.noUpcoming')}</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-lg shadow-blue-900/20 text-white relative overflow-hidden group">
            <div className={`absolute top-0 ${isRtl ? 'right-0' : 'left-0'} w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-110`} />
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-4 opacity-70">{t('dashboard.tipTitle')}</h4>
            <p className={`text-lg font-black leading-relaxed mb-6 ${isRtl ? 'text-right' : 'text-left'}`}>{t('dashboard.tipText')}</p>
            <div className="h-1 w-20 bg-white/30 rounded-full" />
          </div>
          
          <div className="bg-[#0B1121]/80 backdrop-blur-md border border-slate-800/60 rounded-3xl p-8 shadow-xl">
             <h4 className={`text-sm font-black uppercase tracking-[0.2em] mb-6 text-slate-400 ${isRtl ? 'text-right' : 'text-left'}`}>{t('dashboard.activityLog')}</h4>
             <div className="space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`flex gap-4 ${isRtl ? 'flex-row' : 'flex-row'}`}>
                    <div className="h-2 w-2 rounded-full bg-slate-700 mt-1.5 shrink-0" />
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                      <p className="text-sm font-bold text-slate-200 mb-1">{t('dashboard.addedTask')}</p>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">{i} {t('dashboard.hoursAgo')}</span>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
