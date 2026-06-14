"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Trash2, Edit2, Calendar, X, Filter, MoreVertical, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function TasksPage() {
  const { t, isRtl, language } = useLanguage();
  const [tasks, setTasks] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("متوسطة");
  const [editingTask, setEditingTask] = useState<any>(null);

  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setTasks(await res.json());
      }
    } catch (e) {}
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleToggleStatus = async (task: any) => {
    try {
      console.log("Toggling status for task:", task.id);
      const token = localStorage.getItem("token");
      const newStatus = task.status === "COMPLETED" ? "PENDING" : "COMPLETED";
      
      const res = await fetch(`http://localhost:5000/api/tasks/${task.id}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (res.ok) {
        console.log("Status updated successfully");
        fetchTasks();
      } else {
        const errData = await res.json();
        console.error("Failed to update status:", errData);
      }
    } catch (e) {
      console.error("Error toggling status:", e);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks();
    } catch (e) {}
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting task form. Editing:", !!editingTask);
    try {
      const token = localStorage.getItem("token");
      
      // توحيد ترجمة الأولوية المرسلة للسيرفر بغض النظر عن اللغة المحددة بالواجهة
      const isHigh = priority === "عالية" || priority === "High";
      const isLow = priority === "منخفضة" || priority === "Low";
      const apiPriority = isHigh ? "HIGH" : isLow ? "LOW" : "MEDIUM";
      
      const taskData: any = { 
        title, 
        description, 
        dueDate: dueDate || new Date().toISOString(), 
        priority: apiPriority,
        status: editingTask ? editingTask.status : "PENDING"
      };

      const url = editingTask 
        ? `http://localhost:5000/api/tasks/${editingTask.id}` 
        : "http://localhost:5000/api/tasks";
      
      const method = editingTask ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(taskData)
      });

      if (res.ok) {
        setIsModalOpen(false);
        setEditingTask(null);
        setTitle("");
        setDescription("");
        setDueDate("");
        fetchTasks();
      } else {
        const err = await res.json();
        console.error("Error saving task:", err);
      }
    } catch (e) {
      console.error("Submit error:", e);
    }
  };

  const handleEdit = (task: any) => {
    console.log("Editing task:", task);
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description || "");
    const dateOnly = task.dueDate ? task.dueDate.split('T')[0] : "";
    setDueDate(dateOnly);
    
    // ضبط القيمة الافتراضية داخل الـ Form بناءً على لغة النظام الحالية
    if (language === "ar") {
      setPriority(task.priority === "HIGH" ? "عالية" : task.priority === "LOW" ? "منخفضة" : "متوسطة");
    } else {
      setPriority(task.priority === "HIGH" ? "High" : task.priority === "LOW" ? "Low" : "Medium");
    }
    
    setIsModalOpen(true);
  };

  const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));

  const priorityColor = (p: string) => {
    if (p === 'HIGH') return "text-red-400 bg-red-400/10 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]";
    if (p === 'LOW') return "text-emerald-400 bg-emerald-400/10 border-emerald-500/20";
    return "text-blue-400 bg-blue-400/10 border-blue-500/20";
  };

  const priorityLabel = (p: string) => {
    if (p === 'HIGH') return language === "ar" ? "عالية الأهمية" : "High Priority";
    if (p === 'LOW') return language === "ar" ? "منخفضة" : "Low";
    return language === "ar" ? "متوسطة" : "Medium";
  };

  return (
    <div className={`max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ${isRtl ? "text-right" : "text-left"}`} dir={isRtl ? "rtl" : "ltr"}>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tight leading-none mb-3">
            {language === "ar" ? "سجل المهام" : "Task Registry"}
          </h1>
          <p className="text-slate-500 font-medium">
            {language === "ar" ? "إليك قائمة كاملة بجميع المهام النشطة والمكتملة." : "Here is a complete list of all active and completed tasks."}
          </p>
        </div>
        
        <button 
          onClick={() => {
            setEditingTask(null);
            setTitle("");
            setDescription("");
            setDueDate("");
            setPriority(language === "ar" ? "متوسطة" : "Medium");
            setIsModalOpen(true);
          }}
          className="group relative flex items-center gap-3 bg-gradient-to-l from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 text-white px-8 py-4 rounded-2xl text-base font-black shadow-xl shadow-blue-900/40 transition-all duration-300 transform active:scale-95"
        >
          <Plus className="h-5 w-5" />
          {language === "ar" ? "إضافة مهمة جديدة" : "Add New Task"}
        </button>
      </div>

      <div className="bg-[#0B1121]/80 backdrop-blur-xl border border-slate-800/60 rounded-[2.5rem] overflow-hidden shadow-2xl">
        {/* Search and Filters */}
        <div className="p-8 border-b border-slate-800/60 flex flex-col md:flex-row items-center gap-6 bg-[#070B14]/40">
          <div className="relative flex-1 group w-full">
            <Search className={`absolute top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-blue-400 transition-colors ${isRtl ? "right-4" : "left-4"}`} />
            <input 
              type="text" 
              placeholder={language === "ar" ? "ابحث عن مهامك..." : "Search your tasks..."} 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full bg-[#030712] border border-slate-800/80 rounded-2xl py-4 text-sm font-semibold text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/10 transition-all placeholder:text-slate-600 ${isRtl ? "pr-12 pl-6" : "pl-12 pr-6"}`}
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-5 py-4 rounded-2xl bg-[#030712] border border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700 transition-all font-bold text-sm">
              <Filter className="h-4 w-4" />
              {language === "ar" ? "تصفية" : "Filter"}
            </button>
          </div>
        </div>

        {/* Custom Table Layout */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full border-collapse">
            <thead className="bg-[#070B14]/60">
              <tr>
                <th className={`px-10 py-6 text-xs font-black uppercase tracking-[0.2em] text-slate-500 ${isRtl ? "text-right" : "text-left"}`}>
                  {language === "ar" ? "المهمة" : "Task"}
                </th>
                <th className="px-6 py-6 text-xs font-black uppercase tracking-[0.2em] text-slate-500 text-center">
                  {language === "ar" ? "التاريخ" : "Date"}
                </th>
                <th className="px-6 py-6 text-xs font-black uppercase tracking-[0.2em] text-slate-500 text-center">
                  {language === "ar" ? "الحالة" : "Status"}
                </th>
                <th className="px-6 py-6 text-xs font-black uppercase tracking-[0.2em] text-slate-500 text-center">
                  {language === "ar" ? "الأولوية" : "Priority"}
                </th>
                <th className="px-10 py-6 text-xs font-black uppercase tracking-[0.2em] text-slate-500 text-center">
                  {language === "ar" ? "إجراءات" : "Actions"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {filteredTasks.length > 0 ? filteredTasks.map(task => (
                <tr key={task.id} className="group hover:bg-slate-800/20 transition-all duration-300">
                  <td className="px-10 py-8">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-3">
                        <div className={`h-2.5 w-2.5 rounded-full shrink-0 ${task.status === 'COMPLETED' ? 'bg-emerald-500' : 'bg-slate-700'}`} />
                        <span className={`text-lg font-black tracking-tight ${task.status === 'COMPLETED' ? 'text-slate-500 line-through' : 'text-slate-100 group-hover:text-blue-400'} transition-colors duration-300`}>
                          {task.title}
                        </span>
                      </div>
                      {task.description && (
                        <span className={`text-sm font-semibold text-slate-500 mt-2 line-clamp-1 ${isRtl ? "mr-5" : "ml-5"}`}>{task.description}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-8">
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-bold text-slate-400 flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 opacity-50" />
                        {new Date(task.dueDate).toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-8">
                    <div className="flex justify-center">
                      <span className={`flex items-center gap-2 text-[11px] font-black uppercase px-4 py-1.5 rounded-lg border ${task.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                        <CheckCircle2 className="h-3 w-3" />
                        {task.status === 'COMPLETED' ? (language === "ar" ? "مكتملة" : "Completed") : (language === "ar" ? "قيد التنفيذ" : "In Progress")}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-8">
                    <div className="flex justify-center">
                      <span className={`text-[11px] font-black uppercase px-4 py-1.5 rounded-lg border ${priorityColor(task.priority)}`}>
                        {priorityLabel(task.priority)}
                      </span>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex justify-center items-center gap-3 transition-opacity">
                      <button 
                        onClick={() => handleEdit(task)}
                        title={language === "ar" ? "تعديل" : "Edit"}
                        className="p-2.5 rounded-xl bg-slate-800/50 hover:bg-blue-600/20 hover:text-blue-400 text-slate-300 transition-all border border-slate-700/50 hover:border-blue-500/50"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(task.id)}
                        title={language === "ar" ? "حذف" : "Delete"}
                        className="p-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-all border border-red-500/20 hover:border-red-500/40"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleToggleStatus(task)}
                        title={task.status === 'COMPLETED' ? (language === "ar" ? "إعادة كمهمة نشطة" : "Re-activate") : (language === "ar" ? "إتِمام المهمة" : "Complete Task")}
                        className={`p-2.5 rounded-xl transition-all border ${task.status === 'COMPLETED' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20'}`}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="py-32 text-center">
                    <div className="flex flex-col items-center justify-center opacity-30">
                      <Search className="h-20 w-20 mb-6 text-slate-600" />
                      <p className="text-2xl font-black text-slate-400">
                        {language === "ar" ? "لا يوجد مهام مطابقة" : "No matching tasks found"}
                      </p>
                      <p className="text-sm font-bold text-slate-500 mt-2">
                        {language === "ar" ? "جرب البحث بكلمات مختلفة أو ابدأ بإضافة مهمة جديدة." : "Try searching for different keywords or add a new task."}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Premium Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center z-[100] animate-in fade-in duration-300 p-6">
          <div className="bg-[#0B1121] border border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-[2.5rem] w-full max-w-xl relative overflow-hidden animate-in slide-in-from-bottom-12 duration-500">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600" />
            
            <button 
              onClick={() => setIsModalOpen(false)}
              className={`absolute top-8 p-3 rounded-2xl bg-slate-800/50 text-slate-400 hover:text-white hover:bg-red-500 transition-all shadow-lg ${isRtl ? "left-8" : "right-8"}`}
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="p-12">
              <h2 className="text-3xl font-black text-white mb-2 leading-tight">
                {editingTask 
                  ? (language === "ar" ? "تعديل المهمة" : "Edit Task") 
                  : (language === "ar" ? "بدء مهمة جديدة" : "Start New Task")}
              </h2>
              <p className="text-slate-500 font-medium mb-12">
                {editingTask 
                  ? (language === "ar" ? "قم بتعديل تفاصيل المهمة الحالية." : "Modify the details of your current task.") 
                  : (language === "ar" ? "أضف تفاصيل المهمة لنقوم بتذكيرك بها عند اقتراب الموعد." : "Add details so we can remind you before the deadline.")}
              </p>
              
              <form onSubmit={handleCreateOrUpdate} className="space-y-8">
                <div className="space-y-3">
                  <label className={`text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ${isRtl ? "pr-2" : "pl-2"}`}>
                    {language === "ar" ? "عنوان المهمة" : "Task Title"}
                  </label>
                  <input 
                    required
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder={language === "ar" ? "ماذا تخطط للقيام به؟" : "What are you planning to do?"}
                    className="w-full bg-[#030712] border border-slate-800/80 rounded-2xl px-6 py-5 text-base font-bold text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700"
                  />
                </div>
                
                <div className="space-y-3">
                  <label className={`text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ${isRtl ? "pr-2" : "pl-2"}`}>
                    {language === "ar" ? "الوصف (اختياري)" : "Description (Optional)"}
                  </label>
                  <textarea 
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    rows={2}
                    placeholder={language === "ar" ? "يمكنك كتابة تفاصيل إضافية هنا..." : "You can type additional details here..."}
                    className="w-full bg-[#030712] border border-slate-800/80 rounded-2xl px-6 py-5 text-base font-bold text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 resize-none whitespace-pre-wrap"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className={`text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ${isRtl ? "pr-2" : "pl-2"}`}>
                      {language === "ar" ? "تاريخ الاستحقاق" : "Due Date"}
                    </label>
                    <input 
                      required
                      type="date"
                      value={dueDate}
                      onChange={e => setDueDate(e.target.value)}
                      className="w-full bg-[#030712] border border-slate-800/80 rounded-2xl px-6 py-5 text-base font-bold text-slate-100 focus:outline-none focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className={`text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ${isRtl ? "pr-2" : "pl-2"}`}>
                      {language === "ar" ? "الأولوية" : "Priority"}
                    </label>
                    <div className="relative">
                      <select 
                        value={priority}
                        onChange={e => setPriority(e.target.value)}
                        className={`w-full bg-[#030712] border border-slate-800/80 rounded-2xl px-6 py-5 text-base font-bold text-white focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer ${isRtl ? "text-right" : "text-left"}`}
                      >
                        {language === "ar" ? (
                          <>
                            <option>منخفضة</option>
                            <option>متوسطة</option>
                            <option>عالية</option>
                          </>
                        ) : (
                          <>
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                          </>
                        )}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    type="submit"
                    className="w-full relative py-6 rounded-2xl bg-gradient-to-l from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 text-white font-black text-xl shadow-2xl shadow-blue-900/40 transition-all transform active:scale-[0.98] outline-none"
                  >
                    {editingTask 
                      ? (language === "ar" ? "حفظ التغييرات" : "Save Changes") 
                      : (language === "ar" ? "تأكيد وإضافة المهمة" : "Confirm & Add Task")}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}