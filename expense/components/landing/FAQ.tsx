"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "Is my data secure?",
        answer: "Yes, we use industry-standard encryption to protect your data. Your financial information is stored securely and is never shared with third parties.",
    },
    {
        question: "Can I track multiple projects?",
        answer: "Absolutely! ExpensePro is designed for multi-project tracking. You can separate your personal, business, and side-project finances easily.",
    },
    {
        question: "How do I export my data?",
        answer: "You can export your transactions anytime in CSV format. Navigating to the reports section in the dashboard allows you to generate custom date-range exports.",
    },
    {
        question: "Is there a mobile app?",
        answer: "Our web application is fully responsive and works perfectly on mobile browsers. You can even 'Add to Home Screen' for a native-like experience.",
    },
    {
        question: "Can I manage team expenses?",
        answer: "Yes, on our Professional and Enterprise plans, you can add team members to projects and track collective spending in real-time.",
    }
];

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-24 bg-slate-50 dark:bg-[#080c18]">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4"
                    >
                        Frequently Asked <span className="text-indigo-600">Questions</span>
                    </motion.h2>
                    <p className="text-slate-500 dark:text-slate-400">
                        Everything you need to know about getting started and managing your finances.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden bg-white dark:bg-white/5"
                        >
                            <button
                                onClick={() => toggle(idx)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                            >
                                <span className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                                    {faq.question}
                                </span>
                                <div className={`p-2 rounded-xl transition-colors ${activeIndex === idx ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                                    {activeIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
                                </div>
                            </button>

                            <AnimatePresence>
                                {activeIndex === idx && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 text-sm leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
