"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, PlayCircle } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
                <div className="absolute top-[10%] left-[10%] w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl animate-pulse delay-700" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-xs font-semibold mb-8"
                    >
                        <span className="flex h-2 w-2 rounded-full bg-indigo-600"></span>
                        Seamless Expense Tracking is here
                        <ChevronRight size={14} />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 leading-[1.1]"
                    >
                        Master Your Money with <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500">
                            Intelligent Tracking
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-2xl mx-auto text-lg lg:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed"
                    >
                        Stop wondering where your money went. ExpensePro helps you track every rupee, manage multiple projects, and visualize your financial growth with AI-powered insights.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link
                            href="/Register"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition shadow-xl shadow-indigo-600/25 active:scale-95 group"
                        >
                            Get Started for Free
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-2xl font-bold transition hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95">
                            <PlayCircle size={20} />
                            View Demo
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="mt-20 relative p-4 bg-slate-200/50 dark:bg-white/5 rounded-[2.5rem] border border-white/20 backdrop-blur-sm overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-emerald-500/10 -z-10" />
                        <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-slate-300 dark:border-slate-800">
                            <img
                                src="/preview.png"
                                alt="Dashboard Preview"
                                className="w-full h-auto"
                                onError={(e) => {
                                    // Fallback for demo
                                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1551288049-bbbda5366a7e?auto=format&fit=crop&q=80&w=2070";
                                }}
                            />
                        </div>
                    </motion.div>
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-indigo-600/20 blur-[100px] -z-10" />
                </div>
            </div>
        </div>
    );
}
