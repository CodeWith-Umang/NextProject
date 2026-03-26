"use client";

import { useEffect, useState } from "react";

import DashboardOverview from "@/components/dashboard/DashboardOverview";
import DashboardCharts from "@/components/dashboard/DashboardCharts";
import RecentTransactions from "@/components/dashboard/RecentTransactions";

import Skeleton from "@/components/ui/Skeleton";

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

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [year, setYear] = useState(new Date().getFullYear());
  const [range, setRange] = useState(6);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const userId = getUserIdFromToken();
      if (!userId) {
        // Redirect to login or handle error
        return;
      }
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
      console.error("Failed to fetch dashboard stats", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [year]);

  if (loading && !stats) {
    return (
      <div className="space-y-6">
        {/* Overview skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>

        {/* Charts skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Skeleton className="h-[360px] lg:col-span-2 rounded-2xl" />
          <Skeleton className="h-[360px] rounded-2xl" />
        </div>

        {/* Transactions skeleton */}
        <div className="rounded-2xl border border-border bg-surface shadow-sm p-4 space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-12" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 ">
      <DashboardOverview stats={stats?.overview} />
      <DashboardCharts
        monthlyTrends={stats?.monthlyTrends}
        categoryDistribution={stats?.categoryDistribution}
        onYearChange={setYear}
        onRangeChange={setRange}
        currentYear={year}
        currentRange={range}
      />
      <RecentTransactions transactions={stats?.recentTransactions} />
    </div>
  );
}
