"use client";

import {
  ArrowRight,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Check,
  Phone,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  // form values
  const [userName, setUserName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [mobileNo, setMobileNo] = useState("");

  // field errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // popup
  const [popup, setPopup] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Redirection logic
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard");
    }
  }, [router]);

  /* ================= validation (DTO aligned) ================= */

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!userName.trim()) newErrors.userName = "User name is required";
    else if (userName.length < 2 || userName.length > 250)
      newErrors.userName = "User name must be between 2 and 250 characters";

    if (!emailAddress.trim())
      newErrors.emailAddress = "Email address is required";
    else if (!/^\S+@\S+\.\S+$/.test(emailAddress))
      newErrors.emailAddress = "Please enter a valid email address";

    if (!password) newErrors.password = "Password is required";
    else if (password.length < 8 || password.length > 50)
      newErrors.password = "Password must be between 8 and 50 characters";

    if (!mobileNo) newErrors.mobileNo = "Mobile number is required";
    else if (!/^[0-9]{10,15}$/.test(mobileNo))
      newErrors.mobileNo = "Mobile number must contain 10 to 15 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ================= submit ================= */

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setPopup(null);

    if (!validate()) return;

    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName,
          emailAddress,
          password,
          mobileNo,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        // backend validation (class-validator)
        if (Array.isArray(data?.message)) {
          const backendErrors: Record<string, string> = {};
          data.message.forEach((msg: string) => {
            if (msg.toLowerCase().includes("user"))
              backendErrors.userName = msg;
            if (msg.toLowerCase().includes("email"))
              backendErrors.emailAddress = msg;
            if (msg.toLowerCase().includes("password"))
              backendErrors.password = msg;
            if (msg.toLowerCase().includes("mobile"))
              backendErrors.mobileNo = msg;
          });
          setErrors(backendErrors);
          return;
        }

        setPopup({
          type: "error",
          message: data.message || "Registration failed",
        });

        setTimeout(() => setPopup(null), 3500);
        return;
      }

      setPopup({
        type: "success",
        message: "Account created successfully 🎉",
      });

      setTimeout(() => {
        setPopup(null);
        router.push("/login");
      }, 2000);
    } catch {
      setPopup({
        type: "error",
        message: "Something went wrong",
      });
      setTimeout(() => setPopup(null), 3500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* ===== LEFT: BRANDING===== */}
      <div className="relative hidden lg:flex flex-col justify-between p-16 bg-slate-50 border-r border-slate-100 overflow-hidden">
        <div className="absolute top-1/4 left-10 w-80 h-80 bg-indigo-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-600/5 rounded-full blur-[100px] translate-y-1/3 translate-x-1/4" />

        <Link href="/" className="relative z-10 flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
            ₹
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">
            ExpenseFlow
          </span>
        </Link>

        <div className="relative z-10 my-auto">
          <h1 className="text-5xl font-bold text-slate-900 leading-tight mb-8">
            Start your financial <br />
            <span className="text-indigo-600">growth journey.</span>
          </h1>

          <ul className="space-y-6 mb-10">
            {[
              "Track expenses automatically with AI",
              "Real-time budget notifications",
              "Advanced PDF & CSV financial reports",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-4 text-slate-600 font-medium"
              >
                <div className="w-6 h-6 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100">
                  <Check size={14} strokeWidth={3} />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-sm font-semibold text-slate-400">
          Trusted by over 50,000+ financial masters worldwide.
        </p>
      </div>

      {/* ===== RIGHT: REGISTER FORM ===== */}
      <div className="flex flex-col justify-center items-center p-8 lg:p-12 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link href="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
              ₹
            </div>
            <span className="font-bold text-slate-900">ExpenseFlow</span>
          </Link>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              Create account
            </h2>
            <p className="text-slate-500 mt-2 font-medium">
              Join us to start mastering your finances today.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="your name"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all text-sm"
                />
              </div>
              {errors.userName && (
                <p className="mt-1.5 text-xs text-red-600 font-medium">
                  {errors.userName}
                </p>
              )}
            </div>

            {/* Email */}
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
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  placeholder="finance@example.com"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all text-sm"
                />
              </div>
              {errors.emailAddress && (
                <p className="mt-1.5 text-xs text-red-600 font-medium">
                  {errors.emailAddress}
                </p>
              )}
            </div>

            {/* Password */}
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
                  placeholder="Create a strong password"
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
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-600 font-medium">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Mobile Number
              </label>
              <div className="relative">
                <Phone
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  value={mobileNo}
                  onChange={(e) => setMobileNo(e.target.value)}
                  placeholder="9876543210"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition-all text-sm"
                />
              </div>
              {errors.mobileNo && (
                <p className="mt-1.5 text-xs text-red-600 font-medium">
                  {errors.mobileNo}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-2xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95 disabled:opacity-60 disabled:active:scale-100"
            >
              {loading ? "Creating..." : "Create Account"}{" "}
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-600 font-medium">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors underline-offset-4 hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>

      {/* ===== POPUP ===== */}
      {popup && (
        <div className="fixed top-0 left-0 w-full z-50 flex justify-center">
          <div
            className={`mt-6 px-6 py-4 rounded-2xl shadow-xl w-[90%] max-w-md text-center animate-slide-down
            ${
              popup.type === "error"
                ? "bg-red-50 border border-red-200 text-red-700"
                : "bg-emerald-50 border border-emerald-200 text-emerald-700"
            }`}
          >
            <h3 className="text-lg font-semibold mb-1">
              {popup.type === "error"
                ? "Registration Failed"
                : "Registration Successful"}
            </h3>
            <p className="text-sm">{popup.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
