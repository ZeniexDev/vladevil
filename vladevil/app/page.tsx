"use client";

import { useEffect, useState } from "react";
import { PinLock } from "@/components/PinLock";
import { GlassPanel } from "@/components/GlassPanel";
import { isUnlocked } from "@/lib/vault";
import Link from "next/link";
import {
  Shield,
  Send,
  Rocket,
  GitBranch,
  Settings,
  Activity,
} from "lucide-react";

export default function CommandCenter() {
  const [ready, setReady] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    setUnlocked(isUnlocked());
    setReady(true);
  }, []);

  if (!ready) return null;

  if (!unlocked) {
    return <PinLock onUnlock={() => setUnlocked(true)} />;
  }

  const modules = [
    {
      title: "Vault",
      desc: "Local PIN • Auto-lock • Audit",
      href: "/vault",
      icon: Shield,
      color: "text-cyan-400",
    },
    {
      title: "Outreach",
      desc: "Opt-in email & voice",
      href: "/outreach",
      icon: Send,
      color: "text-red-400",
    },
    {
      title: "Launch",
      desc: "Token monitor & take-profit alerts",
      href: "/launch",
      icon: Rocket,
      color: "text-cyan-400",
    },
    {
      title: "Router",
      desc: "Transparent multi-leg routing",
      href: "/router",
      icon: GitBranch,
      color: "text-red-400",
    },
    {
      title: "Security",
      desc: "Allowlist • Credentials • Flags",
      href: "/security",
      icon: Settings,
      color: "text-cyan-400",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-light tracking-wide text-white/90">
          Command Center
        </h1>
        <p className="text-sm text-white/40 mt-2 tracking-wide">
          All systems sealed. Credentials remain under operator control.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {modules.map((m, i) => (
          <Link key={m.title} href={m.href}>
            <GlassPanel delay={i * 0.08} className="hover:border-cyan-400/30 transition cursor-pointer h-full">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl bg-white/5 ${m.color}`}>
                  <m.icon size={22} />
                </div>
                <div>
                  <div className="text-lg font-medium tracking-wide">{m.title}</div>
                  <div className="text-sm text-white/40 mt-1">{m.desc}</div>
                </div>
              </div>
            </GlassPanel>
          </Link>
        ))}
      </div>

      {/* Status strip */}
      <GlassPanel className="mt-8 flex items-center justify-between" delay={0.4}>
        <div className="flex items-center gap-3">
          <Activity size={16} className="text-cyan-400" />
          <span className="text-sm text-white/60">System status</span>
        </div>
        <div className="flex gap-6 text-xs tracking-widest">
          <span className="text-cyan-300">VAULT SECURE</span>
          <span className="text-white/30">ROUTING SIMULATED</span>
          <span className="text-white/30">OUTREACH SIMULATED</span>
        </div>
      </GlassPanel>
    </div>
  );
}
