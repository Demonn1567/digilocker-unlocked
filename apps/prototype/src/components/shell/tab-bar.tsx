import { NavLink } from "react-router";
import { motion } from "motion/react";
import { FilePlus2, GraduationCap, KeyRound, Wallet, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";
import { useT, type MessageKey } from "@/i18n";

interface Tab {
  to: string;
  label: MessageKey;
  icon: LucideIcon;
}

const tabs: Tab[] = [
  { to: "/m/home", label: "tab.locker", icon: Wallet },
  { to: "/m/get", label: "tab.get", icon: FilePlus2 },
  { to: "/m/access", label: "tab.access", icon: KeyRound },
  { to: "/m/academic", label: "tab.academic", icon: GraduationCap },
];

export const tabPaths = tabs.map(function toPath(tab) {
  return tab.to;
});

export function TabBar() {
  const t = useT();
  function renderTab(tab: Tab) {
    const Icon = tab.icon;
    function renderInner({ isActive }: { isActive: boolean }) {
      return (
        <>
          <span className="relative grid h-8 w-14 place-items-center">
            {isActive ? <motion.span layoutId="tab-pill" transition={spring} className="absolute inset-0 rounded-full bg-seal-soft" /> : null}
            <Icon aria-hidden className={cn("relative size-[22px]", isActive ? "text-seal" : "text-ink-2")} strokeWidth={isActive ? 2 : 1.75} />
          </span>
          <span className={cn("text-caption", isActive ? "font-semibold text-ink" : "text-ink-2")}>{t(tab.label)}</span>
        </>
      );
    }
    return (
      <NavLink key={tab.to} to={tab.to} className="flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 pt-1.5">
        {renderInner}
      </NavLink>
    );
  }
  return (
    <nav aria-label="Main" className="safe-bottom relative z-30 flex shrink-0 border-t border-line bg-paper/92 px-2 pb-2 backdrop-blur-xl">
      {tabs.map(renderTab)}
    </nav>
  );
}
