"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, Check, X } from "lucide-react";

interface Option {
    id: string | number;
    name: string;
}

interface SearchableSelectProps {
    options: Option[];
    value: string | number;
    onChange: (value: string | number) => void;
    placeholder?: string;
    label?: string;
    icon?: React.ReactNode;
    disabled?: boolean;
}

export default function SearchableSelect({
    options = [],
    value,
    onChange,
    placeholder = "Select an option",
    label,
    icon,
    disabled = false,
}: SearchableSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const containerRef = useRef<HTMLDivElement>(null);

    const selectedOption = options.find((opt) => opt.id === value);

    const filteredOptions = options.filter((opt) =>
        opt.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (id: string | number) => {
        onChange(id);
        setIsOpen(false);
        setSearchTerm("");
    };

    return (
        <div className="relative w-full" ref={containerRef}>
            {label && (
                <label className="block text-sm font-medium text-foreground mb-1.5 ml-1">
                    {label}
                </label>
            )}

            <div
                onClick={() => !disabled && setIsOpen(!isOpen)}
                className={`
          relative flex items-center w-full border rounded-xl px-3.5 py-2.5 bg-background 
          backdrop-blur-sm cursor-pointer transition-all outline-none shadow-sm
          ${disabled ? "opacity-50 cursor-not-allowed" : "hover:border-primary/50"}
          ${isOpen ? "border-primary ring-4 ring-primary/10" : "border-border"}
        `}
            >
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                    {icon && <span className="text-zinc-400 shrink-0">{icon}</span>}
                    <span className={`text-sm truncate ${selectedOption ? "text-foreground font-medium" : "text-zinc-400"}`}>
                        {selectedOption ? selectedOption.name : placeholder}
                    </span>
                </div>
                <ChevronDown
                    size={18}
                    className={`text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute z-50 w-full mt-2 bg-surface backdrop-blur-xl border border-border rounded-2xl shadow-lg overflow-hidden"
                    >
                        {/* Search Bar */}
                        <div className="p-3 border-b border-border bg-background/50">
                            <div className="relative">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Search options..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-lg text-sm outline-none focus:border-primary transition-colors text-foreground"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                {searchTerm && (
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setSearchTerm(""); }}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-primary/10 rounded-md"
                                    >
                                        <X size={14} className="text-zinc-500" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Options List */}
                        <div className="max-h-60 overflow-y-auto p-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((option) => (
                                    <div
                                        key={option.id}
                                        onClick={() => handleSelect(option.id)}
                                        className={`
                      flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all
                      ${value === option.id
                                                ? "bg-primary/10 text-primary"
                                                : "hover:bg-primary/5 text-foreground"}
                    `}
                                    >
                                        <span className="text-sm font-medium truncate">{option.name}</span>
                                        {value === option.id && <Check size={16} className="shrink-0" />}
                                    </div>
                                ))
                            ) : (
                                <div className="p-4 text-center">
                                    <p className="text-sm text-zinc-500">No options found</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
