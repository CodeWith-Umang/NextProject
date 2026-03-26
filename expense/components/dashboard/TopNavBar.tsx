"use client";
import {
  Search,
  Moon,
  Sun,
  X,
  User,
  LogOut,
  Settings,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

interface Props {
  collapse: boolean;
  setCollapse: any;
  mobileOpen: boolean;
  setMobileOpen: any;
}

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

export default function TopNavBar({
  collapse,
  setCollapse,
  mobileOpen,
  setMobileOpen,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, systemTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push("/login");
  };

  useEffect(() => {
    const fetchUser = async () => {
      const userId = getUserIdFromToken();
      if (!userId) return;

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/users/${userId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        }
      } catch (err) {
        console.error("Failed to fetch user:", err);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    setMounted(true);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        sticky top-0 z-30 transition-all duration-300
        ${scrolled
          ? "backdrop-blur-xl bg-surface/80 shadow-sm border-b border-border"
          : "bg-background/50 border-b border-transparent backdrop-blur-sm"
        }
      `}
    >
      <div className="flex h-16 items-center justify-between px-4">
        {/* Left */}
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={() => setCollapse((c: boolean) => !c)}
            className="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-surface-hover hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            {collapse ? "☰" : "⟨"}
          </button>

          <div className="hidden sm:flex items-center gap-2 bg-surface text-zinc-500 rounded-lg px-3 py-2 border border-border shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
            <Search size={16} />
            <input
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-64 text-foreground placeholder-zinc-400"
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 relative">
          {mounted && (
            <button
              onClick={() => {
                const currentTheme = theme === "system" ? systemTheme : theme;
                setTheme(currentTheme === "dark" ? "light" : "dark");
              }}
              className="p-2 rounded-lg text-zinc-500 hover:bg-surface-hover hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              {(theme === "system" ? systemTheme : theme) === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          {/* Profile */}
          <div className="relative">
            <div
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={user?.profileImage && process.env.NEXT_PUBLIC_BASE_URL ? `${process.env.NEXT_PUBLIC_BASE_URL.replace('/api', '')}/${user.profileImage}` : "https://i.pravatar.cc/100?img=12"}
                className="h-9 w-9 rounded-full object-cover border border-border shadow-sm"
                alt="profile"
              />
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold leading-tight text-foreground">{user?.userName || 'User'}</p>
                <p className="text-[10px] text-zinc-500 leading-tight">{user?.emailAddress || 'Loading...'}</p>
              </div>
            </div>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl bg-surface shadow-md border border-border overflow-hidden animate-slide-down">
                <div onClick={() => { router.push('/settings'); setShowProfile(false); }} className="p-3 flex items-center gap-2 text-sm text-foreground hover:bg-surface-hover cursor-pointer transition-colors">
                  <User size={16} className="text-zinc-500" /> Profile
                </div>
                <div onClick={() => { router.push('/settings'); setShowProfile(false); }} className="p-3 flex items-center gap-2 text-sm text-foreground hover:bg-surface-hover cursor-pointer transition-colors">
                  <Settings size={16} className="text-zinc-500" /> Settings
                </div>
                <div
                  onClick={handleLogout}
                  className="p-3 flex items-center gap-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer transition-colors border-t border-border"
                >
                  <LogOut size={16} /> Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile search */}
      <div
        className={`sm:hidden transition-all duration-300 ${showSearch ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
          } overflow-hidden`}
      >
        <div className="px-4 pb-3">
          <div className="flex items-center gap-2 rounded-lg bg-surface border border-border px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary">
            <Search size={16} className="text-zinc-500" />
            <input
              placeholder="Search..."
              className="bg-transparent outline-none w-full text-foreground placeholder-zinc-400 text-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
