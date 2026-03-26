"use client";

import "./globals.css";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/* ===== Icons ===== */
import {
  LayoutDashboard,
  TrendingDown,
  TrendingUp,
  Folder,
  Layers,
  Users,
  Briefcase,
  BarChart2,
  Settings,
} from "lucide-react";

/* ===== Components ===== */
import Sidebar, { SidebarItem } from "@/components/dashboard/Sidebar";
import TopNavBar from "@/components/dashboard/TopNavBar";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapse, setCollapse] = useState(false); // desktop collapse
  const [mobileOpen, setMobileOpen] = useState(false); // mobile drawer
  const [isAuthorized, setIsAuthorized] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      setIsAuthorized(true);
    }
  }, [router]);

  if (!isAuthorized) {
    return (
      <html lang="en">
        <head />
        <body>
          <div className="flex h-screen items-center justify-center bg-background">
            <div className="animate-spin h-8 w-8 border-4 border-indigo-500 rounded-full border-t-transparent"></div>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
        />
      </head>

      <body className="poppins-regular bg-background text-foreground transition-colors">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex h-screen w-screen overflow-hidden">
            {/* ===== Mobile overlay ===== */}
          {mobileOpen && (
            <div
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 sm:hidden"
            />
          )}

          {/* ===== Sidebar ===== */}
          <Sidebar
            collapse={collapse}
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
          >
            <SidebarItem icon={<LayoutDashboard />} text="Dashboard" href="/dashboard" />
            <SidebarItem icon={<TrendingUp />} text="Incomes" href="/incomes" />
            <SidebarItem
              icon={<TrendingDown />}
              text="Expenses"
              href="/expenses"
            />
            <SidebarItem
              icon={<Folder />}
              text="Categories"
              href="/categories"
            />
            <SidebarItem
              icon={<Layers />}
              text="Sub Categories"
              href="/subcategories"
            />
            <SidebarItem
              icon={<Briefcase />}
              text="Projects"
              href="/projects"
            />
            <SidebarItem icon={<Users />} text="Peoples" href="/peoples" />
            <SidebarItem icon={<BarChart2 />} text="Reports" href="/reports" />
            <SidebarItem icon={<Settings />} text="Settings" href="/settings" />
          </Sidebar>

          {/* ===== Main ===== */}
          <main className="flex flex-1 flex-col overflow-hidden bg-background">
            <TopNavBar
              collapse={collapse}
              setCollapse={setCollapse}
              mobileOpen={mobileOpen}
              setMobileOpen={setMobileOpen}
            />

            <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8 bg-background">
              {children}
            </div>
          </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
