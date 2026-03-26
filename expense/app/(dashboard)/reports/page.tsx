"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Legend,
} from "recharts";

import { Download } from "lucide-react";

import { mockExpenses, mockIncomes, mockCategories } from "@/data/mockData";

function getUserIdFromToken() {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id || payload.userId || null;
  } catch {
    return null;
  }
}

/* ================= Helpers ================= */

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getMonthlyData() {
  return months.map((m, i) => {
    const income = mockIncomes
      .filter((x) => new Date(x.incomedate).getMonth() === i)
      .reduce((s, x) => s + x.amount, 0);

    const expense = mockExpenses
      .filter((x) => new Date(x.expensedate).getMonth() === i)
      .reduce((s, x) => s + x.amount, 0);

    return {
      month: m,
      income,
      expense,
      profit: income - expense,
    };
  });
}

function getExpenseByCategory() {
  return mockCategories
    .filter((c) => c.isexpense)
    .map((cat) => ({
      name: cat.categoryname,
      value: mockExpenses
        .filter((e) => e.categoryid === cat.categoryid)
        .reduce((s, e) => s + e.amount, 0),
    }))
    .filter((x) => x.value > 0);
}

function getIncomeByCategory() {
  return mockCategories
    .filter((c) => c.isincome)
    .map((cat) => ({
      name: cat.categoryname,
      value: mockIncomes
        .filter((i) => i.categoryid === cat.categoryid)
        .reduce((s, i) => s + i.amount, 0),
    }))
    .filter((x) => x.value > 0);
}

const COLORS = [
  "#6366f1",
  "#22c55e",
  "#f97316",
  "#ec4899",
  "#eab308",
  "#06b6d4",
];

/* ================= Page ================= */

export default function ReportsPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const year = new Date().getFullYear();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const userId = getUserIdFromToken();
        if (!userId) return;

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/stats?userId=${userId}&year=${year}`,
          {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          }
        );
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch report stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const monthly = stats?.monthlyTrends || [];
  const expensePie = stats?.categoryDistribution?.expenses || [];
  const incomePie = stats?.categoryDistribution?.incomes || [];

  const avgIncome = monthly.length > 0
    ? monthly.reduce((s: number, m: any) => s + m.Income, 0) / (monthly.filter((m: any) => m.Income > 0).length || 1)
    : 0;

  const avgExpense = monthly.length > 0
    ? monthly.reduce((s: number, m: any) => s + m.Expense, 0) / (monthly.filter((m: any) => m.Expense > 0).length || 1)
    : 0;

  const avgProfit = avgIncome - avgExpense;

  return (
    <div className="space-y-8">
      {/* ================= Header ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Reports
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Financial analysis and insights
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg bg-primary hover:bg-primary/90 text-white px-4 py-2 text-sm font-medium shadow-sm transition active:scale-95 w-fit">
          <Download size={16} />
          Export Report
        </button>
      </div>

      {/* ================= KPI Cards ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        <Stat title="Average Income" value={avgIncome} color="green" />
        <Stat title="Average Expense" value={avgExpense} color="red" />
        <Stat title="Average Profit" value={avgProfit} color="indigo" />
      </div>

      {/* ================= Charts Row 1 ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Monthly comparison */}
        <ChartCard
          title="Monthly Comparison"
          subtitle="Income, Expense and Profit"
        >
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" fill="#22c55e" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" fill="#ef4444" radius={[6, 6, 0, 0]} />
              <Bar dataKey="profit" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Profit trend */}
        <ChartCard title="Profit Trend" subtitle="Month over month growth">
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="profit"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Cash flow */}
        <ChartCard title="Cash Flow" subtitle="Income vs expense area view">
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="income"
                stroke="#22c55e"
                fill="#22c55e33"
              />
              <Area
                type="monotone"
                dataKey="expense"
                stroke="#ef4444"
                fill="#ef444433"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* ================= Charts Row 2 ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ChartCard title="Expense by Category" subtitle="Where money goes">
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={expensePie}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={110}
              >
                {expensePie.map((_: any, i: number) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Income by Category" subtitle="Sources of income">
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={incomePie}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={110}
              >
                {incomePie.map((_: any, i: number) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

/* ================= Small Components ================= */

function Stat({ title, value, color }: any) {
  const colors: any = {
    green: "border-l-emerald-500 text-emerald-600",
    red: "border-l-red-500 text-red-600",
    indigo: "border-l-primary text-primary",
  };

  return (
    <div
      className={`rounded-2xl border border-border bg-surface p-5 shadow-sm hover:shadow-md transition-all border-l-4 ${colors[color]}`}
    >
      <p className="text-sm font-medium text-zinc-500">{title}</p>
      <h2 className="text-2xl font-bold mt-2 text-foreground">
        ₹ {value.toLocaleString("en-IN")}
      </h2>
      <p className="text-xs mt-1 text-zinc-500">Per month</p>
    </div>
  );
}

function ChartCard({ title, subtitle, children }: any) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm hover:shadow-md transition-all">
      <h3 className="font-semibold text-foreground tracking-tight">{title}</h3>
      <p className="text-sm font-medium text-zinc-500 mb-4 mt-0.5">
        {subtitle}
      </p>
      {children}
    </div>
  );
}
