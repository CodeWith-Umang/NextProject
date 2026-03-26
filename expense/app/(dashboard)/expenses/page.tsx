"use client";

import { Download, Plus, Pencil, Trash2, Receipt, IndianRupee } from "lucide-react";
import { useState, useEffect } from "react";
import ExpenseModal from "@/components/ui/ExpenseModal";
import Pagination from "@/components/ui/Pagination";
import { motion, AnimatePresence } from "framer-motion";

function getUserIdFromToken() {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id || payload.userId || null;
  } catch {
    return null;
  }
}

function Toast({ message, onClose }: any) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`fixed top-24 right-8 z-[100] px-6 py-3 rounded-2xl shadow-xl border backdrop-blur-md ${message.type === "success"
        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600"
        : "bg-red-500/10 border-red-500/20 text-red-600"
        }`}
    >
      <p className="text-sm font-medium">{message.text}</p>
    </motion.div>
  );
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const limit = 10;

  // Dropdown Data
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [people, setPeople] = useState([]);
  const [projects, setProjects] = useState([]);

  const userId = getUserIdFromToken();

  const fetchDropdownData = async () => {
    const headers = { Authorization: `Bearer ${localStorage.getItem("token")}` };
    try {
      const [catRes, subRes, peopleRes, projRes] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/categories?isExpense=true&userId=${userId}`, { headers }),
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/subcategories?userId=${userId}`, { headers }),
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/peoples?userId=${userId}`, { headers }),
        fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/projects?userId=${userId}`, { headers }),
      ]);

      const [catData, subData, peopleData, projData] = await Promise.all([
        catRes.json(), subRes.json(), peopleRes.json(), projRes.json()
      ]);
      console.log(peopleData)

      setCategories(Array.isArray(catData.data) ? catData.data : (Array.isArray(catData) ? catData : []));
      setSubCategories(Array.isArray(subData.data) ? subData.data : (Array.isArray(subData) ? subData : []));
      setPeople(Array.isArray(peopleData.data) ? peopleData.data : (Array.isArray(peopleData) ? peopleData : []));
      setProjects(Array.isArray(projData.data) ? projData.data : (Array.isArray(projData) ? projData : []));
    } catch (error) {
      console.error("Error fetching dropdown data:", error);
    }
  };

  const fetchExpenses = async (page = 1) => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/expense?userId=${userId}&page=${page}&limit=${limit}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();
      setExpenses(data.data || []);
      setTotalItems(data.total || 0);
      setCurrentPage(page);
    } catch (error) {
      setToast({ type: "error", text: "Failed to fetch expenses" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchExpenses();
      fetchDropdownData();
    }
  }, [userId]);

  const totalExpense = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const saveExpense = async (data: any, file: File | null) => {
    const url = editData
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/expense/${editData.expenseId}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/expense`;

    const method = editData ? "PUT" : "POST";
    const formData = new FormData();

    const excludedKeys = ["userId", "category", "subCategory", "people", "project", "created", "modified", "expenseId"];
    Object.keys(data).forEach(key => {
      if (!excludedKeys.includes(key) && data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });

    formData.append("userId", String(userId));
    if (file) formData.append("file", file);

    try {
      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });

      if (res.ok) {
        setToast({ type: "success", text: `Expense ${editData ? "updated" : "added"} successfully` });
        setOpen(false);
        fetchExpenses(currentPage);
      } else {
        const err = await res.json();
        setToast({ type: "error", text: err.message || "Something went wrong" });
      }
    } catch (error) {
      setToast({ type: "error", text: "Failed to save expense" });
    }
  };

  const deleteExpense = async (id: number) => {
    if (!confirm("Are you sure you want to delete this expense?")) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/expense/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (res.ok) {
        setToast({ type: "success", text: "Expense deleted successfully" });
        fetchExpenses(currentPage);
      }
    } catch (error) {
      setToast({ type: "error", text: "Failed to delete expense" });
    }
  };

  const exportToCSV = () => {
    if (expenses.length === 0) {
      setToast({ type: "error", text: "No data to export" });
      return;
    }

    const headers = ["Date", "Category", "Details", "Description", "Project", "People", "Amount"];
    const rows = expenses.map(e => [
      new Date(e.expenseDate).toLocaleDateString("en-GB"),
      e.category?.categoryName || "N/A",
      e.expenseDetail,
      e.description,
      e.project?.projectName || "N/A",
      e.people?.peopleName || "N/A",
      e.amount
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.map(val => `"${val}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `expenses_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2 tracking-tight">
            <Receipt className="text-red-500" /> Expenses
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Track and manage your expenses
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground hover:bg-surface-hover shadow-sm transition"
          >
            <Download size={16} /> Export
          </button>

          <button
            onClick={() => {
              setEditData(null);
              setOpen(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-sm font-medium shadow-sm transition active:scale-95"
          >
            <Plus size={16} /> Add Expense
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-border bg-surface p-6 shadow-sm hover:shadow-md transition"
        >
          <p className="text-sm font-medium text-zinc-500 mb-1">Total Expense</p>
          <h2 className="text-3xl font-bold text-red-600 tracking-tight">
            ₹ {totalExpense.toLocaleString("en-IN")}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-border bg-surface p-6 shadow-sm hover:shadow-md transition"
        >
          <p className="text-sm font-medium text-zinc-500 mb-1">Transactions</p>
          <h2 className="text-3xl font-bold text-foreground tracking-tight">
            {expenses.length}
          </h2>
        </motion.div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface border-b border-border text-zinc-500">
              <tr>
                <th className="px-5 py-4 text-left font-semibold text-xs uppercase tracking-wider">Date</th>
                <th className="px-5 py-4 text-left font-semibold text-xs uppercase tracking-wider">Details</th>
                <th className="px-5 py-4 text-left font-semibold text-xs uppercase tracking-wider">Category</th>
                <th className="px-5 py-4 text-left font-semibold text-xs uppercase tracking-wider">Project / Person</th>
                <th className="px-5 py-4 text-right font-semibold text-xs uppercase tracking-wider">Amount</th>
                <th className="px-5 py-4 text-center font-semibold text-xs uppercase tracking-wider">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {loading ? (
                Array(5).fill(0).map((_, idx) => (
                  <tr key={idx} className="animate-pulse">
                    <td colSpan={6} className="px-5 py-6 bg-surface-hover" />
                  </tr>
                ))
              ) : expenses.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-20 text-center text-zinc-500">
                    No expense records found.
                  </td>
                </tr>
              ) : expenses.map((e) => (
                <tr key={e.expenseId} className="hover:bg-surface-hover transition-colors group">
                  <td className="px-5 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-foreground">
                        {new Date(e.expenseDate).toLocaleDateString("en-GB", { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                      <span className="text-[10px] text-zinc-400">
                        {new Date(e.expenseDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-foreground max-w-[200px] truncate">{e.expenseDetail}</p>
                    <p className="text-xs text-zinc-500 truncate max-w-[200px]">{e.description}</p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 rounded-md bg-red-50 dark:bg-red-500/10 text-red-600 border border-red-100 dark:border-red-500/20 text-[11px] font-medium">
                        {e.category?.categoryName || "Uncategorized"}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-medium text-foreground">
                        {e.project?.projectName || "No Project"}
                      </span>
                      <span className="text-[10px] text-zinc-500">
                        {e.people?.peopleName || "No Person"}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="text-base font-bold text-red-600">
                      - ₹ {Number(e.amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-center items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => {
                          setEditData(e);
                          setOpen(true);
                        }}
                        className="p-2 text-zinc-400 hover:text-primary hover:bg-primary/10 rounded-lg transition"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={() => deleteExpense(e.expenseId)}
                        className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-500/10 rounded-lg transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalItems={totalItems}
        limit={limit}
        onPageChange={(page) => fetchExpenses(page)}
      />

      {/* Modal */}
      <ExpenseModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={saveExpense}
        editData={editData}
        categories={categories}
        subCategories={subCategories}
        people={people}
        projects={projects}
      />
    </div>
  );
}

