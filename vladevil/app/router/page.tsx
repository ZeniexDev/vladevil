"use client";

import { useState } from "react";
import { GlassPanel } from "@/components/GlassPanel";
import { RouteVisualizer } from "@/components/RouteVisualizer";
import { RoutePlan, RoutePath } from "@/lib/types";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function RouterPage() {
  const [total, setTotal] = useState(300);
  const [splits, setSplits] = useState("50,30,20");
  const [path, setPath] = useState<RoutePath>("standard");
  const [plan, setPlan] = useState<RoutePlan | null>(null);

  const buildPlan = () => {
    const parts = splits
      .split(",")
      .map((s) => parseFloat(s.trim()))
      .filter((n) => !isNaN(n) && n > 0);

    if (parts.length === 0) return;

    const sum = parts.reduce((a, b) => a + b, 0);

    const legs = parts.map((p, i) => ({
      id: `leg-${i}`,
      amount: Math.round((total * p) / sum),
      percentage: Math.round((p / sum) * 100),
      destination:
        path === "via_monero"
          ? `XMR → Final Allowlist ${1000 + i}`
          : `0xAllowlist…${1000 + i}`,
      status: "ready" as const,
      via: path === "via_monero" ? "Monero conversion hop" : "Direct venue hop",
    }));

    setPlan({
      id: crypto.randomUUID(),
      total,
      path,
      legs,
      createdAt: new Date().toISOString(),
      note:
        path === "via_monero"
          ? "Path includes explicit Monero conversion leg. All hops remain fully visible and logged."
          : "Standard transparent multi-leg route. All hops visible and allowlisted.",
    });
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-light tracking-wide">Treasury Router</h1>
        <p className="text-sm text-white/40 mt-1">
          Choose your path. Every hop stays visible, allowlisted, and written to the audit log.
        </p>
      </div>

      {/* PATH SELECTOR */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <button
          onClick={() => setPath("standard")}
          className={cn(
            "rounded-2xl p-5 text-left transition border",
            path === "standard"
              ? "border-cyan-400/50 bg-cyan-400/5 shadow-[0_0_25px_rgba(34,211,238,0.15)]"
              : "border-white/10 bg-white/5 hover:border-white/20"
          )}
        >
          <div className="text-[10px] tracking-widest text-white/40 mb-2">PATH A</div>
          <div className="text-lg font-medium tracking-wide">Standard Transparent</div>
          <div className="text-sm text-white/50 mt-1">
            Direct multi-venue / multi-leg. Full visibility.
          </div>
        </button>

        <button
          onClick={() => setPath("via_monero")}
          className={cn(
            "rounded-2xl p-5 text-left transition border",
            path === "via_monero"
              ? "border-red-500/50 bg-red-500/5 shadow-[0_0_25px_rgba(255,26,60,0.15)]"
              : "border-white/10 bg-white/5 hover:border-white/20"
          )}
        >
          <div className="text-[10px] tracking-widest text-white/40 mb-2">PATH B</div>
          <div className="text-lg font-medium tracking-wide">Via Monero Conversion</div>
          <div className="text-sm text-white/50 mt-1">
            Explicit conversion hop through Monero, then to final allowlisted destination.
          </div>
        </button>
      </div>

      {/* Amount + Splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <GlassPanel>
          <label className="text-[10px] tracking-widest text-white/40">TOTAL AMOUNT</label>
          <input
            type="number"
            value={total}
            onChange={(e) => setTotal(Number(e.target.value))}
            className="w-full mt-2 bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-2xl font-light focus:outline-none focus:border-cyan-400/50"
          />
        </GlassPanel>

        <GlassPanel className="lg:col-span-2">
          <label className="text-[10px] tracking-widest text-white/40">
            SPLIT RATIOS (comma separated)
          </label>
          <div className="flex gap-3 mt-2">
            <input
              value={splits}
              onChange={(e) => setSplits(e.target.value)}
              placeholder="50,30,20"
              className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400/50"
            />
            <button
              onClick={buildPlan}
              className="px-6 py-3 rounded-lg bg-red-600/80 hover:bg-red-500 transition text-sm tracking-wider"
            >
              BUILD ROUTE
            </button>
          </div>
        </GlassPanel>
      </div>

      {plan && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Path badge */}
          <div className="flex justify-center mb-6">
            <div
              className={cn(
                "px-5 py-2 rounded-full text-xs tracking-widest border",
                plan.path === "via_monero"
                  ? "border-red-500/40 text-red-300 bg-red-500/10"
                  : "border-cyan-400/40 text-cyan-300 bg-cyan-400/10"
              )}
            >
              {plan.path === "via_monero"
                ? "ACTIVE PATH → VIA MONERO CONVERSION"
                : "ACTIVE PATH → STANDARD TRANSPARENT"}
            </div>
          </div>

          <RouteVisualizer plan={plan} />

          <div className="mt-8 flex justify-center">
            <button className="px-8 py-3 rounded-full border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 transition tracking-widest text-sm">
              CONFIRM & PREPARE TRANSACTION
            </button>
          </div>

          <p className="text-center text-[11px] text-white/30 mt-4 tracking-wide max-w-xl mx-auto">
            {plan.note}
            <br />
            Live execution remains disabled until credentials and feature flags are enabled.
          </p>
        </motion.div>
      )}
    </div>
  );
}
