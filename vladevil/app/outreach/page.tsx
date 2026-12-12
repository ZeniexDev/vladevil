"use client";

import { GlassPanel } from "@/components/GlassPanel";

export default function OutreachPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-light tracking-wide mb-2">Outreach</h1>
      <p className="text-sm text-white/40 mb-8">
        Strict opt-in only. Delivery stays simulated until you enable credentials.
      </p>

      <div className="space-y-6">
        <GlassPanel>
          <h2 className="text-sm tracking-widest text-cyan-300 mb-4">RECIPIENTS (CSV)</h2>
          <div className="border border-dashed border-white/15 rounded-xl p-10 text-center text-white/30 text-sm">
            Drop CSV with consent timestamp column
          </div>
        </GlassPanel>

        <GlassPanel>
          <h2 className="text-sm tracking-widest text-cyan-300 mb-4">MESSAGE</h2>
          <textarea
            rows={6}
            placeholder="Write the letter or voice script…"
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/40"
          />
        </GlassPanel>

        <div className="flex gap-4">
          <button className="flex-1 py-3 rounded-xl border border-white/15 text-sm tracking-wider hover:bg-white/5 transition">
            SIMULATE EMAIL
          </button>
          <button className="flex-1 py-3 rounded-xl border border-white/15 text-sm tracking-wider hover:bg-white/5 transition">
            SIMULATE VOICE
          </button>
        </div>
      </div>
    </div>
  );
}
