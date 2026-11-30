"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Home, Sprout, Users, BarChart3, ClipboardList } from "lucide-react";
import { useI18n } from "@/lib/i18n";

// Five primary destinations — the sweet spot for a bottom bar on ~375px
// devices (iPhone 11 Pro ~= 375x812). Map lives in the mobile header so the
// bar stays breathable instead of cramming six items into the same width.
const tabs = [
  { key: "nav.dashboard", href: "/dashboard", icon: Home },
  { key: "nav.plantations", href: "/plantations", icon: Sprout },
  { key: "nav.teams", href: "/team", icon: Users },
  { key: "nav.entries", href: "/daily-entries", icon: ClipboardList },
  { key: "nav.reports", href: "/reports", icon: BarChart3 },
] as const;

export default function BottomTabBar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { t } = useI18n();

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-[var(--z-nav)] flex items-stretch"
      style={{
        background: "var(--bg-nav)",
        borderTop: "1px solid var(--border-nav)",
        boxShadow: "0 -4px 24px rgba(0, 0, 0, 0.15)",
        paddingTop: 6,
        // Safe-area is ADDED to the bar height, never subtracted from it,
        // so the notch/home-indicator never squeezes the icons.
        paddingBottom: "calc(6px + env(safe-area-inset-bottom))",
      }}
      role="navigation"
      aria-label="Mobile navigation"
    >
      {tabs.map((tab) => {
        const isActive = pathname === tab.href || pathname.startsWith(tab.href + "/");
        const label = t(tab.key);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className="flex-1 flex flex-col items-center justify-center gap-1 relative min-h-[48px]"
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
          >
            {isActive && (
              <motion.div
                layoutId={reduceMotion ? undefined : "tab-indicator"}
                className="absolute top-0 left-1/2 -translate-x-1/2"
                style={{
                  width: 24,
                  height: 3,
                  borderRadius: 2,
                  background: "var(--accent-primary)",
                }}
                transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 35 }}
              />
            )}

            <motion.div
              whileTap={reduceMotion ? undefined : { scale: 0.85 }}
              transition={{ duration: 0.15 }}
            >
              <tab.icon
                className="w-[22px] h-[22px]"
                style={{ color: isActive ? "var(--accent-primary)" : "var(--icon-inactive)" }}
                strokeWidth={isActive ? 2.2 : 1.8}
              />
            </motion.div>

            <span
              className="text-[10px] font-medium uppercase"
              style={{
                letterSpacing: "0.05em",
                color: isActive ? "var(--accent-primary)" : "var(--icon-inactive)",
              }}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
