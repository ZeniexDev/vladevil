"use client";

import { GlassPanel } from "@/components/GlassPanel";

export default function LaunchPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-light tracking-wide mb-2">Launch Monitor</h1>
      <p className="text-sm text-white/40 mb-8">
        Token tracking and take-profit alerts. Execution remains operator-controlled.
      </p>

      <div className="space-y-6">
        <GlassPanel>
          <h2 className="text-sm tracking-widest text-cyan-300 mb-4">TOKEN</h2>
          <input
            placeholder="Token address or symbol"
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/40"
          />
        </GlassPanel>

        <GlassPanel>
          <h2 className="text-sm tracking-widest text-cyan-300 mb-4">TAKE-PROFIT LEVELS</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              placeholder="Price target"
              className="bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/40"
            />
            <input
              type="number"
              placeholder="% of position"
              className="bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/40"
            />
          </div>
          <p className="text-[11px] text-white/30 mt-3">
            Alert only by default. Semi-auto sell requires explicit confirmation.
          </p>
        </GlassPanel>

        <button className="w-full py-3 rounded-xl bg-red-600/80 hover:bg-red-500 transition tracking-widest text-sm">
          SET MONITOR
        </button>
      </div>
    </div>
  );
}
