"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

const EMOJI_MAP: Record<string, string> = {
  // Food & Dining
  food: "🍔", dining: "🍽️", grocery: "🛒", groceries: "🛒", eat: "🍔", restaurant: "🍕",
  snack: "🍫", snacks: "🍫", coffee: "☕", cafe: "☕", tea: "🍵", drink: "🍻", drinks: "🍻", bar: "🍻", alcohol: "🍷", breakfast: "🥞", lunch: "🍱", dinner: "🍝", meat: "🥩", fruit: "🍎", veg: "🥦", vegetable: "🥦", fastfood: "🍟",

  // Transport
  transport: "🚗", car: "🚗", gas: "⛽", fuel: "⛽", flight: "✈️", travel: "✈️", bus: "🚌", train: "🚆", taxi: "🚕", uber: "🚕", commute: "🚉", ticket: "🎫", auto: "🛺", bike: "🚲", cycle: "🚲",

  // Housing & Utilities
  home: "🏠", rent: "🏠", mortgage: "🏠", house: "🏠", utilities: "⚡", electricity: "⚡", water: "💧", internet: "🌐", wifi: "🌐", phone: "📱", mobile: "📱", recharge: "📱", maintenance: "🔧", repair: "🔨", furniture: "🛋️", decor: "🪴",

  // Shopping & Fashion
  shopping: "🛍️", clothes: "👕", apparel: "👕", fashion: "👗", shoes: "👟", accessories: "💍", electronics: "💻", gadgets: "🎧",

  // Health & Medical
  health: "🏥", medical: "🏥", doctor: "🏥", pharmacy: "💊", medicine: "💊", gym: "🏋️", fitness: "💪", workout: "🏃", yoga: "🧘", therapy: "💆", clinic: "🩺",

  // Entertainment & Leisure
  entertainment: "🍿", movie: "🍿", movies: "🍿", game: "🎮", games: "🎮", gaming: "🎮", music: "🎵", fun: "🎡", concert: "🎫", subscription: "📺", netflix: "🎬",

  // Education
  education: "🎓", school: "🎒", book: "📚", books: "📚", class: "📖", tuition: "🎓", college: "🏫", course: "📝", learning: "🧠",

  // Personal Care & Beauty
  beauty: "💅", salon: "✂️", haircut: "✂️", cosmetics: "💄", makeup: "💄", spa: "🛀", grooming: "🪒",

  // Income & Financial
  salary: "💰", wage: "💰", paycheck: "🤑", income: "💵", freelance: "💻", business: "💼", trade: "📈", invest: "📈", investment: "📈", stock: "📈", crypto: "🪙", profit: "💸", bonus: "🎉", refund: "🔙", dividend: "📊",

  // Gifts & Charity
  gift: "🎁", gifts: "🎁", donate: "🤝", charity: "🤝", donation: "🤲", wedding: "💒", birthday: "🎂",

  // Pets
  pet: "🐾", pets: "🐾", dog: "🐕", cat: "🐈", vet: "🩺", petfood: "🦴",

  // Bills, Taxes, Insurance
  bill: "🧾", bills: "🧾", fee: "🧾", tax: "🏛️", insurance: "🛡️", loan: "💳", emi: "💳", credit: "💳", debt: "📉",

  // Other
  office: "🏢", work: "👨‍💻", miscellaneous: "📂", unknown: "❓", hobby: "🎨", sports: "⚽", sport: "⚽", parking: "🅿️", toll: "🛣️"
};

const getEmojiForCategory = (name: string): string => {
  const lower = name.toLowerCase();
  for (const [key, emoji] of Object.entries(EMOJI_MAP)) {
    // precise word matching
    if (new RegExp(`\\b${key}\\b`).test(lower)) return emoji;
  }
  for (const [key, emoji] of Object.entries(EMOJI_MAP)) {
    // partial matching fallback
    if (lower.includes(key)) return emoji;
  }
  return "";
};

export default function CategoryModal({
  open,
  onClose,
  onSave,
  editData,
}: any) {
  const emptyForm = {
    categoryId: 0,
    categoryName: "",
    logoPath: "",
    isExpense: true,
    isIncome: false,
    isActive: true,
    description: "",
    sequence: 1,
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editData) setForm(editData);
    else setForm(emptyForm);
  }, [editData]);

  const handleSubmit = async () => {
    // The parent controls the modal closing based on API success.
    await onSave({ ...form, modified: new Date().toISOString() });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-w-lg rounded-3xl bg-background/95 backdrop-blur-3xl border border-border shadow-2xl shadow-black/20 p-6 sm:p-8 relative">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 p-2 rounded-lg hover:bg-primary/10 text-zinc-500 hover:text-primary transition-colors"
              >
                <X size={18} />
              </button>

              <h2 className="text-xl font-semibold mb-6">
                {editData ? "Edit Category" : "Add Category"}
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Category Name</label>
                  <input
                    placeholder="e.g. Groceries"
                    value={form.categoryName}
                    onChange={(e) => {
                      const newName = e.target.value;
                      const suggested = getEmojiForCategory(newName);

                      setForm((prev) => {
                        let newLogo = prev.logoPath;
                        // Auto-fill emoji if empty or if the current logo was a previous auto-suggestion
                        if (!prev.logoPath || Object.values(EMOJI_MAP).includes(prev.logoPath)) {
                          if (suggested) newLogo = suggested;
                        }
                        return { ...prev, categoryName: newName, logoPath: newLogo };
                      });
                    }}
                    className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl px-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Icon (Emoji)</label>
                  <input
                    placeholder="🛒"
                    value={form.logoPath}
                    onChange={(e) =>
                      setForm({ ...form, logoPath: e.target.value })
                    }
                    className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl px-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Description (Optional)</label>
                  <textarea
                    placeholder="Monthly food and supplies..."
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl px-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm min-h-[100px] resize-y"
                  />
                </div>

                <div className="flex gap-6 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={form.isIncome}
                      onChange={(e) =>
                        setForm({ ...form, isIncome: e.target.checked })
                      }
                      className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600 dark:border-slate-600 dark:bg-slate-700 cursor-pointer"
                    />
                    <span className="text-sm font-medium text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Income Segment</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={form.isExpense}
                      onChange={(e) =>
                        setForm({ ...form, isExpense: e.target.checked })
                      }
                      className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600 dark:border-slate-600 dark:bg-slate-700 cursor-pointer"
                    />
                    <span className="text-sm font-medium text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Expense Segment</span>
                  </label>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98] mt-2"
                >
                  Save Category
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
