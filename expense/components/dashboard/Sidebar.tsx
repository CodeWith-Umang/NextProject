"use client";
import React, { useState } from "react";
import { ChevronLeft, StepBack } from "lucide-react";

export default function Sidebar({ children, collapse }: any) {
  return (
    <aside
      className={`
        h-screen sticky top-0 z-40 shrink-0
        bg-surface dark:bg-surface
        border-r border-border
        transition-[width] duration-300 ease-in-out
        ${collapse ? "w-20" : "w-64"}
      `}
    >
      <nav className="flex h-full flex-col overflow-hidden">
        {/* ===== Branding ===== */}
        {/* ===== Branding ===== */}
        <div className="relative flex h-16 items-center border-b border-border px-3 overflow-hidden">
          {/* soft brand background */}
          <div className="absolute inset-0 bg-primary/5 pointer-events-none" />

          <div
            className={`relative flex items-center w-full transition-all duration-300 ${
              collapse ? "justify-center" : "gap-3"
            }`}
          >
            {/* ===== LOGO MARK ===== */}
            <div
              className="
        relative h-10 w-10 rounded-xl flex items-center justify-center
        bg-primary
        shadow-sm shadow-primary/20
        transition-all duration-300
      "
            >
              {/* glow */}
              <span className="absolute inset-0 rounded-xl bg-primary/40 blur-md opacity-50" />

              {/* icon */}
              <span className="material-symbols-outlined text-[20px] text-white relative z-10">
                account_balance_wallet
              </span>
            </div>

            {/* ===== BRAND TEXT (auto hides on collapse) ===== */}
            <div
              className={`
        origin-left transition-all duration-300 ease-out
        ${
          collapse
            ? "w-0 opacity-0 scale-90 -translate-x-3 overflow-hidden pointer-events-none"
            : "w-auto opacity-100 scale-100 translate-x-0"
        }
      `}
            >
              <h1 className="text-[18px] font-bold tracking-normal text-foreground leading-tight">
                Expense
                <span className="text-primary pl-1">
                  Tracker
                </span>
              </h1>

              <p className="text-[10px] font-medium tracking-wider text-zinc-500 dark:text-zinc-400 uppercase mt-0.5">
                Finance Management
              </p>
            </div>
          </div>
        </div>

        {/* ===== Menu ===== */}
        <ul
          className={`flex-1 p-3 space-y-1 transition-all duration-300 ${
            collapse && "flex flex-col items-center"
          }`}
        >
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              return React.cloneElement(child as React.ReactElement<any>, {
                collapse,
              });
            }
            return child;
          })}
        </ul>

        {/* ===== Footer ===== */}
        <div
          className={`
            border-t border-border p-3 text-center text-xs text-zinc-400 dark:text-zinc-500
            transition-all duration-300
            ${collapse ? "opacity-0 scale-95" : "opacity-100 scale-100"}
          `}
        >
          Version 1.0.0
        </div>
      </nav>
    </aside>
  );
}

/* ================= Sidebar Item ================= */


import Link from "next/link";
import { usePathname } from "next/navigation";

export function SidebarItem({ icon, text, href = "/", collapse }: any) {
  const pathname = usePathname();
  const isActive = pathname === href;

  const [pos, setPos] = useState<any>(null);

  return (
    <Link href={href}>
      <li
        onMouseEnter={
          collapse
            ? (e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setPos({ top: r.top + r.height / 2, left: r.right + 8 });
              }
            : undefined
        }
        onMouseLeave={() => setPos(null)}
        className={`
          group relative flex items-center rounded-xl my-0.5 px-3 py-2.5 gap-2 cursor-pointer
          transition-all duration-200 ease-out font-medium
          ${
            isActive
              ? "bg-primary/10 text-primary dark:bg-primary/10 dark:text-primary"
              : "text-zinc-600 dark:text-zinc-400 hover:bg-surface-hover hover:text-zinc-900 dark:hover:text-zinc-100"
          }
          ${collapse && "justify-center px-2"}
        `}
      >
        {/* Icon */}
        <span className="text-lg transition-transform duration-200 group-hover:scale-110">
          {icon}
        </span>

        {/* Text */}
        <span
          className={`
            ml-2 text-[14px] origin-left transition-all duration-300
            ${
              collapse
                ? "opacity-0 scale-95 -translate-x-2 absolute pointer-events-none"
                : "opacity-100 scale-100 translate-x-0 relative"
            }
          `}
        >
          {text}
        </span>

        {/* Tooltip */}
        {collapse && pos && (
          <div
            className="
              fixed z-9999 hidden sm:block
              opacity-0 -translate-x-1.5 scale-95
              transition-all duration-200 ease-out
              group-hover:opacity-100
              group-hover:translate-x-0
              group-hover:scale-100
            "
            style={{
              top: pos.top,
              left: pos.left,
              transform: "translateY(-50%)",
            }}
          >
            <div className="whitespace-nowrap rounded-md bg-zinc-800 dark:bg-zinc-700 px-3 py-1.5 text-xs font-medium text-white shadow-lg flex justify-items-center">
              {text}
            </div>
          </div>
        )}
      </li>
    </Link>
  );
}

