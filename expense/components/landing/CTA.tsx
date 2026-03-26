"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-indigo-600 -z-10" />
            <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
                <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[200%] bg-[radial-gradient(circle,white_0%,transparent_70%)]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[3rem] p-12 lg:p-20 shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8">
                        <div className="w-32 h-32 bg-emerald-400/20 rounded-full blur-[60px]" />
                    </div>

                    <h2 className="text-4xl lg:text-5xl font-extrabold text-white mb-8">
                        Ready to transform your <br />
                        financial future?
                    </h2>
                    <p className="text-indigo-100 text-lg lg:text-xl mb-12 max-w-2xl mx-auto">
                        Join thousands of users who have mastered their expenses and reached their financial goals with ExpensePro.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/Register"
                            className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-2xl font-bold text-lg hover:bg-slate-50 transition shadow-xl"
                        >
                            Get Started for Free
                        </Link>
                        <Link
                            href="/login"
                            className="w-full sm:w-auto px-10 py-5 border border-white/30 text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition"
                        >
                            Sign In to Account
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
