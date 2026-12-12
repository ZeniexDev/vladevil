"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  cyan?: boolean;
  delay?: number;
}

export function GlassPanel({ children, className, cyan = false, delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "rounded-2xl p-5",
        cyan ? "glass-cyan" : "glass",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
