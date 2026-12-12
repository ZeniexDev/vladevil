"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { hasVault, setupPin, unlock } from "@/lib/vault";

interface Props {
  onUnlock: () => void;
}

export function PinLock({ onUnlock }: Props) {
  const [pin, setPin] = useState("");
  const [mode, setMode] = useState<"setup" | "unlock">("unlock");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMode(hasVault() ? "unlock" : "setup");
  }, []);

  const handleDigit = (d: string) => {
    if (pin.length >= 6) return;
    const next = pin + d;
    setPin(next);
    setError("");

    if (next.length === 6) {
      submit(next);
    }
  };

  const submit = async (fullPin: string) => {
    setLoading(true);
    try {
      if (mode === "setup") {
        const ok = await setupPin(fullPin);
        if (ok) onUnlock();
        else setError("Setup failed");
      } else {
        const ok = await unlock(fullPin);
        if (ok) onUnlock();
        else {
          setError("Invalid PIN");
          setPin("");
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030101]">
      {/* subtle particles */}
      <div className="absolute inset-0 scanlines opacity-40" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Big ring */}
        <div className="relative w-36 h-36 mb-10">
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-cyan-400/40"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-3 rounded-full border border-red-500/30"
            animate={{ rotate: -360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xs tracking-[0.4em] text-cyan-300">VLADEVIL</div>
              <div className="text-[10px] text-red-400/60 mt-1 tracking-widest">
                {mode === "setup" ? "CREATE PIN" : "ENTER PIN"}
              </div>
            </div>
          </div>
        </div>

        {/* PIN dots */}
        <div className="flex gap-4 mb-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`w-3.5 h-3.5 rounded-full border transition-all ${
                i < pin.length
                  ? "bg-cyan-400 border-cyan-400 shadow-[0_0_10px_#22d3ee]"
                  : "border-white/20"
              }`}
            />
          ))}
        </div>

        {error && (
          <div className="text-red-400 text-sm mb-4 tracking-wide">{error}</div>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-4">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map(
            (key) =>
              key === "" ? (
                <div key="empty" />
              ) : (
                <button
                  key={key}
                  disabled={loading}
                  onClick={() => {
                    if (key === "⌫") setPin((p) => p.slice(0, -1));
                    else handleDigit(key);
                  }}
                  className="w-16 h-16 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-cyan-400/40 transition text-xl font-light tracking-wider"
                >
                  {key}
                </button>
              )
          )}
        </div>

        <p className="mt-10 text-[11px] text-white/30 tracking-widest text-center max-w-xs">
          LOCAL VAULT • PBKDF2 + AES-GCM<br />
          PIN NEVER LEAVES THIS BROWSER
        </p>
      </motion.div>
    </div>
  );
}
