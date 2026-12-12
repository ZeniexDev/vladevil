"use client";

import { motion } from "framer-motion";

export function StatusRing() {
  return (
    <div className="relative flex items-center gap-4">
      <div className="relative w-14 h-14">
        {/* Outer rotating ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-cyan-400/50"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        {/* Inner counter-rotating ring */}
        <motion.div
          className="absolute inset-2 rounded-full border border-red-500/40"
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
        {/* Core */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee] animate-pulse" />
        </div>
      </div>

      <div>
        <div className="text-xs tracking-[0.35em] text-cyan-300/90 font-medium">
          VLADEVIL
        </div>
        <div className="text-[10px] text-red-400/70 tracking-[0.25em] mt-0.5">
          SYSTEM ONLINE
        </div>
      </div>
    </div>
  );
}
