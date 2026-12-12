"use client";

import { GlassPanel } from "@/components/GlassPanel";
import { lock } from "@/lib/vault";
import { useRouter } from "next/navigation";

export default function VaultPage() {
  const router = useRouter();

  const handleLock = () => {
    lock();
    router.push("/");
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-light tracking-wide mb-2">Vault</h1>
      <p className="text-sm text-white/40 mb-8">
        Local encrypted PIN vault. Nothing leaves this browser.
      </p>

      <div className="space-y-5">
        <GlassPanel>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm tracking-wide">Encryption</div>
              <div className="text-xs text-white/40 mt-1">PBKDF2 310k + AES-GCM</div>
            </div>
            <div className="text-cyan-400 text-sm">ACTIVE</div>
          </div>
        </GlassPanel>

        <GlassPanel>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm tracking-wide">Auto-lock</div>
              <div className="text-xs text-white/40 mt-1">5 minutes of inactivity</div>
            </div>
            <div className="text-cyan-400 text-sm">ENABLED</div>
          </div>
        </GlassPanel>

        <GlassPanel>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm tracking-wide">Audit log</div>
              <div className="text-xs text-white/40 mt-1">Immutable local + optional cloud</div>
            </div>
            <div className="text-white/40 text-sm">READY</div>
          </div>
        </GlassPanel>

        <button
          onClick={handleLock}
          className="w-full py-4 rounded-xl border border-red-500/40 text-red-400 hover:bg-red-500/10 transition tracking-widest text-sm"
        >
          LOCK VAULT NOW
        </button>
      </div>
    </div>
  );
}
