"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function CommandBar() {
  const [value, setValue] = useState("");
  const [listening, setListening] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    // In a full build this would parse natural language
    // e.g. "split 300 into 3" → open Router with prefilled plan
    console.log("Command:", value);
    setValue("");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 max-w-2xl mx-6"
    >
      <div className="relative group">
        <div className="absolute -inset-[1px] bg-gradient-to-r from-red-600/50 via-transparent to-cyan-500/50 rounded-full blur-sm opacity-70 group-hover:opacity-100 transition duration-500" />
        <div className="relative flex items-center bg-black/70 backdrop-blur-xl border border-white/10 rounded-full overflow-hidden">
          <div className="pl-5 pr-2">
            <Sparkles
              size={16}
              className={`text-cyan-400 ${listening ? "animate-pulse" : ""}`}
            />
          </div>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setListening(true)}
            onBlur={() => setListening(false)}
            placeholder="Command VLADEVIL…  try “split 420 into 3”"
            className="flex-1 bg-transparent py-3.5 pr-6 text-sm text-white placeholder:text-white/25 focus:outline-none tracking-wide"
          />
        </div>
      </div>
    </motion.form>
  );
}
