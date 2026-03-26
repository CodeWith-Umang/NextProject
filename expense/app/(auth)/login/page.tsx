"use client";
import {
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [show, setShow] = useState(false);
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [loading, setLoading] = useState(false);

  const [popup, setPopup] = useState<{
    message: string;
    type: "error" | "success";
  } | null>(null);

  // Redirection logic
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard");
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // reset errors
    setEmailError("");
    setPasswordError("");
    setTimeout(() => {
      setPopup(null);
    }, 3500);

    // validation
    if (!email.includes("@")) {
      setEmailError("Please enter a valid email address");
      return;
    }

    if (password.length < 2) {
      setPasswordError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      console.log("url", process.env.NEXT_PUBLIC_BASE_URL);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: email,
            password,
          }),
        },
      );

      if (!res.ok) {
        throw new Error("Invalid username or password");
      }

      const data = await res.json();
      localStorage.setItem("token", data.access_token ?? data.token);

      // redirect after 2 seconds
      setTimeout(() => {
        router.push("/dashboard");
      }, 500);
    } catch (err: any) {
      setPopup({
        message: err.message || "Invalid username or password",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* LEFT SIDE */}
      <div className="relative hidden lg:flex flex-col justify-between p-16 bg-slate-50 border-r border-slate-100">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-indigo-600/5 rounded-full blur-[100px]" />

        <Link href="/" className="relative z-10 flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
            ₹
          </div>
          <span className="text-xl font-bold text-slate-900">ExpenseFlow</span>
        </Link>

        <div className="my-auto relative z-10">
          <h1 className="text-5xl font-bold text-slate-900 leading-tight">
            Master your money,
            <br />
            <span className="text-indigo-600">design your future.</span>
          </h1>

          <div className="flex gap-6 mt-10">
            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                <TrendingUp size={18} />
              </div>
              <span className="font-medium">Advanced Analytics</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                <ShieldCheck size={18} />
              </div>
              <span className="font-medium">Secure Storage</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-400 relative z-10 font-medium">© 2026 ExpenseFlow Inc.</p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col justify-center items-center p-8 lg:p-12 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link href="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
              ₹
            </div>
            <span className="font-bold text-slate-900">ExpenseFlow</span>
          </Link>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-slate-500 mt-2 font-medium">
              Please enter your details to access your dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="finance@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all text-sm"
                />
              </div>

              {/* EMAIL ERROR */}
              {emailError && (
                <p className="mt-1.5 text-xs text-red-600 font-medium">{emailError}</p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* PASSWORD ERROR */}
              {passwordError && (
                <p className="mt-1.5 text-xs text-red-600 font-medium">{passwordError}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95 disabled:opacity-60 disabled:active:scale-100"
            >
              {loading ? "Signing in..." : "Sign In"} <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-600 font-medium">
            Don’t have an account?{" "}
            <Link
              href="/Register"
              className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors underline-offset-4 hover:underline"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>

      {/* POPUP MESSAGE */}
      {popup && (
        <div className="fixed top-0 left-0 w-full z-50 flex justify-center">
          <div
            className={`
        mt-6 px-6 py-4 rounded-2xl shadow-xl
        w-[90%] max-w-md text-center
        animate-slide-down
        ${popup.type === "error"
                ? "bg-red-50 border border-red-200"
                : "bg-emerald-50 border border-emerald-200"
              }
      `}
          >
            <h3
              className={`text-lg font-semibold mb-1
          ${popup.type === "error" ? "text-red-700" : "text-emerald-700"}
        `}
            >
              {popup.type === "error" ? "Login Failed" : "Login Successful"}
            </h3>

            <p className="text-sm text-slate-600">{popup.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
