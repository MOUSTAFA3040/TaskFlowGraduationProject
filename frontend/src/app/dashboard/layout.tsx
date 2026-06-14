"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { 
  CheckCircle, 
  LayoutDashboard, 
  CheckSquare, 
  CalendarDays, 
  Settings, 
  LogOut,
  Bell,
  Search,
  User
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);
  const { t, isRtl } = useLanguage();

  useEffect(() => {
    setIsClient(true);
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  if (!isClient) return null;

  const navItems = [
    { name: t("nav.dashboard"), href: "/dashboard", icon: LayoutDashboard },
    { name: t("nav.tasks"), href: "/dashboard/tasks", icon: CheckSquare },
    { name: t("nav.calendar"), href: "/dashboard/calendar", icon: CalendarDays },
    { name: t("nav.settings"), href: "/dashboard/settings", icon: Settings },
  ];

  const currentNav = navItems.find(item => item.href === pathname);

  return (
    <div className={`flex h-screen w-full bg-[#030712] text-slate-200 selection:bg-blue-500/30 font-sans`}>
      {/* Sidebar */}
      <aside className={`w-72 flex flex-col border-slate-800/50 bg-[#070B14] backdrop-blur-xl ${isRtl ? 'border-l' : 'border-r'}`}>
        <div className="p-8 flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-2 shadow-lg shadow-blue-500/20">
            <CheckCircle className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-l from-white to-slate-400">{t('logo.name')}</span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 group ${
                  isActive
                    ? "text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <div className={`absolute inset-0 bg-gradient-to-l from-blue-600/20 to-indigo-600/10 border border-blue-500/20 rounded-xl`} />
                )}
                <item.icon className={`h-5 w-5 relative z-10 transition-colors ${isActive ? 'text-blue-400' : 'group-hover:text-blue-400'}`} />
                <span className="relative z-10">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-6 mt-auto">
          <button
            onClick={handleLogout}
            className="group flex items-center justify-center gap-3 px-4 py-4 rounded-xl text-sm font-bold text-slate-400 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 w-full transition-all duration-300 bg-slate-800/20"
          >
            <LogOut className={`h-4 w-4 transition-transform ${isRtl ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'}`} />
            {t('nav.logout')}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 flex items-center justify-between border-b border-slate-800/50 px-10 bg-[#070B14]/50 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-white tracking-wide">
              {currentNav?.name || t("nav.dashboard")}
            </h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative group hidden md:block">
              <Search className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-blue-400 transition-colors`} />
              <input 
                type="text" 
                placeholder={t('dashboard.search')} 
                className={`bg-slate-800/30 border border-slate-700/50 rounded-xl ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all w-64`}
              />
            </div>
            
            <button className="relative p-2 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:bg-slate-800/50 transition-all">
              <Bell className="h-5 w-5 text-slate-300" />
              <span className={`absolute top-1 ${isRtl ? 'right-1' : 'left-1'} h-2 w-2 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50`} />
            </button>
            
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 p-0.5 shadow-lg shadow-blue-900/20">
              <div className="h-full w-full rounded-[10px] bg-[#070B14] flex items-center justify-center">
                <User className="h-5 w-5 text-blue-400" />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-10 custom-scrollbar relative">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
          {children}
        </main>
      </div>
    </div>
  );
}
