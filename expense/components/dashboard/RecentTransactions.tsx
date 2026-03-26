"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import {
  mockExpenses,
  mockIncomes,
  mockCategories,
  mockPeoples,
  mockProjects,
} from "@/data/mockData";

/* ================= helpers ================= */

export default function RecentTransactions({ transactions = [] }: { transactions: any[] }) {
  return (
    <section
      className="
        mt-6 rounded-2xl border border-border 
        bg-surface shadow-sm overflow-hidden
        transition-all duration-300
        hover:shadow-md hover:border-primary/30
      "
    >
      <div className="p-5 border-b border-border">
        <h2 className="text-lg font-bold text-foreground">
          Recent Transactions
        </h2>
        <p className="text-sm text-zinc-500 mt-0.5">
          Latest income and expenses
        </p>
      </div>

      <div className="divide-y divide-border">
        {transactions.map((t) => {
          return (
            <div
              key={`${t.type}-${t.id}`}
              className="
                flex items-center justify-between gap-4 p-4
                transition hover:bg-surface-hover
              "
            >
              {/* Left */}
              <div className="flex items-center gap-3">
                <div
                  className={`
                    flex h-10 w-10 items-center justify-center rounded-xl text-lg
                    ${t.type === "income"
                      ? "bg-green-100 text-green-600 dark:bg-green-400/10 dark:text-green-400"
                      : "bg-red-100 text-red-600 dark:bg-red-400/10 dark:text-red-400"
                    }
                  `}
                >
                  {t.type === "income" ? "💰" : "💸"}
                </div>

                <div>
                  <p className="font-semibold text-foreground">
                    {t.description}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t.people} • {t.project}
                  </p>
                </div>
              </div>

              {/* Right */}
              <div className="text-right">
                <p
                  className={`font-semibold ${t.type === "income"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                    }`}
                >
                  {t.type === "income" ? "+ " : "- "}₹{" "}
                  {Number(t.amount).toLocaleString("en-IN")}
                </p>

                <p className="flex items-center justify-end gap-1 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  {new Date(t.date).toLocaleDateString("en-GB")}
                  {t.type === "income" ? (
                    <ArrowUpRight size={14} className="text-green-500" />
                  ) : (
                    <ArrowDownRight size={14} className="text-red-500" />
                  )}
                </p>
              </div>
            </div>
          );
        })}
        {transactions.length === 0 && (
          <div className="p-8 text-center text-slate-500">
            No recent transactions found
          </div>
        )}
      </div>
    </section>
  );
}
