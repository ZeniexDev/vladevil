"use client";

import { motion } from "framer-motion";
import { RoutePlan } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  plan: RoutePlan;
}

export function RouteVisualizer({ plan }: Props) {
  const isMonero = plan.path === "via_monero";

  return (
    <div className="relative py-8">
      {/* Source */}
      <div className="flex justify-center mb-6">
        <div className="glass px-6 py-3 rounded-xl text-center">
          <div className="text-[10px] tracking-widest text-white/40 mb-1">SOURCE</div>
          <div className="text-2xl font-light text-neon-cyan">${plan.total}</div>
        </div>
      </div>

      {/* Optional Monero hop indicator */}
      {isMonero && (
        <div className="flex justify-center mb-8">
          <div className="flex flex-col items-center">
            <div className="w-px h-8 bg-gradient-to-b from-cyan-400/40 to-red-500/50" />
            <div className="px-5 py-2 rounded-full border border-red-500/40 bg-red-500/10 text-xs tracking-widest text-red-300">
              MONERO CONVERSION HOP
            </div>
            <div className="w-px h-8 bg-gradient-to-b from-red-500/50 to-white/10" />
          </div>
        </div>
      )}

      {!isMonero && (
        <div className="absolute left-1/2 top-24 w-px h-12 bg-gradient-to-b from-cyan-400/50 to-red-500/30" />
      )}

      {/* Legs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        {plan.legs.map((leg, i) => (
          <motion.div
            key={leg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 * i }}
            className={cn(
              "glass rounded-2xl p-5 relative overflow-hidden",
              isMonero && "border-red-500/20"
            )}
          >
            <div
              className={cn(
                "absolute top-0 left-0 w-full h-0.5",
                isMonero
                  ? "bg-gradient-to-r from-transparent via-red-500/70 to-transparent"
                  : "bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
              )}
            />

            <div className="text-[10px] tracking-widest text-white/40 mb-2">
              LEG {i + 1}
            </div>
            <div className="text-3xl font-light text-neon-red mb-1">
              ${leg.amount}
            </div>
            <div className="text-sm text-white/50 mb-3">{leg.percentage}%</div>

            {leg.via && (
              <div className="text-[10px] tracking-wider text-white/30 mb-2 uppercase">
                {leg.via}
              </div>
            )}

            <div className="text-xs text-cyan-300/70 font-mono truncate">
              {leg.destination}
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div
                className={cn(
                  "w-2 h-2 rounded-full",
                  leg.status === "ready"
                    ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                    : "bg-white/20"
                )}
              />
              <span className="text-[10px] tracking-wider uppercase text-white/40">
                {leg.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
