"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Maximize2, X } from "lucide-react";

import { mockExpenses, mockIncomes, mockCategories } from "@/data/mockData";

/* ================= HELPERS ================= */

function generateMonthRange(start: Date, end: Date) {
  const months: any[] = [];
  const names = [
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
  const current = new Date(start.getFullYear(), start.getMonth(), 1);
  const last = new Date(end.getFullYear(), end.getMonth(), 1);

  while (current <= last) {
    months.push({
      month: names[current.getMonth()],
      year: current.getFullYear(),
      monthIndex: current.getMonth(),
      Income: 0,
      Expense: 0,
      growth: 0,
    });
    current.setMonth(current.getMonth() + 1);
  }
  return months;
}

function getMonthlyComparisonByRange(
  incomes: any[],
  expenses: any[],
  range: 3 | 6 | 12,
  year: number
) {
  const yearIncomes = incomes.filter(
    (i) => new Date(i.incomedate).getFullYear() === year
  );
  const yearExpenses = expenses.filter(
    (e) => new Date(e.expensedate).getFullYear() === year
  );

  const months = generateMonthRange(
    new Date(year, 0, 1),
    new Date(year, 11, 1)
  );

  yearIncomes.forEach((i) => {
    const d = new Date(i.incomedate);
    months.forEach((m) => {
      if (d.getMonth() === m.monthIndex) m.Income += i.amount;
    });
  });

  yearExpenses.forEach((e) => {
    const d = new Date(e.expensedate);
    months.forEach((m) => {
      if (d.getMonth() === m.monthIndex) m.Expense += e.amount;
    });
  });

  const selected = months.slice(-range);

  for (let i = 1; i < selected.length; i++) {
    const prev = selected[i - 1].Income - selected[i - 1].Expense;
    const curr = selected[i].Income - selected[i].Expense;

    selected[i].growth =
      prev === 0
        ? curr === 0
          ? 0
          : 100
        : +(((curr - prev) / Math.abs(prev)) * 100).toFixed(2);
  }

  return selected.map(({ month, Income, Expense, growth }) => ({
    month,
    Income,
    Expense,
    growth,
  }));
}

function getCategoryPieData(type: "Income" | "Expense", year: number) {
  if (type === "Income") {
    // ===== INCOME PIE =====
    const yearIncomes = mockIncomes.filter(
      (i) => new Date(i.incomedate).getFullYear() === year
    );

    return mockCategories
      .filter((c) => c.isincome)
      .map((cat) => {
        const total = yearIncomes
          .filter((i) => i.categoryid === cat.categoryid)
          .reduce((sum, i) => sum + i.amount, 0);

        return { name: cat.categoryname, value: total };
      })
      .filter((x) => x.value > 0);
  } else {
    // ===== EXPENSE PIE =====
    const yearExpenses = mockExpenses.filter(
      (e) => new Date(e.expensedate).getFullYear() === year
    );

    return mockCategories
      .filter((c) => c.isexpense)
      .map((cat) => {
        const total = yearExpenses
          .filter((e) => e.categoryid === cat.categoryid)
          .reduce((sum, e) => sum + e.amount, 0);

        return { name: cat.categoryname, value: total };
      })
      .filter((x) => x.value > 0);
  }
}

/* ================= UI HELPERS ================= */

function CustomPieTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    const d = payload[0];
    return (
      <div className="rounded-xl bg-surface border border-border px-3 py-2 shadow-xl">
        <p className="font-semibold text-sm text-foreground">{d.name}</p>
        <p className="text-sm text-foreground">₹ {d.value.toLocaleString("en-IN")}</p>
        <p className="text-xs text-zinc-400">
          {(d.percent * 100).toFixed(1)}%
        </p>
      </div>
    );
  }
  return null;
}

const COLORS = [
  "#22c55e",
  "#6366f1",
  "#f97316",
  "#ec4899",
  "#0ea5e9",
  "#eab308",
  "#14b8a6",
  "#a855f7",
];

function getUniqueIncomeYears(incomes: { incomedate: string }[]) {
  const years = incomes
    .map((i) => new Date(i.incomedate).getFullYear())
    .filter((y) => !isNaN(y));

  return Array.from(new Set(years)).sort((a, b) => a - b);
}

/* ================= COMPONENT ================= */

