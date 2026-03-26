"use client";

import Link from "next/link";
import { Wallet, Twitter, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-50 dark:bg-[#080c18] border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="p-2 bg-indigo-600 rounded-xl">
                                <Wallet className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-emerald-600">
                                ExpensePro
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                            Premium expense management for modern teams and individuals. Control your finance, track your progress, reach your goals.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:text-indigo-600 transition shadow-sm">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:text-indigo-600 transition shadow-sm">
                                <Github size={18} />
                            </a>
                            <a href="#" className="p-2 bg-white dark:bg-white/5 border border-slate-200 dark:border-slate-800 rounded-lg hover:text-indigo-600 transition shadow-sm">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Product</h4>
                        <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                            <li><Link href="#features" className="hover:text-indigo-600 transition">Features</Link></li>
                            <li><Link href="#how-it-works" className="hover:text-indigo-600 transition">How it Works</Link></li>
                            <li><Link href="#pricing" className="hover:text-indigo-600 transition">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 transition">Releases</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Company</h4>
                        <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
                            <li><Link href="#" className="hover:text-indigo-600 transition">About Us</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 transition">Careers</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 transition">Blog</Link></li>
                            <li><Link href="#" className="hover:text-indigo-600 transition">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-6 text-slate-900 dark:text-white">Newsletter</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                            Get the latest updates and tips on wealth management.
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            <button className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/20">
                                <Mail size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        © {new Date().getFullYear()} ExpensePro. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-xs text-slate-500 dark:text-slate-400">
                        <Link href="#" className="hover:text-indigo-600 transition">Privacy Policy</Link>
                        <Link href="#" className="hover:text-indigo-600 transition">Terms of Service</Link>
                        <Link href="#" className="hover:text-indigo-600 transition">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
