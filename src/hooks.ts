import { useEffect, useState } from "react";
import { SITE } from "./data/site";
import type { OpenKind } from "./i18n";

/** true quando a página já desceu mais de `px` pixels. */
export function useScrolled(px: number): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > px);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [px]);
  return scrolled;
}

function lisbonNow(): { weekday: string; hour: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Lisbon",
    weekday: "short",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  return {
    weekday: parts.find((p) => p.type === "weekday")?.value ?? "",
    hour: Number(parts.find((p) => p.type === "hour")?.value ?? 0),
  };
}

/** Estado do restaurante agora, na hora de Lisboa: aberto de terça a domingo, das 10:00 às 00:00. */
export function useOpenStatus(): OpenKind {
  const compute = (): OpenKind => {
    const { weekday, hour } = lisbonNow();
    if (weekday === "Mon") return "closedMonday";
    return hour >= SITE.opensAt ? "open" : "closedToday";
  };
  const [kind, setKind] = useState<OpenKind>(compute);
  useEffect(() => {
    const id = window.setInterval(() => setKind(compute()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return kind;
}

/** Data de hoje (Lisboa) no formato AAAA-MM-DD. */
export function todayLisbon(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon" }).format(new Date());
}

export function isMonday(iso: string): boolean {
  return new Date(`${iso}T12:00:00`).getDay() === 1;
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
