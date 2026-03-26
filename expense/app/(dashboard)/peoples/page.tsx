"use client";

import { Plus, Pencil, Trash2, Search, Mail, Phone, Hash } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PeopleModal from "@/components/ui/PeopleModal";

function getUserIdFromToken() {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id || payload.userId || payload.sub;
  } catch {
    return null;
  }
}

function Toast({ message, onClose }: { message: { type: "success" | "error"; text: string } | null; onClose: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      className={`fixed top-24 right-8 z-[999] flex items-center gap-4 px-5 py-4 rounded-2xl shadow-2xl border backdrop-blur-xl transition-all animate-slide-down min-w-[320px] ${message.type === "success"
        ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-200/60 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300"
        : "bg-red-50/80 dark:bg-red-950/40 border-red-200/60 dark:border-red-800/60 text-red-800 dark:text-red-300"
        }`}
    >
      <span className="text-sm font-semibold flex-1 tracking-tight">
        {message.text}
      </span>
      <button onClick={onClose} className="shrink-0 p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors ml-2">
        <span className="sr-only">Close</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
    </div>
  );
}

const gradients = [
  "from-blue-100 to-indigo-50",
  "from-violet-100 to-fuchsia-50",
  "from-emerald-100 to-teal-50",
  "from-rose-100 to-orange-50",
  "from-sky-100 to-cyan-50",
  "from-amber-100 to-yellow-50",
];

const avatars = ["👨‍💼", "👩‍💼", "🧑‍💻", "👩‍💻", "👨‍🎨", "👩‍🔬", "🕵️‍♂️", "🤵"];

