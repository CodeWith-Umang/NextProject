"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Folder, Calendar, FileText, Image as ImageIcon, UploadCloud } from "lucide-react";
import { useEffect, useState, useCallback, useRef } from "react";

export default function ProjectModal({
    open,
    onClose,
    onSave,
    editData,
}: any) {
    const emptyForm = {
        projectId: 0,
        projectName: "",
        projectLogo: "",
        projectStartDate: new Date().toISOString().split('T')[0],
        projectEndDate: "",
        projectDetail: "",
        description: "",
        isActive: true,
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
                projectStartDate: editData.projectStartDate ? new Date(editData.projectStartDate).toISOString().split('T')[0] : "",
                projectEndDate: editData.projectEndDate ? new Date(editData.projectEndDate).toISOString().split('T')[0] : "",
            });
            // Construct full preview URL if an existing attachment exists
            if (editData.projectLogo && !editData.projectLogo.startsWith("http")) {
                setPreviewUrl(`${process.env.NEXT_PUBLIC_BASE_URL}/uploads/projects/${editData.projectLogo}`);
            } else if (editData.projectLogo) {
                setPreviewUrl(editData.projectLogo);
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
        if (selectedFile && selectedFile.type.startsWith('image/')) {
            setFile(selectedFile);
            setPreviewUrl(URL.createObjectURL(selectedFile));
        }
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    }, []);

    const handlePaste = useCallback((e: React.ClipboardEvent) => {
        const items = e.clipboardData.items;
        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf("image") !== -1) {
                const blob = items[i].getAsFile();
                if (blob) handleFile(blob);
                break;
            }
        }
    }, []);

    const handleSubmit = async () => {
        const payload = { ...form };
        if (!payload.projectEndDate) delete (payload as any).projectEndDate;
        if (!editData) delete (payload as any).projectId;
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
                        <div className="w-full max-w-xl rounded-3xl bg-background/95 backdrop-blur-3xl border border-border shadow-2xl shadow-black/20 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 p-2 rounded-lg hover:bg-primary/10 text-zinc-500 hover:text-primary transition-colors"
                            >
                                <X size={18} />
                            </button>

                            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                                <Folder className="text-indigo-500" size={24} />
                                {editData ? "Edit Project" : "Add Project"}
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Project Name</label>
                                    <div className="relative">
                                        <Folder size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            placeholder="e.g. Website Overhaul"
                                            value={form.projectName}
                                            onChange={(e) => setForm({ ...form, projectName: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Project Logo</label>
                                    <div
                                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                        onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
                                        onDrop={handleDrop}
                                        onPaste={handlePaste}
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
                                            accept="image/*"
                                            className="hidden"
                                        />

                                        {previewUrl ? (
                                            <div className="flex flex-col items-center gap-3">
                                                <div className="relative w-20 h-20 rounded-full overflow-hidden shadow-md border-2 border-white dark:border-slate-800">
                                                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                                                </div>
                                                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium font-medium">Click or drag to change image</p>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center gap-2 text-zinc-500">
                                                <div className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-sm mb-1">
                                                    <UploadCloud size={24} className="text-indigo-500" />
                                                </div>
                                                <p className="font-medium text-sm text-foreground">Click to upload or drag and drop</p>
                                                <p className="text-xs opacity-75">SVG, PNG, JPG or GIF (max. 5MB) - You can also Paste.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Start Date</label>
                                    <div className="relative">
                                        <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="date"
                                            value={form.projectStartDate}
                                            onChange={(e) => setForm({ ...form, projectStartDate: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">End Date (Optional)</label>
                                    <div className="relative">
                                        <Calendar size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="date"
                                            value={form.projectEndDate}
                                            onChange={(e) => setForm({ ...form, projectEndDate: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Project Subject / Detail</label>
                                    <div className="relative">
                                        <FileText size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                                        <input
                                            placeholder="High-level subject line"
                                            value={form.projectDetail}
                                            onChange={(e) => setForm({ ...form, projectDetail: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Full Description</label>
                                    <div className="relative">
                                        <FileText size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                                        <textarea
                                            placeholder="Detailed breakdown of the project goals..."
                                            value={form.description}
                                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm min-h-[100px] resize-y"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2 flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                                    <div>
                                        <p className="text-sm font-medium text-foreground">Project Status</p>
                                        <p className="text-xs text-zinc-500">Is this project currently active?</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={form.isActive}
                                            onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                                        />
                                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-indigo-600"></div>
                                    </label>
                                </div>

                                <div className="sm:col-span-2 mt-2">
                                    <button
                                        onClick={handleSubmit}
                                        className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
                                    >
                                        Save Project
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
