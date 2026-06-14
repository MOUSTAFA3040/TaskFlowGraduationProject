"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

export default function RegisterPage() {
  const { t, isRtl } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push("/login");
      } else {
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div className={`min-h-screen bg-[#020617] flex flex-col items-center justify-center p-4 ${isRtl ? 'text-right' : 'text-left'}`}>
      <div className="w-full max-w-sm space-y-8">
        <div className="flex flex-col items-center gap-3">
          <CheckCircle className="h-8 w-8 text-blue-500" />
          <h1 className="text-2xl font-bold text-white tracking-tight">{t('auth.register.title')}</h1>
          <p className="text-sm text-slate-500 font-medium text-center">{t('auth.register.desc')}</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('auth.register.name')}</label>
            <input
              type="text"
              required
              className={`w-full bg-[#030712] border border-[#1e293b]/50 rounded-md px-4 py-2.5 text-sm text-white placeholder:text-slate-700 focus:outline-none focus:border-blue-500/50 transition-colors ${isRtl ? 'text-right' : 'text-left'}`}
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('auth.register.email')}</label>
            <input
              type="email"
              required
              className={`w-full bg-[#030712] border border-[#1e293b]/50 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors ${isRtl ? 'text-right' : 'text-left'}`}
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('auth.register.password')}</label>
            <input
              type="password"
              required
              className={`w-full bg-[#030712] border border-[#1e293b]/50 rounded-md px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors ${isRtl ? 'text-right' : 'text-left'}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="text-red-500 text-xs font-bold text-center">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-md text-sm transition-all shadow-lg shadow-blue-600/20 mt-2"
          >
            {t('auth.register.submit')}
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-slate-500">
            {t('auth.register.haveAccount')}{" "}
            <Link href="/login" className="text-blue-500 hover:text-blue-400 font-bold transition-colors">
              {t('auth.register.login')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
