"use client";

import { useState, useEffect } from "react";
import { User, CheckCircle2, AlertCircle, X } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-slide-down">
      {/* ================= Header ================= */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Settings
        </h1>
        <p className="text-sm text-zinc-500 mt-1">
          Manage your account profile
        </p>
      </div>

      {/* ================= Content ================= */}
      <ProfileTab isActive={true} />
    </div>
  );
}

/* ================= PROFILE TAB ================= */


function getUserIdFromToken() {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem("token");
  // token get successfully here
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    console.log("id: ", payload.id)
    return payload.id;
  } catch {
    return null;
  }
}

function ProfileTab({ isActive }: { isActive?: boolean }) {
  const [form, setForm] = useState({
    userName: "",
    emailAddress: "",
    mobileNo: "",
    profileImage: "",
  });

  const [initialForm, setInitialForm] = useState(form);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const userId = getUserIdFromToken();

  // fetch user
  useEffect(() => {
    async function fetchUser() {
      if (!userId) return;

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/users/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        const data = await res.json();

        console.log(data)

        const fetchedData = {
          userName: data.userName || "",
          emailAddress: data.emailAddress || "",
          mobileNo: data.mobileNo || "",
          profileImage: data.profileImage ? `${process.env.NEXT_PUBLIC_BASE_URL}/${data.profileImage}` : "",
        };
        setForm(fetchedData);
        setInitialForm(fetchedData);
      } catch {
        setMessage({ type: "error", text: "Failed to load profile" });
      }
    }

    fetchUser();
  }, [userId]);

  function handleChange(name: string, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function processFile(selectedFile: File) {
    if (!selectedFile.type.startsWith("image/")) {
      setMessage({ type: "error", text: "Only image files are allowed" });
      return;
    }
    if (selectedFile.size > 2 * 1024 * 1024) {
      setMessage({ type: "error", text: "File size exceeds 2MB limit" });
      return;
    }
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (selected) {
      processFile(selected);
    }
  }

  // --- Drag and Drop Handlers ---
  function handleDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      processFile(droppedFile);
    }
  }

  // --- Paste Handler ---
  useEffect(() => {
    function handlePaste(e: ClipboardEvent) {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const pastedFile = item.getAsFile();
          if (pastedFile) {
            processFile(pastedFile);
            break; // only take the first image
          }
        }
      }
    }
    if (isActive) {
      window.addEventListener("paste", handlePaste);
    }

    return () => {
      window.removeEventListener("paste", handlePaste);
    };
  }, [isActive]);

  async function handleSave() {
    if (!userId) return;

    const hasChanges =
      form.userName !== initialForm.userName ||
      form.emailAddress !== initialForm.emailAddress ||
      form.mobileNo !== initialForm.mobileNo ||
      file !== null;

    if (!hasChanges) {
      setMessage({ type: "error", text: "No changes detected." });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("userName", form.userName);
      formData.append("emailAddress", form.emailAddress);
      formData.append("mobileNo", form.mobileNo);

      if (file) {
        formData.append("file", file);
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/users/${userId}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: formData,
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Update failed");
      }

      const updatedData = data; // backend returns updated user
      const newForm = {
        userName: updatedData.userName || form.userName,
        emailAddress: updatedData.emailAddress || form.emailAddress,
        mobileNo: updatedData.mobileNo || form.mobileNo,
        profileImage: updatedData.profileImage ? `${process.env.NEXT_PUBLIC_BASE_URL}/${updatedData.profileImage}` : form.profileImage,
      };

      setForm(newForm);
      setInitialForm(newForm);
      setMessage({ type: "success", text: "Profile updated successfully 🎉" });
      setFile(null);
      setPreview(null);
    } catch (err: any) {
      setMessage({
        type: "error",
        text: err.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-surface shadow-sm p-6">
      <Toast message={message} onClose={() => setMessage(null)} />

      <div className="mb-6">
        <h2 className="font-semibold text-foreground tracking-tight">
          Profile Information
        </h2>
        <p className="text-sm text-zinc-500 mt-0.5">
          Update your personal details
        </p>
      </div>

      {/* avatar upload area */}
      <div
        className={`flex items-center gap-6 mb-8 p-4 rounded-2xl border-2 border-dashed transition-all ${isDragging
          ? "border-primary bg-primary/10"
          : "border-border bg-transparent hover:border-primary/50 hover:bg-primary/5"
          }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold overflow-hidden border-2 border-border shrink-0">
          {preview || form.profileImage ? (
            <img src={preview || form.profileImage} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            form.userName?.slice(0, 2).toUpperCase() || "U"
          )}
        </div>

        <div className="flex-1">
          <input
            type="file"
            accept="image/jpeg, image/png, image/webp"
            onChange={handleFileChange}
            id="avatar-upload"
            className="hidden"
          />
          <label
            htmlFor="avatar-upload"
            className="inline-block px-4 py-2 bg-background border border-border rounded-xl text-sm font-semibold text-foreground hover:bg-primary/10 cursor-pointer shadow-sm transition-colors mb-2"
          >
            Choose new image
          </label>
          <p className="text-xs text-zinc-500">
            JPG, PNG, WEBP. Max 2MB. <br className="hidden sm:block" />
            <span className="font-medium text-zinc-400">Drag & drop or paste an image here.</span>
          </p>
        </div>
      </div>

      {/* form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field
          label="Full Name"
          value={form.userName}
          onChange={(v: any) => handleChange("userName", v)}
        />
        <Field
          label="Email Address"
          value={form.emailAddress}
          onChange={(v: any) => handleChange("emailAddress", v)}
        />
        <Field
          label="Mobile Number"
          value={form.mobileNo}
          onChange={(v: any) => handleChange("mobileNo", v)}
        />
      </div>

      <div className="flex justify-end mt-6">
        <button
          onClick={handleSave}
          disabled={loading}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl text-sm font-medium shadow-sm transition disabled:opacity-50 hover:-translate-y-0.5 active:translate-y-0"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

/* ================= SMALL COMPONENTS ================= */

function Field({ label, value, onChange, type = "text", disabled }: any) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-foreground">
        {label}
      </label>
      <input
        type={type}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        className="w-full rounded-xl bg-background border border-border hover:border-primary/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none px-4 py-2.5 text-sm text-foreground shadow-sm transition-all"
      />
    </div>
  );
}

function Toast({ message, onClose }: { message: { type: "success" | "error"; text: string } | null; onClose: () => void }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      className={`fixed top-24 right-8 z-50 flex items-center gap-4 px-5 py-4 rounded-2xl shadow-2xl border backdrop-blur-xl transition-all animate-slide-down min-w-[320px] ${message.type === "success"
        ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-200/60 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300"
        : "bg-red-50/80 dark:bg-red-950/40 border-red-200/60 dark:border-red-800/60 text-red-800 dark:text-red-300"
        }`}
    >
      <div
        className={`shrink-0 p-2 rounded-full ${message.type === "success"
          ? "bg-emerald-100/80 dark:bg-emerald-800/50"
          : "bg-red-100/80 dark:bg-red-800/50"
          }`}
      >
        {message.type === "success" ? (
          <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400" />
        ) : (
          <AlertCircle size={18} className="text-red-600 dark:text-red-400" />
        )}
      </div>

      <span className="text-sm font-semibold flex-1 tracking-tight">
        {message.text}
      </span>

      <button
        onClick={onClose}
        className="shrink-0 p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors ml-2"
      >
        <span className="sr-only">Close</span>
        <X size={16} className="opacity-70 hover:opacity-100" />
      </button>
    </div>
  );
}
