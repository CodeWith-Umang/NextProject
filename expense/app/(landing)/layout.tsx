"use client";

import "../(dashboard)/globals.css";
import React from "react";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function LandingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
                />
            </head>
            <body className="poppins-regular bg-white dark:bg-[#0b1020] text-slate-800 dark:text-slate-200 transition-colors selection:bg-indigo-500/30">
                <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
                    <div className="min-h-screen flex flex-col">
                        {children}
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
