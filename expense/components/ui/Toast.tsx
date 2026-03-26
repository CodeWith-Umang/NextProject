import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, X } from "lucide-react";
import { useEffect } from "react";

export default function Toast({
    message,
    onClose,
}: {
    message: { type: "success" | "error"; text: string } | null;
    onClose: () => void;
}) {
    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                onClose();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [message, onClose]);

    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                    transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                    }}
                    className={`fixed top-24 right-8 z-[100] flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl backdrop-blur-xl border ${message.type === "success"
                            ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400 dark:bg-emerald-500/10"
                            : "bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-400 dark:bg-red-500/10"
                        }`}
                >
                    {message.type === "success" ? (
                        <CheckCircle2 className="w-5 h-5" />
                    ) : (
                        <XCircle className="w-5 h-5" />
                    )}

                    <p className="font-medium pr-2 text-sm">{message.text}</p>

                    <button
                        onClick={onClose}
                        className="p-1 -mr-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                        <X className="w-4 h-4 opacity-70" />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