export default function DashboardCharts({
  monthlyTrends = [],
  categoryDistribution = { incomes: [], expenses: [] },
  onYearChange,
  onRangeChange,
  currentYear,
  currentRange
}: any) {
  const [pieType, setPieType] = useState<"Income" | "Expense">("Expense");
  const [barFullscreen, setBarFullscreen] = useState(false);
  const [pieFullscreen, setPieFullscreen] = useState(false);

  const pieData = pieType === "Income" ? categoryDistribution.incomes : categoryDistribution.expenses;

  const latestGrowth = monthlyTrends.length > 1
    ? +(((monthlyTrends[monthlyTrends.length - 1].Income - monthlyTrends[monthlyTrends.length - 1].Expense) -
      (monthlyTrends[monthlyTrends.length - 2].Income - monthlyTrends[monthlyTrends.length - 2].Expense)) /
      Math.abs((monthlyTrends[monthlyTrends.length - 2].Income - monthlyTrends[monthlyTrends.length - 2].Expense) || 1) * 100).toFixed(2)
    : 0;

  const years = [2023, 2024, 2025, 2026];

  return (
    <>
      <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* ================= BAR CARD ================= */}
        <div
          className="
            lg:col-span-2 rounded-2xl border border-border
            bg-surface p-5 shadow-sm
            transition-all duration-300 hover:shadow-md
          "
        >
          <div className="mb-3 relative">
            {/* Title */}
            <div className="mb-4">
              <h2 className="text-lg font-bold text-foreground">Income vs Expense</h2>
              <p className="text-sm text-zinc-500">Monthly comparison</p>
            </div>

            {/* Fullscreen - always top right */}
            <button
              onClick={() => setBarFullscreen(true)}
              className="absolute right-0 top-0 p-2 rounded-lg border border-transparent text-zinc-500 hover:bg-surface-hover hover:text-foreground transition focus:outline-none"
            >
              <Maximize2 size={16} />
            </button>

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-2 pr-12">
              {/* Growth */}
              <span
                className={`text-sm font-medium ${latestGrowth > 0
                  ? "text-green-600"
                  : latestGrowth < 0
                    ? "text-red-600"
                    : "text-slate-400"
                  }`}
              >
                {latestGrowth > 0 && "▲"}
                {latestGrowth < 0 && "▼"} {latestGrowth}%
              </span>

              {/* Year Select */}
              <div className="relative">
                <select
                  value={currentYear}
                  onChange={(e) => onYearChange(Number(e.target.value))}
                  className="appearance-none rounded-xl border border-border bg-surface px-3 py-1.5 pr-8 text-sm text-foreground shadow-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">
                  ▼
                </span>
              </div>

              {/* Desktop & fullscreen: Month buttons */}
              <div className="hidden sm:flex rounded-lg border border-border overflow-hidden shadow-sm">
                {[3, 6, 12].map((r) => (
                  <button
                    key={r}
                    onClick={() => onRangeChange(r as any)}
                    className={`px-3 py-1 text-sm font-medium transition ${currentRange === r
                      ? "bg-primary text-white"
                      : "bg-surface text-zinc-600 hover:bg-surface-hover dark:text-zinc-400"
                      }`}
                  >
                    {r}M
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="h-60 sm:h-75" onMouseDown={(e) => e.preventDefault()}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrends.slice(-currentRange)}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="Income" fill="#22c55e" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Expense" fill="#ef4444" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ================= PIE CARD ================= */}
        <div
          className="
          rounded-2xl border border-border
          bg-surface p-5 shadow-sm
          transition-all duration-300 hover:shadow-md
        "
          onMouseDown={(e) => e.preventDefault()}
        >
          {/* Header */}
          <div className="mb-4 relative">
            <div>
              <h2 className="text-lg font-bold text-foreground">Category Distribution</h2>
              <p className="text-sm text-zinc-500">{pieType} by category</p>
            </div>

            {/* fullscreen always top-right */}
            <button
              onClick={() => setPieFullscreen(true)}
              className="absolute right-0 top-0 p-2 rounded-lg border border-transparent text-zinc-500 hover:bg-surface-hover hover:text-foreground transition focus:outline-none"
            >
              <Maximize2 size={16} />
            </button>

            {/* filters */}
            <div className="mt-2 flex gap-2">
              {["Expense", "Income"].map((t) => (
                <button
                  key={t}
                  onClick={() => setPieType(t as any)}
                  className={`px-3 py-1 rounded-lg text-sm font-medium border transition ${pieType === t
                    ? "bg-primary text-white border-primary"
                    : "bg-surface border-border text-zinc-600 hover:bg-surface-hover dark:text-zinc-400"
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div
            className="h-[260px] sm:h-[300px]"
            onMouseDown={(e) => e.preventDefault()}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={2}
                >
                  {pieData.map((_: any, i: number) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>

                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* ================= BAR FULLSCREEN ================= */}
      {barFullscreen && (
        <div className="fixed h-full inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
          <div
            className="
        w-full h-full sm:w-[95%] sm:h-[95%]
        rounded-none sm:rounded-2xl
        border border-slate-200 dark:border-slate-800
        bg-white dark:bg-[#020617]
        p-4 shadow-xl relative
      "
          >
            {/* close button */}
            <button
              onClick={() => setBarFullscreen(false)}
              className="absolute right-4 top-4 p-2 rounded-lg text-zinc-500 hover:bg-surface-hover hover:text-foreground transition z-50 focus:outline-none"
            >
              <X />
            </button>

            {/* SAME bar card content */}
            <div className="h-full flex flex-col">
              {/* header */}
              <div className="mb-3 relative">
                <div className="mb-2">
                  <h2 className="text-xl font-bold text-foreground">Income vs Expense</h2>
                  <p className="text-sm text-zinc-500">Monthly comparison</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pr-12">
                  <span
                    className={`text-sm font-medium ${latestGrowth > 0
                      ? "text-green-600"
                      : latestGrowth < 0
                        ? "text-red-600"
                        : "text-slate-400"
                      }`}
                  >
                    {latestGrowth > 0 && "▲"}
                    {latestGrowth < 0 && "▼"} {latestGrowth}%
                  </span>

                  <div className="relative">
                    <select
                      value={currentYear}
                      onChange={(e) => onYearChange(Number(e.target.value))}
                      className="appearance-none rounded-xl border border-border bg-surface px-3 py-1.5 pr-8 text-sm text-foreground shadow-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                    >
                      {years.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">
                      ▼
                    </span>
                  </div>

                  <div className="flex rounded-lg border border-border overflow-hidden shadow-sm">
                    {[3, 6, 12].map((r) => (
                      <button
                        key={r}
                        onClick={() => onRangeChange(r as any)}
                        className={`px-3 py-1 text-sm font-medium transition ${currentRange === r
                          ? "bg-primary text-white"
                          : "bg-surface text-zinc-600 hover:bg-surface-hover dark:text-zinc-400"
                          }`}
                      >
                        {r}M
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* chart */}
              <div className="flex-1" onMouseDown={(e) => e.preventDefault()}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyTrends.slice(-currentRange)}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="Income"
                      fill="#22c55e"
                      radius={[6, 6, 0, 0]}
                    />
                    <Bar
                      dataKey="Expense"
                      fill="#ef4444"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= PIE FULLSCREEN ================= */}
      {pieFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
          <div
            className="
        w-full h-full sm:w-[95%] sm:h-[95%]
        rounded-none sm:rounded-2xl
        border border-slate-200 dark:border-slate-800
        bg-white dark:bg-[#020617]
        p-4 shadow-xl relative
      "
          >
            {/* close */}
            <button
              onClick={() => setPieFullscreen(false)}
              className="absolute right-4 top-4 p-2 rounded-lg text-zinc-500 hover:bg-surface-hover hover:text-foreground transition z-50 focus:outline-none"
            >
              <X />
            </button>

            {/* SAME pie card content */}
            <div className="h-full flex flex-col">
              <div className="mb-3 relative">
                <div>
                  <h2 className="text-xl font-bold text-foreground">
                    Category Distribution
                  </h2>
                  <p className="text-sm text-zinc-500">
                    {pieType} by category
                  </p>
                </div>

                <div className="mt-2 flex gap-2">
                  {["Expense", "Income"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setPieType(t as any)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium border transition ${pieType === t
                        ? "bg-primary text-white border-primary"
                        : "bg-surface border-border text-zinc-600 hover:bg-surface-hover dark:text-zinc-400"
                        }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1" onMouseDown={(e) => e.preventDefault()}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={90}
                      outerRadius={150}
                      paddingAngle={2}
                    >
                      {pieData.map((_: any, i: number) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
