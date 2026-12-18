// core.ts — South America backpack planner core (zero dependencies).
export interface Stop {
  city: string; country: string; days: number; dailyCostUsd: number;
  altitudeM: number; bestMonths: number[];
}
export interface StopReport extends Stop {
  costUsd: number; inSeason: boolean; altitudeFlag: "high" | "moderate" | "low";
}
export class ErroPlano extends Error {}
export const DEMO_STOPS: Stop[] = [
  {
    "city": "Cusco",
    "country": "Peru",
    "days": 5,
    "dailyCostUsd": 45,
    "altitudeM": 3400,
    "bestMonths": [
      4,
      5,
      6,
      7,
      8,
      9
    ]
  },
  {
    "city": "La Paz",
    "country": "Bolivia",
    "days": 3,
    "dailyCostUsd": 35,
    "altitudeM": 3640,
    "bestMonths": [
      5,
      6,
      7,
      8
    ]
  },
  {
    "city": "San Pedro de Atacama",
    "country": "Chile",
    "days": 4,
    "dailyCostUsd": 70,
    "altitudeM": 2400,
    "bestMonths": [
      3,
      4,
      5,
      9,
      10,
      11
    ]
  },
  {
    "city": "Buenos Aires",
    "country": "Argentina",
    "days": 4,
    "dailyCostUsd": 55,
    "altitudeM": 25,
    "bestMonths": [
      3,
      4,
      5,
      9,
      10,
      11
    ]
  },
  {
    "city": "Montevideo",
    "country": "Uruguay",
    "days": 2,
    "dailyCostUsd": 50,
    "altitudeM": 40,
    "bestMonths": [
      11,
      12,
      1,
      2,
      3
    ]
  },
  {
    "city": "Rio de Janeiro",
    "country": "Brazil",
    "days": 4,
    "dailyCostUsd": 60,
    "altitudeM": 10,
    "bestMonths": [
      5,
      6,
      7,
      8,
      9
    ]
  }
];
export function altitudeFlag(m: number): "high" | "moderate" | "low" {
  return m >= 3000 ? "high" : m >= 2000 ? "moderate" : "low";
}
export function analisar(input: unknown) {
  const obj = (input ?? {}) as Record<string, unknown>;
  const stops = (Array.isArray(input) ? input : obj.stops) as Stop[] | undefined;
  const budgetUsd = typeof obj.budgetUsd === "number" ? obj.budgetUsd : 2500;
  const month = typeof obj.month === "number" ? obj.month : 5;
  if (!Array.isArray(stops) || stops.length === 0) throw new ErroPlano("stops must be a non-empty array");
  if (!Number.isInteger(month) || month < 1 || month > 12) throw new ErroPlano("month must be 1..12");
  if (!(budgetUsd > 0)) throw new ErroPlano("budgetUsd must be > 0");
  const reports: StopReport[] = stops.map((s, i) => {
    if (!s || typeof s.city !== "string" || !(s.days > 0) || !(s.dailyCostUsd >= 0)
        || !Array.isArray(s.bestMonths)) throw new ErroPlano(`invalid stop at index ${i}`);
    return { ...s, costUsd: s.days * s.dailyCostUsd,
             inSeason: s.bestMonths.includes(month),
             altitudeFlag: altitudeFlag(s.altitudeM ?? 0) };
  });
  const totalDays = reports.reduce((a, r) => a + r.days, 0);
  const totalCostUsd = reports.reduce((a, r) => a + r.costUsd, 0);
  const warnings: string[] = [];
  for (const r of reports) {
    if (r.altitudeFlag === "high") warnings.push(`altitude:${r.city}`);
    if (!r.inSeason) warnings.push(`off_season:${r.city}`);
  }
  if (totalCostUsd > budgetUsd) warnings.push("over_budget");
  return {
    month, budgetUsd, count: reports.length,
    countries: new Set(reports.map((r) => r.country)).size,
    totalDays, totalCostUsd, remainingUsd: budgetUsd - totalCostUsd,
    withinBudget: totalCostUsd <= budgetUsd,
    avgDailyUsd: totalDays ? totalCostUsd / totalDays : 0,
    inSeason: reports.filter((r) => r.inSeason).length,
    warnings, reports,
    stats: [
      { k: "stat_stops", v: String(reports.length) },
      { k: "stat_days", v: String(totalDays) },
      { k: "stat_cost", v: totalCostUsd.toFixed(0) },
      { k: "stat_budget", v: (budgetUsd - totalCostUsd).toFixed(0) },
    ],
    cards: reports.map((r, i) => ({
      title: `${i + 1}. ${r.city}`,
      sub: `${r.country} · ${r.days} d · USD ${r.dailyCostUsd}/day`,
      badge: r.inSeason ? "in_season" : "off_season",
      value: `USD ${r.costUsd.toFixed(0)}`,
      detail: `altitude ${r.altitudeM} m (${r.altitudeFlag}) · best months ${r.bestMonths.join(",")}`,
    })),
  };
}
export function executarDemo() {
  return analisar({ budgetUsd: 2500, month: 5, stops: DEMO_STOPS });
}
export function relatorio(d: ReturnType<typeof analisar>, lang = "en"): string {
  const titles: Record<string, string> = {
    en: "ARA 1897 — South America Backpack Planner (demo, 2026-12-18)",
    pt: "ARA 1897 — Planejador de Mochilão pela América do Sul (demo, 2026-12-18)",
    es: "ARA 1897 — Planificador Mochilero por Sudamérica (demo, 2026-12-18)" };
  const lines = [titles[lang] ?? titles.en];
  d.reports.forEach((r, i) => lines.push(
    `- ${i + 1}. ${r.city.padEnd(22)} ${r.country.padEnd(10)} ${r.days} d  USD ${r.costUsd.toFixed(0).padStart(5)}  ${r.inSeason ? "in_season" : "off_season"}  altitude ${r.altitudeM} m (${r.altitudeFlag})`));
  lines.push(`${d.count} stops · ${d.countries} countries · ${d.totalDays} days · USD ${d.totalCostUsd.toFixed(0)} of ${d.budgetUsd} (left ${d.remainingUsd.toFixed(0)}) · ${d.inSeason}/${d.count} in season · warnings: ${d.warnings.join(", ") || "none"}`);
  return lines.join("\n");
}
