"use client";

import { useEffect, useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react"; 
import { useLanguage } from "@/context/LanguageContext";

export default function CalendarPage() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const { language } = useLanguage();
  const {t} = useLanguage();

  // ================= FETCH TASKS =================
  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setTasks(await res.json());
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ================= GROUP TASKS BY DATE =================
  const tasksByDate = tasks.reduce((acc: any, task: any) => {
    const date = new Date(task.dueDate).toISOString().split("T")[0];

    if (!acc[date]) acc[date] = [];
    acc[date].push(task);

    return acc;
  }, {});

  // ================= CALENDAR LOGIC (42 DAYS) =================
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const offset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

  const calendarStart = new Date(year, month, 1 - offset);

  const allDays = Array.from({ length: 42 }, (_, i) => {
    const date = new Date(calendarStart);
    date.setDate(calendarStart.getDate() + i);

    return {
      date,
      day: date.getDate(),
      currentMonth: date.getMonth() === month,
    };
  });

  const formatDateKey = (dateStr: string) => {
  const date = new Date(dateStr);

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
  // ================= CHANGE MONTH =================
  const changeMonth = (offset: number) => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1)
    );
  };


  const monthName = currentDate.toLocaleString(
  language === "ar" ? "ar-EG" : "en-US",
  {
    month: "long",
    year: "numeric",
  }
);

const days =
  language === "ar"
    ? ["الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت","الأحد"]
    : ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  /**
   * const monthName = currentDate.toLocaleString("ar-EG", {
    month: "long",
    year: "numeric",
  });
   */

  const today = new Date().toDateString();

  // ================= UI =================
  return (
    <div className="space-y-8 flex flex-col h-full max-w-7xl mx-auto">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">
        {t("nav.calendar")}
        </h1>

        <div className="flex items-center gap-3 bg-[#0B1121] p-2 rounded-xl">
          <button onClick={() => changeMonth(-1)}>
            <ChevronLeft className="text-white" />
          </button>

          <span className="text-white font-bold">{monthName}</span>

          <button onClick={() => changeMonth(1)}>
            <ChevronRight className="text-white" />
          </button>
        </div>
      </div>
      
      
       {/* WEEK HEADER */}
<div className="grid grid-cols-7 text-center text-gray-400 font-bold">
  {days.map((d) => (
    <div key={d}>{d}</div>
  ))}
</div>

      {/* CALENDAR GRID */}
      <div className="grid grid-cols-7 gap-1 bg-[#0B1121] p-2 rounded-xl">

        {allDays.map((day, i) => {
          const key = formatDateKey(day.date.toISOString());
          const dayTasks = tasksByDate[key] || [];
          const isToday = day.date.toDateString() === today;

          return (
            <div
              key={i}
              className={`min-h-[120px] p-2 border rounded-lg transition-all
              border-gray-800
              ${day.currentMonth 
                ? "text-white bg-[#0B1121]" 
                : "text-gray-500 bg-[#070B14]/40 opacity-50 border-dashed"
              }
              ${isToday ? "bg-blue-600/20" : ""}`}
            >

              {/* DAY NUMBER */}
              <div className="flex justify-between items-center">
                <span className="font-bold">{day.day}</span>

                {dayTasks.length > 0 && (
                  <span className="w-2 h-2 bg-blue-500 rounded-full" />
                )}
              </div>

              {/* TASKS */}
              <div className="mt-2 space-y-1">
                {dayTasks.map((t: any) => (
                  <div
                    key={t.id}
                    className="text-[10px] p-1 bg-blue-500/10 text-blue-300 rounded truncate"
                  >
                    {t.title}
                  </div>
                ))}
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}