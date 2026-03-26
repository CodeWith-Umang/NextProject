"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
    {
        name: "Starter",
        price: "0",
        description: "Perfect for individuals tracking personal expenses.",
        features: [
            "Up to 2 Projects",
            "Basic Income/Expense Tracking",
            "Monthly Reports (PDF)",
            "Standard Support",
        ],
        cta: "Start for Free",
        popular: false,
    },
    {
        name: "Professional",
        price: "19",
        description: "Best for freelancers and small teams.",
        features: [
            "Unlimited Projects",
            "Advanced Analytics & Charts",
            "CSV & Excel Exports",
            "Team Collaboration (up to 5)",
            "Priority Email Support",
        ],
        cta: "Go Professional",
        popular: true,
    },
    {
        name: "Enterprise",
        price: "49",
        description: "Scalable solutions for growing organizations.",
        features: [
            "Custom Project Structures",
            "Unlimited Team Members",
            "API Access",
            "Dedicated Account Manager",
            "24/7 Phone Support",
        ],
        cta: "Contact Sales",
        popular: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-white dark:bg-[#0b1020]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4"
                    >
                        Simple, <span className="text-indigo-600">Transparent</span> Pricing
                    </motion.h2>
                    <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                        Choose the plan that fits your needs. No hidden fees, cancel anytime.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`relative p-8 rounded-[2.5rem] border ${plan.popular
                                    ? "border-indigo-600 bg-indigo-50/30 dark:bg-indigo-900/10 shadow-2xl shadow-indigo-600/10"
                                    : "border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-white/5"
                                } flex flex-col h-full overflow-hidden`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 py-2 px-6 bg-indigo-600 text-white text-xs font-bold rounded-bl-2xl">
                                    MOST POPULAR
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-4xl font-extrabold text-slate-900 dark:text-white">₹{plan.price}</span>
                                    <span className="text-slate-500 text-sm">/month</span>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                    {plan.description}
                                </p>
                            </div>

                            <div className="flex-1 space-y-4 mb-8">
                                {plan.features.map((feature, fIdx) => (
                                    <div key={fIdx} className="flex items-center gap-3">
                                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/30 text-emerald-600 flex items-center justify-center">
                                            <Check size={12} strokeWidth={3} />
                                        </div>
                                        <span className="text-sm text-slate-600 dark:text-slate-400">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href="/Register"
                                className={`w-full py-4 px-6 rounded-2xl font-bold text-center transition ${plan.popular
                                        ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-600/20"
                                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800"
                                    } active:scale-95`}
                            >
                                {plan.cta}
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
