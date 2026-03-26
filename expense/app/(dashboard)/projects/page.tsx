"use client";

import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Calendar,
  Folder,
  FileText,
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ProjectModal from "@/components/ui/ProjectModal";

function getUserIdFromToken() {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    console.log(payload.id);
    return payload.id;
  } catch {
    return null;
  }
}

function Toast({
  message,
  onClose,
}: {
  message: { type: "success" | "error"; text: string } | null;
  onClose: () => void;
}) {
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
      <button
        onClick={onClose}
        className="shrink-0 p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors ml-2"
      >
        <span className="sr-only">Close</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  );
}

const gradients = [
  "from-indigo-100 to-purple-50",
  "from-cyan-100 to-blue-50",
  "from-emerald-100 to-teal-50",
  "from-orange-100 to-amber-50",
  "from-rose-100 to-pink-50",
  "from-fuchsia-100 to-violet-50",
];

const icons = ["🚀", "🎯", "💻", "✨", "📊", "💡", "🎨", "📱"];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [projects, setProjects] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const userId = getUserIdFromToken();

  console.log(`User Id is: ${userId}`)

  async function fetchProjects() {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/projects?page=1&limit=10&userId=${userId}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        },
      );
      if (!res.ok) throw new Error("Failed to fetch projects");
      const data = await res.json();

      const normalizedData = (data.data || []).map((p: any) => ({
        projectId: p.projectId,
        projectName: p.projectName,
        projectLogo: p.projectLogo,
        projectStartDate: p.projectStartDate,
        projectEndDate: p.projectEndDate,
        projectDetail: p.projectDetail,
        description: p.description,
        userId: p.userId,
        isActive: p.isActive,
        totalIncome: Number(p.totalIncome) || 0,
        totalExpense: Number(p.totalExpense) || 0,
      }));
      setProjects(normalizedData);
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    }
  }

  useEffect(() => {
    fetchProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const filteredProjects = projects.filter(
    (project) =>
      (project.projectName || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (project.projectDetail || "")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/projects/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        },
      );
      if (!res.ok) throw new Error("Failed to delete project");
      setProjects(projects.filter((p) => p.projectId !== id));
      setMessage({ type: "success", text: "Project deleted successfully" });
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    }
  }

  async function handleSave(formData: any, file?: File) {
    try {
      const isEdit = !!editData && editData.projectId;
      const url = isEdit
        ? `${process.env.NEXT_PUBLIC_BASE_URL}/projects/${editData.projectId}`
        : `${process.env.NEXT_PUBLIC_BASE_URL}/projects`;
      const method = isEdit ? "PATCH" : "POST";

      const payload = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== undefined && formData[key] !== null) {
          payload.append(key, String(formData[key]));
        }
      });
      payload.append("userId", String(userId));

      if (file) {
        payload.append("file", file);
      }

      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: payload,
      });

      const data = await res.json();
      if (!res.ok) {
        if (Array.isArray(data.message)) {
          throw new Error(data.message[0]);
        }
        throw new Error(data.message || "Failed to save project");
      }

      setMessage({
        type: "success",
        text: isEdit
          ? "Project updated successfully"
          : "Project auto-created successfully",
      });
      setModalOpen(false);
      fetchProjects();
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
            Projects
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Organize, track, and analyze your financial projects.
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
              placeholder="Search projects..."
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
            <span>Add Project</span>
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
            placeholder="Search projects..."
            className="w-full rounded-2xl border border-border bg-surface pl-10 pr-4 py-2.5 text-sm shadow-sm hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-foreground"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProjects.map((project, i) => (
          <motion.div
            key={project.projectId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl p-5 bg-surface border border-border shadow-sm hover:shadow-md hover:border-primary/30 transition-all relative group"
          >
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditData(project);
                  setModalOpen(true);
                }}
                className="p-1.5 rounded-xl text-zinc-400 hover:text-primary hover:bg-primary/10 transition-colors shadow-sm"
              >
                <Pencil size={15} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(project.projectId);
                }}
                className="p-1.5 rounded-xl text-zinc-400 hover:text-red-600 hover:bg-red-500/10 transition-colors shadow-sm"
              >
                <Trash2 size={15} />
              </button>
            </div>

            <div className="flex flex-col items-center text-center mt-2 mb-4">
              <div className="h-16 w-16 mb-4 rounded-full bg-background border border-border flex items-center justify-center text-3xl shadow-sm">
                {project.projectLogo &&
                  project.projectLogo.startsWith("http") ? (
                  <img
                    src={project.projectLogo}
                    alt=""
                    className="h-full w-full object-cover rounded-full"
                  />
                ) : (
                  icons[i % icons.length]
                )}
              </div>
              <h2 className="font-bold text-lg text-foreground px-2 line-clamp-1">
                {project.projectName}
              </h2>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-background border border-border text-zinc-500 mt-1.5">
                <Folder size={12} />
                {project.projectDetail || "No category"}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="flex flex-col items-center p-2 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20">
                <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-600 mb-0.5">
                  Income
                </span>
                <span className="text-sm font-semibold text-emerald-600">
                  ₹{project.totalIncome.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20">
                <span className="text-[10px] font-bold tracking-wider uppercase text-red-600 mb-0.5">
                  Expense
                </span>
                <span className="text-sm font-semibold text-red-600">
                  ₹{project.totalExpense.toLocaleString()}
                </span>
              </div>
            </div>

            {project.projectStartDate && (
              <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-zinc-500 bg-background py-1.5 rounded-lg border border-border">
                <Calendar size={13} />
                <span>
                  {new Date(project.projectStartDate).toLocaleDateString()}
                  {project.projectEndDate
                    ? ` - ${new Date(project.projectEndDate).toLocaleDateString()}`
                    : " (Ongoing)"}
                </span>
              </div>
            )}

            {project.description && (
              <p className="mt-3 text-xs font-medium text-zinc-500 text-center line-clamp-2 px-2">
                {project.description}
              </p>
            )}
          </motion.div>
        ))}
        {filteredProjects.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-500 dark:text-slate-400 bg-white/40 dark:bg-black/10 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            No projects found. Add one to get started!
          </div>
        )}
      </div>

      {/* Modal */}
      <ProjectModal
        open={modalOpen}
        editData={editData}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
