"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, User, Phone, Mail, FileText, Lock, Hash } from "lucide-react";
import { useEffect, useState } from "react";

export default function PeopleModal({
    open,
    onClose,
    onSave,
    editData,
    nextCode,
}: any) {
    const emptyForm = {
        peopleId: 0,
        peopleCode: nextCode || "",
        password: "",
        peopleName: "",
        email: "",
        mobileNo: "",
        description: "",
        isActive: true,
    };

    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        if (editData) {
            setForm(editData);
        } else {
            setForm({ ...emptyForm, peopleCode: nextCode || "" });
        }
    }, [editData, nextCode]);

    const handleSubmit = async () => {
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
                        <div className="w-full max-w-xl rounded-3xl bg-background/95 backdrop-blur-3xl border border-border shadow-2xl shadow-black/20 p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 p-2 rounded-lg hover:bg-primary/10 text-zinc-500 hover:text-primary transition-colors"
                            >
                                <X size={18} />
                            </button>

                            <h2 className="text-xl font-semibold mb-6">
                                {editData ? "Edit Person" : "Add Person"}
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Full Name</label>
                                    <div className="relative">
                                        <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            placeholder="John Doe"
                                            value={form.peopleName}
                                            onChange={(e) => setForm({ ...form, peopleName: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Email Address</label>
                                    <div className="relative">
                                        <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="email"
                                            placeholder="john@example.com"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Mobile No</label>
                                    <div className="relative">
                                        <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            placeholder="1234567890"
                                            value={form.mobileNo}
                                            onChange={(e) => setForm({ ...form, mobileNo: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Access Code</label>
                                    <div className="relative">
                                        <Hash size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            placeholder="EMP-001"
                                            value={form.peopleCode}
                                            onChange={(e) => setForm({ ...form, peopleCode: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Generate Password</label>
                                    <div className="relative">
                                        <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            value={form.password}
                                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">Role & Notes</label>
                                    <div className="relative">
                                        <FileText size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
                                        <textarea
                                            placeholder="Contractor, Developer, etc..."
                                            value={form.description}
                                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                                            className="w-full border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 rounded-xl pl-10 pr-4 py-2.5 bg-background outline-none transition-all text-foreground shadow-sm min-h-[80px] resize-y"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2 flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                                    <div>
                                        <p className="text-sm font-medium text-foreground">Account Status</p>
                                        <p className="text-xs text-zinc-500">Allow this person to log in</p>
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
                                        Save Contact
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
