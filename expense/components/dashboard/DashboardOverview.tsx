"use client";

import { TrendingUp, TrendingDown, Wallet, Calendar } from "lucide-react";
import { useMemo } from "react";

import { mockIncomes, mockExpenses } from "@/data/mockData";

/* ================= MAIN COMPONENT ================= */

export default function DashboardOverview({ stats }: { stats: any }) {
  const { totalIncome, totalExpense, balance, thisMonthExpense } = stats || {
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    thisMonthExpense: 0,
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
          Dashboard
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Overview of your financial data
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Income"
          value={`₹ ${totalIncome.toLocaleString("en-IN")}`}
          note="Overall income"
          noteColor="text-green-600 dark:text-green-400"
          border="border-l-green-500 dark:border-l-green-400"
          badge="bg-green-100 text-green-600 dark:bg-green-400/10 dark:text-green-400"
          icon={<TrendingUp size={18} />}
        />

        <StatCard
          title="Total Expense"
          value={`₹ ${totalExpense.toLocaleString("en-IN")}`}
          note="Overall expenses"
          noteColor="text-red-600 dark:text-red-400"
          border="border-l-red-500 dark:border-l-red-400"
          badge="bg-red-100 text-red-600 dark:bg-red-400/10 dark:text-red-400"
          icon={<TrendingDown size={18} />}
        />

        <StatCard
          title="Balance"
          value={`₹ ${balance.toLocaleString("en-IN")}`}
          note="Available balance"
          noteColor="text-indigo-600 dark:text-indigo-400"
          border="border-l-indigo-500 dark:border-l-indigo-400"
          badge="bg-indigo-100 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400"
          icon={<Wallet size={18} />}
        />

        <StatCard
          title="This Month"
          value={`₹ ${thisMonthExpense.toLocaleString("en-IN")}`}
          note="Expenses this month"
          noteColor="text-orange-600 dark:text-orange-400"
          border="border-l-orange-500 dark:border-l-orange-400"
          badge="bg-orange-100 text-orange-600 dark:bg-orange-400/10 dark:text-orange-400"
          icon={<Calendar size={18} />}
        />
      </div>
    </section>
  );
}

/* ================= CARD ================= */

function StatCard({ title, value, note, noteColor, border, badge, icon }: any) {
  return (
    <div
      className={`
        relative rounded-2xl p-5 border border-border
        bg-surface
        shadow-sm
        transition-all duration-300 ease-out
        hover:-translate-y-1 hover:shadow-md hover:border-primary/30
        border-l-4 ${border}
      `}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {title}
        </p>

        <div className={`p-2.5 rounded-xl ${badge}`}>{icon}</div>
      </div>

      <h2 className="mt-4 text-2xl font-bold text-foreground">
        {value}
      </h2>

      <p className={`mt-1 text-xs ${noteColor}`}>{note}</p>
    </div>
  );
}
