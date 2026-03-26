"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Wallet, Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme, systemTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        setIsLoggedIn(!!localStorage.getItem("token"));
        setMounted(true);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
        setIsOpen(false);
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "py-3 bg-white/80 dark:bg-[#0b1020]/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800"
                : "py-5 bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="p-2 bg-indigo-600 rounded-xl">
                                <Wallet className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-emerald-600">
                                ExpensePro
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="text-sm font-medium hover:text-indigo-600 transition">Features</a>
                        <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="text-sm font-medium hover:text-indigo-600 transition">How it Works</a>
                        <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="text-sm font-medium hover:text-indigo-600 transition">Pricing</a>
                        <a href="#faq" onClick={(e) => scrollToSection(e, 'faq')} className="text-sm font-medium hover:text-indigo-600 transition">FAQ</a>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        {mounted && (
                            <button
                                onClick={() => {
                                    const currentTheme = theme === "system" ? systemTheme : theme;
                                    setTheme(currentTheme === "dark" ? "light" : "dark");
                                }}
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
                                aria-label="Toggle dark mode"
                            >
                                {(theme === "system" ? systemTheme : theme) === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                        )}
                        {isLoggedIn ? (
                            <Link
                                href="/dashboard"
                                className="text-sm font-medium px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition shadow-lg shadow-indigo-600/20 active:scale-95"
                            >
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-sm font-medium px-4 py-2 hover:text-indigo-600 transition"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/Register"
                                    className="text-sm font-medium px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition shadow-lg shadow-indigo-600/20 active:scale-95"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="md:hidden flex items-center gap-2">
                        {mounted && (
                            <button
                                onClick={() => {
                                    const currentTheme = theme === "system" ? systemTheme : theme;
                                    setTheme(currentTheme === "dark" ? "light" : "dark");
                                }}
                                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300"
                                aria-label="Toggle dark mode"
                            >
                                {(theme === "system" ? systemTheme : theme) === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                        )}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-slate-600 dark:text-slate-300"
                        >
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-[#0b1020] border-b border-slate-200 dark:border-slate-800 p-4 flex flex-col gap-4 shadow-xl"
                >
                    <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="text-sm font-medium p-2">Features</a>
                    <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="text-sm font-medium p-2">How it Works</a>
                    <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="text-sm font-medium p-2">Pricing</a>
                    <a href="#faq" onClick={(e) => scrollToSection(e, 'faq')} className="text-sm font-medium p-2">FAQ</a>
                    <div className="h-px bg-slate-200 dark:bg-slate-800 my-2" />
                    {isLoggedIn ? (
                        <Link href="/dashboard" className="text-sm font-medium px-5 py-3 bg-indigo-600 text-white rounded-xl text-center" onClick={() => setIsOpen(false)}>Go to Dashboard</Link>
                    ) : (
                        <>
                            <Link href="/login" className="text-sm font-medium p-2" onClick={() => setIsOpen(false)}>Sign In</Link>
                            <Link href="/Register" className="text-sm font-medium px-5 py-3 bg-indigo-600 text-white rounded-xl text-center" onClick={() => setIsOpen(false)}>Get Started</Link>
                        </>
                    )}
                </motion.div>
            )}
        </nav>
    );
}
