"use client";

import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SubCategoryModal from "@/components/ui/SubCategoryModal";
import CustomSelect from "@/components/ui/CustomSelect";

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
  "from-indigo-100 to-indigo-50",
  "from-emerald-100 to-emerald-50",
  "from-amber-100 to-amber-50",
  "from-cyan-100 to-cyan-50",
  "from-fuchsia-100 to-fuchsia-50",
  "from-rose-100 to-rose-50",
  "from-blue-100 to-blue-50",
  "from-teal-100 to-teal-50",
];

export default function SubCategoriesPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const [categories, setCategories] = useState<any[]>([]);
  const [subCategories, setSubCategories] = useState<any[]>([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);

  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const userId = getUserIdFromToken();

  async function fetchData() {
    try {
      // Fetch Categories for dropdown and mapping
      const catRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/categories?page=1&limit=100&userId=${userId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!catRes.ok) throw new Error("Failed to fetch categories");
      const catData = await catRes.json();
      setCategories(catData.data || []);

      // Fetch SubCategories
      const subRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/subcategories?page=1&limit=100&userId=${userId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!subRes.ok) throw new Error("Failed to fetch subcategories");
      const subData = await subRes.json();
      setSubCategories(subData.data || []);
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    }
  }

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const filteredSubCategories = subCategories.filter((sub) => {
    const matchSearch = (sub.subCategoryName || "").toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory ? sub.categoryId === selectedCategory : true;
    return matchSearch && matchCategory;
  });

  function getCategoryName(categoryId: number) {
    const cat = categories.find(c => c.categoryId === categoryId);
    return cat ? cat.categoryName : 'Unknown';
  }

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this subcategory?")) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/subcategories/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!res.ok) throw new Error("Failed to delete subcategory");
      setSubCategories(subCategories.filter((s) => s.subCategoryId !== id));
      setMessage({ type: "success", text: "Subcategory deleted successfully" });
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    }
  }

  async function handleSave(formData: any) {
    try {
      const isEdit = !!editData && editData.subCategoryId;
      const url = isEdit
        ? `${process.env.NEXT_PUBLIC_BASE_URL}/subcategories/${editData.subCategoryId}`
        : `${process.env.NEXT_PUBLIC_BASE_URL}/subcategories`;
      const method = isEdit ? "PATCH" : "POST";

      const payload = {
        categoryId: formData.categoryId,
        subCategoryName: formData.subCategoryName,
        logoPath: formData.logoPath,
        description: formData.description,
        isExpense: formData.isExpense,
        isIncome: formData.isIncome,
        isActive: formData.isActive ?? true,
        sequence: String(formData.sequence || "1"),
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
      if (!res.ok) throw new Error(data.message || "Failed to save subcategory");

      setMessage({ type: "success", text: isEdit ? "Subcategory updated successfully" : "Subcategory added successfully" });
      setModalOpen(false);
      fetchData();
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
            Sub Categories
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Manage subcategories for better organization.
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => {
              setEditData(null);
              setModalOpen(true);
            }}
            className="flex items-center gap-2 rounded-2xl bg-primary hover:bg-primary/90 text-white px-5 py-2.5 font-medium shadow-sm hover:-translate-y-0.5 transition-all active:scale-95"
          >
            <Plus size={18} />
            <span>Add Sub Category</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative w-full sm:w-72 group">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subcategory..."
            className="w-full rounded-2xl border border-border bg-surface pl-10 pr-4 py-2.5 text-sm shadow-sm hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-foreground"
          />
        </div>

        <CustomSelect
          value={selectedCategory ?? ""}
          onChange={(val) => setSelectedCategory(val ? Number(val) : null)}
          options={[
            { label: "All Categories", value: "" },
            ...categories.map((c) => ({
              label: c.categoryName,
              value: c.categoryId,
            })),
          ]}
          className="w-full sm:w-64"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {filteredSubCategories.map((sub, i) => (
          <motion.div
            key={sub.subCategoryId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl p-5 bg-surface border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
          >
            <div className="flex justify-between">
              <div className="h-12 w-12 rounded-2xl bg-background border border-border flex items-center justify-center text-2xl shadow-sm">
                {sub.logoPath || "📁"}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditData(sub);
                    setModalOpen(true);
                  }}
                  className="p-1.5 rounded-xl text-zinc-400 hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <Pencil size={18} />
                </button>
                <button
                  onClick={() => handleDelete(sub.subCategoryId)}
                  className="p-1.5 rounded-xl text-zinc-400 hover:text-red-600 hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <h2 className="mt-4 font-semibold text-lg text-foreground tracking-tight">{sub.subCategoryName}</h2>
            <p className="text-sm font-medium text-zinc-500 mt-0.5">
              in {getCategoryName(sub.categoryId)}
            </p>

            <div className="flex gap-2 mt-3">
              {sub.isIncome && (
                <span className="text-xs px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 border border-emerald-100 dark:border-emerald-500/20 font-medium">
                  Income
                </span>
              )}
              {sub.isExpense && (
                <span className="text-xs px-2 py-1 rounded-md bg-red-50 dark:bg-red-500/10 text-red-600 border border-red-100 dark:border-red-500/20 font-medium">
                  Expense
                </span>
              )}
            </div>
          </motion.div>
        ))}
        {filteredSubCategories.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500 dark:text-slate-400 bg-white/40 dark:bg-black/10 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            No subcategories found.
          </div>
        )}
      </div>

      {/* Modal */}
      <SubCategoryModal
        open={modalOpen}
        editData={editData}
        categories={categories}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
