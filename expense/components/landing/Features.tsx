"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, PieChart, Shield, Layout, Zap, Users } from "lucide-react";

const features = [
    {
        title: "Smart Tracking",
        description: "Effortlessly log transactions with granular categories, project tagging, and custom metadata for total clarity.",
        icon: <TrendingUp className="w-6 h-6 text-emerald-500" />,
        color: "emerald",
    },
    {
        title: "Dynamic Visualizations",
        description: "Transform raw data into beautiful, interactive charts that reveal spending habits and financial trends.",
        icon: <PieChart className="w-6 h-6 text-indigo-500" />,
        color: "indigo",
    },
    {
        title: "Multi-Entity Management",
        description: "Perfect for freelancers and small businesses. Keep personal and business finances strictly separated but easily accessible.",
        icon: <Layout className="w-6 h-6 text-purple-500" />,
        color: "purple",
    },
    {
        title: "Automated Reporting",
        description: "Generate comprehensive PDF and CSV reports in seconds. Streamline your tax preparation and financial audits.",
        icon: <Zap className="w-6 h-6 text-orange-500" />,
        color: "orange",
    },
    {
        title: "Enterprise-Grade Security",
        description: "Your data is yours alone. We use bank-level encryption to ensure your financial privacy is never compromised.",
        icon: <Shield className="w-6 h-6 text-blue-500" />,
        color: "blue",
    },
    {
        title: "Collaborative Finances",
        description: "Share specific projects with family or team members. Manage roles and permissions for secure co-tracking.",
        icon: <Users className="w-6 h-6 text-rose-500" />,
        color: "rose",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 bg-white dark:bg-[#0b1020]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4"
                    >
                        Everything you need for <br />
                        <span className="text-indigo-600">Financial Mastery</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto"
                    >
                        Our comprehensive feature set is designed to simplify how you manage money, whether you're an individual or a growing organization.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-white/5 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition duration-300 group"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-indigo-600 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
