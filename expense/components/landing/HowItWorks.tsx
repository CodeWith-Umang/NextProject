"use client";

import React from "react";
import { motion } from "framer-motion";
import { UserPlus, PlusCircle, BarChart3 } from "lucide-react";

const steps = [
    {
        title: "Create an Account",
        description: "Sign up in seconds and set up your personal or business profile to start tracking.",
        icon: <UserPlus className="w-8 h-8 text-indigo-600" />,
    },
    {
        title: "Log Transactions",
        description: "Easily add your incomes and expenses, categorized by projects and team members.",
        icon: <PlusCircle className="w-8 h-8 text-emerald-600" />,
    },
    {
        title: "Analyze & Export",
        description: "Get instant visual insights and export professional reports for your accounting.",
        icon: <BarChart3 className="w-8 h-8 text-purple-600" />,
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-[#080c18]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4"
                    >
                        Three steps to <span className="text-indigo-600">Financial Freedom</span>
                    </motion.h2>
                    <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                        Our streamlined process ensures you spend less time tracking and more time growing your wealth.
                    </p>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 -z-10" />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-20 h-20 rounded-full bg-white dark:bg-slate-900 border-4 border-slate-50 dark:border-[#080c18] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform mb-8 relative">
                                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                                        {idx + 1}
                                    </span>
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                                    {step.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xs transition-colors duration-300">
                                    {step.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
