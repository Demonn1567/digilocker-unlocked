import type { Lang } from "@/data/types";

function locale(lang: Lang): string {
  return lang === "hi" ? "hi-IN" : "en-IN";
}

export function formatDate(value: string | number, lang: Lang): string {
  const date = typeof value === "number" ? new Date(value) : new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat(locale(lang), { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export function formatDateTime(value: number, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date(value));
}

export function formatRelative(value: number, lang: Lang): string {
  const diff = value - Date.now();
  const rtf = new Intl.RelativeTimeFormat(locale(lang), { numeric: "auto" });
  const minutes = Math.round(diff / 60000);
  if (Math.abs(minutes) < 60) return rtf.format(minutes, "minute");
  const hours = Math.round(minutes / 60);
  if (Math.abs(hours) < 24) return rtf.format(hours, "hour");
  const days = Math.round(hours / 24);
  return rtf.format(days, "day");
}

// "5d 3h", "20h 14m", "42m" — compact, for expiry countdowns.
export function formatDuration(ms: number, lang: Lang): string {
  const total = Math.max(0, Math.floor(ms / 60000));
  const days = Math.floor(total / 1440);
  const hours = Math.floor((total % 1440) / 60);
  const minutes = total % 60;
  const unit = lang === "hi" ? { d: " दिन", h: " घंटे", m: " मिनट" } : { d: "d", h: "h", m: "m" };
  if (days > 0) return `${days}${unit.d} ${hours}${unit.h}`;
  if (hours > 0) return `${hours}${unit.h} ${minutes}${unit.m}`;
  return `${minutes}${unit.m}`;
}

export function greetingKey(): "home.morning" | "home.afternoon" | "home.evening" {
  const hour = new Date().getHours();
  if (hour < 12) return "home.morning";
  if (hour < 17) return "home.afternoon";
  return "home.evening";
}
