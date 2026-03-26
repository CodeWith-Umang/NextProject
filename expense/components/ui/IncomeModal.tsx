"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, Calendar, FileText, IndianRupee, User, Folder, Tag } from "lucide-react";
import { useEffect, useState, useCallback, useRef } from "react";
import SearchableSelect from "./SearchableSelect";

export default function IncomeModal({
  open,
  onClose,
  onSave,
  editData,
  categories = [],
  subCategories = [],
  people = [],
  projects = [],
}: any) {
  const emptyForm = {
    incomeId: 0,
    incomeDate: new Date().toISOString().split("T")[0],
    categoryId: 0,
    subCategoryId: 0,
    peopleId: 0,
    projectId: 0,
    amount: "",
    incomeDetail: "",
    description: "",
    userId: 0,
  };

  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editData) {
      setForm({
        ...editData,
        incomeDate: editData.incomeDate ? new Date(editData.incomeDate).toISOString().split("T")[0] : "",
        amount: String(editData.amount),
      });
      if (editData.attachmentPath) {
        setPreviewUrl(`${process.env.NEXT_PUBLIC_BASE_URL}/uploads/incomes/${editData.attachmentPath}`);
      } else {
        setPreviewUrl(null);
      }
    } else {
      setForm(emptyForm);
      setFile(null);
      setPreviewUrl(null);
    }
  }, [editData]);

  const handleFile = (selectedFile: File) => {
    if (selectedFile) {
      setFile(selectedFile);
      if (selectedFile.type.startsWith('image/')) {
        setPreviewUrl(URL.createObjectURL(selectedFile));
      } else {
        setPreviewUrl(null);
      }
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleSubmit = async () => {
    // Validation
    if (!form.amount || Number(form.amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    if (!form.categoryId || form.categoryId === 0) {
      alert("Please select a category");
      return;
    }
    if (!form.subCategoryId || form.subCategoryId === 0) {
      alert("Please select a sub-category");
      return;
    }
    if (!form.peopleId || form.peopleId === 0) {
      alert("Please select a person");
      return;
    }
    if (!form.projectId || form.projectId === 0) {
      alert("Please select a project");
      return;
    }
    if (!form.incomeDetail.trim()) {
      alert("Please enter income detail/subject");
      return;
    }

    const payload = {
      ...form,
      amount: Number(form.amount),
      categoryId: Number(form.categoryId),
      subCategoryId: Number(form.subCategoryId),
      peopleId: Number(form.peopleId),
      projectId: Number(form.projectId),
    };
    if (!editData) delete (payload as any).incomeId;
    await onSave(payload, file);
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
            <div className="w-full max-w-2xl rounded-3xl bg-background/95 backdrop-blur-3xl border border-border shadow-2xl shadow-black/20 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 p-2 rounded-lg hover:bg-primary/10 text-zinc-500 hover:text-primary transition-colors transition-colors"
              >
                <X size={18} />
              </button>

              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="text-emerald-500" size={24} />
                {editData ? "Edit Income" : "Add Income"}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Amount */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Amount</label>
                  <div className="relative">
                    <IndianRupee size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="number"
                      placeholder="0.00"
                      value={form.amount}
                      onChange={(e) => setForm({ ...form, amount: e.target.value })}
                      className="w-full border border-border hover:border-emerald-500/50 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 rounded-xl pl-10 pr-4 py-3 bg-background outline-none transition-all text-foreground shadow-sm text-lg font-semibold"
                    />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Date</label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="date"
                      value={form.incomeDate}
                      onChange={(e) => setForm({ ...form, incomeDate: e.target.value })}
                      className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                    />
                  </div>
                </div>

                {/* Category */}
                <div>
                  <SearchableSelect
                    label="Category"
                    placeholder="Select Category"
                    icon={<Tag size={16} />}
                    value={form.categoryId}
                    onChange={(val) => setForm({ ...form, categoryId: Number(val), subCategoryId: 0 })}
                    options={categories.map((c: any) => ({ id: c.categoryId, name: c.categoryName }))}
                  />
                </div>

                {/* SubCategory */}
                <div>
                  <SearchableSelect
                    label="Sub Category"
                    placeholder="Select Sub Category"
                    icon={<Tag size={16} />}
                    value={form.subCategoryId}
                    onChange={(val) => setForm({ ...form, subCategoryId: Number(val) })}
                    disabled={!form.categoryId}
                    options={(Array.isArray(subCategories) ? subCategories : [])
                      .filter((s: any) => s.categoryId === Number(form.categoryId))
                      .map((s: any) => ({ id: s.subCategoryId, name: s.subCategoryName }))}
                  />
                </div>

                {/* People */}
                <div>
                  <SearchableSelect
                    label="People"
                    placeholder="Select Person"
                    icon={<User size={16} />}
                    value={form.peopleId}
                    onChange={(val) => setForm({ ...form, peopleId: Number(val) })}
                    options={people.map((p: any) => ({ id: p.peopleId, name: p.peopleName }))}
                  />
                </div>

                {/* Project */}
                <div className="sm:col-span-2">
                  <SearchableSelect
                    label="Project"
                    placeholder="Select Project"
                    icon={<Folder size={16} />}
                    value={form.projectId}
                    onChange={(val) => setForm({ ...form, projectId: Number(val) })}
                    options={projects.map((p: any) => ({ id: p.projectId, name: p.projectName }))}
                  />
                </div>

                {/* Income Detail */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Income Detail / Subject</label>
                  <div className="relative">
                    <FileText size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      placeholder="e.g. Freelance Gig"
                      value={form.incomeDetail}
                      onChange={(e) => setForm({ ...form, incomeDetail: e.target.value })}
                      className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Description</label>
                  <textarea
                    placeholder="Add additional notes..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl px-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm min-h-[80px] resize-y"
                  />
                </div>

                {/* Attachment */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Attachment</label>
                  <div
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`w-full border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${isDragging
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50 bg-background hover:bg-primary/5"
                      }`}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                      className="hidden"
                    />
                    {previewUrl ? (
                      <div className="flex flex-col items-center gap-2">
                        {file?.type.startsWith('image/') || previewUrl.includes('uploads') ? (
                          <img src={previewUrl} alt="Preview" className="h-20 w-20 object-cover rounded-lg shadow-sm border" />
                        ) : (
                          <FileText size={40} className="text-emerald-500" />
                        )}
                        <p className="text-xs text-emerald-600 font-medium">Click to change attachment</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-zinc-500">
                        <FileText size={24} className="mb-1" />
                        <p className="text-sm font-medium">Click or drag to upload file</p>
                        <p className="text-[10px] opacity-60">PDF, JPG, PNG (max. 5MB)</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <div className="sm:col-span-2 mt-2">
                  <button
                    onClick={handleSubmit}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-xl shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98]"
                  >
                    {editData ? "Update Income" : "Save Income"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

