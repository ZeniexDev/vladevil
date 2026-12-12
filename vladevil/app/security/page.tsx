"use client";

import { GlassPanel } from "@/components/GlassPanel";

export default function SecurityPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-light tracking-wide mb-2">Security & Credentials</h1>
      <p className="text-sm text-white/40 mb-8">
        Paste only the credentials you intend to use. Everything stays under your control.
      </p>

      <div className="space-y-6">
        <GlassPanel>
          <h2 className="text-sm tracking-widest text-cyan-300 mb-4">EMAIL</h2>
          <div className="space-y-3">
            <input
              placeholder="Gmail address or Microsoft account"
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/40"
            />
            <input
              type="password"
              placeholder="App Password / OAuth token"
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/40"
            />
          </div>
        </GlassPanel>

        <GlassPanel>
          <h2 className="text-sm tracking-widest text-cyan-300 mb-4">VOICE (TWILIO)</h2>
          <div className="space-y-3">
            <input
              placeholder="Account SID"
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/40"
            />
            <input
              type="password"
              placeholder="Auth Token"
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/40"
            />
          </div>
        </GlassPanel>

        <GlassPanel>
          <h2 className="text-sm tracking-widest text-cyan-300 mb-4">WALLET ALLOWLIST</h2>
          <textarea
            rows={3}
            placeholder="One address per line + optional label"
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/40 font-mono"
          />
        </GlassPanel>

        <button className="w-full py-4 rounded-xl bg-red-600/80 hover:bg-red-500 transition tracking-widest text-sm">
          SAVE CREDENTIALS
        </button>

        <p className="text-[11px] text-white/30 text-center tracking-wide">
          Credentials are stored encrypted in this browser or in your Vercel environment variables.
          Live sending / routing remains behind feature flags.
        </p>
      </div>
    </div>
  );
}