export default function PeoplesPage() {
  const [search, setSearch] = useState("");
  const [peoples, setPeoples] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const userId = getUserIdFromToken();

  async function fetchPeoples() {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/peoples?page=1&limit=100&userId=${userId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!res.ok) throw new Error("Failed to fetch people");
      const data = await res.json();

      // Remap raw query keys to match DTO if necessary, but data.peoples has raw aliases like PeopleName
      const normalizedData = (data.data || []).map((p: any) => ({
        peopleId: p.peopleId,
        peopleCode: p.peopleCode,
        peopleName: p.peopleName,
        email: p.email,
        mobileNo: p.mobileNo,
        description: p.description,
        userId: p.userId,
        totalIncome: Number(p.totalIncome) || 0,
        totalExpense: Number(p.totalExpense) || 0,
      }));
      setPeoples(normalizedData);
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    }
  }

  useEffect(() => {
    fetchPeoples();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const filteredPeoples = peoples.filter((person) =>
    (person.peopleName || "").toLowerCase().includes(search.toLowerCase()) ||
    (person.email || "").toLowerCase().includes(search.toLowerCase())
  );

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this person?")) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/peoples/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!res.ok) throw new Error("Failed to delete person");
      setPeoples(peoples.filter((p) => p.peopleId !== id));
      setMessage({ type: "success", text: "Person deleted successfully" });
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    }
  }

  async function handleSave(formData: any) {
    try {
      const isEdit = !!editData && editData.peopleId;
      const url = isEdit
        ? `${process.env.NEXT_PUBLIC_BASE_URL}/peoples/${editData.peopleId}`
        : `${process.env.NEXT_PUBLIC_BASE_URL}/peoples`;
      const method = isEdit ? "PATCH" : "POST";

      const payload = {
        peopleCode: formData.peopleCode,
        password: formData.password || "password123", // default password if missing
        peopleName: formData.peopleName,
        email: formData.email,
        mobileNo: formData.mobileNo,
        description: formData.description,
        isActive: formData.isActive ?? true,
        userId: userId,
      };

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        if (Array.isArray(data.message)) {
          throw new Error(data.message[0]);
        }
        throw new Error(data.message || "Failed to save person");
      }

      setMessage({ type: "success", text: isEdit ? "Person updated successfully" : "Person added successfully" });
      setModalOpen(false);
      fetchPeoples();
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    }
  }

  return (
    <div className="space-y-6 relative animate-slide-down">
      <Toast message={message} onClose={() => setMessage(null)} />

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            People & Contacts
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Manage employees, contractors, and contact lists.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="relative w-72 group hidden sm:block">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search people..."
              className="w-full rounded-2xl border border-border bg-surface pl-10 pr-4 py-2.5 text-sm shadow-sm hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-foreground"
            />
          </div>

          <button
            onClick={() => {
              setEditData(null);
              setModalOpen(true);
            }}
            className="flex items-center gap-2 rounded-2xl bg-primary hover:bg-primary/90 text-white px-5 py-2.5 font-medium shadow-sm hover:-translate-y-0.5 transition-all active:scale-95"
          >
            <Plus size={18} />
            <span>Add Person</span>
          </button>
        </div>

        {/* Mobile Search */}
        <div className="relative w-full group sm:hidden">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search people..."
            className="w-full rounded-2xl border border-border bg-surface pl-10 pr-4 py-2.5 text-sm shadow-sm hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-foreground"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPeoples.map((person, i) => (
          <motion.div
            key={person.peopleId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl p-5 bg-surface border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all relative group"
          >
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => { e.stopPropagation(); setEditData(person); setModalOpen(true); }}
                className="p-1.5 rounded-xl text-zinc-400 hover:text-primary hover:bg-primary/10 transition-colors shadow-sm"
              >
                <Pencil size={15} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleDelete(person.peopleId); }}
                className="p-1.5 rounded-xl text-zinc-400 hover:text-red-600 hover:bg-red-500/10 transition-colors shadow-sm"
              >
                <Trash2 size={15} />
              </button>
            </div>

            <div className="flex flex-col items-center text-center mt-2 mb-4">
              <div className="h-16 w-16 mb-4 rounded-full bg-background border border-border flex items-center justify-center text-3xl shadow-sm">
                {avatars[i % avatars.length]}
              </div>
              <h2 className="font-bold text-lg text-foreground tracking-tight">{person.peopleName}</h2>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-background border border-border text-zinc-500 mt-1.5">
                <Hash size={12} />
                {person.peopleCode}
              </div>
            </div>

            <div className="space-y-2 mt-5 p-3 rounded-2xl bg-background border border-border backdrop-blur-md">
              <div className="flex items-center gap-2.5 text-sm text-zinc-500 truncate">
                <Mail size={14} className="text-primary shrink-0" />
                <span className="truncate">{person.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-zinc-500 truncate">
                <Phone size={14} className="text-emerald-500 shrink-0" />
                <span className="truncate">{person.mobileNo || "No number"}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="flex flex-col items-center p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20">
                <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-600 mb-0.5">Income</span>
                <span className="text-sm font-semibold text-emerald-600">
                  ₹{person.totalIncome.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20">
                <span className="text-[10px] font-bold tracking-wider uppercase text-red-600 mb-0.5">Expense</span>
                <span className="text-sm font-semibold text-red-600">
                  ₹{person.totalExpense.toLocaleString()}
                </span>
              </div>
            </div>

            {person.description && (
              <p className="mt-4 text-xs font-medium text-zinc-500 text-center line-clamp-2 px-2">
                {person.description}
              </p>
            )}

          </motion.div>
        ))}
        {filteredPeoples.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-500 dark:text-slate-400 bg-white/40 dark:bg-black/10 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            No contacts found. Add one to get started!
          </div>
        )}
      </div>

      {/* Modal */}
      <PeopleModal
        open={modalOpen}
        editData={editData}
        nextCode={`EMP-${String(peoples.reduce((max, p) => {
          const match = p.peopleCode?.match(/EMP-(\d+)/);
          if (match) {
            const num = parseInt(match[1]);
            return num > max ? num : max;
          }
          return max;
        }, 0) + 1).padStart(3, '0')}`}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
