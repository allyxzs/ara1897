// grafico.ts — deterministic chart SVG from the demo stops.
import { executarDemo } from "./core.ts";
export function gerarGrafico(): string {
  const d = executarDemo();
  const mx = Math.max(1, ...d.reports.map((r) => r.costUsd));
  const h = 100 + d.reports.length * 44;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="980" height="${h}" viewBox="0 0 980 ${h}">`;
  s += `<rect width="980" height="${h}" rx="24" fill="#0b1220"/>`;
  s += `<text x="30" y="44" font-size="24" font-weight="800" fill="#f8fafc">ARA 1897 · cost per stop (USD)</text>`;
  d.reports.forEach((r, i) => {
    const y = 70 + i * 44;
    const bw = Math.round(560 * r.costUsd / mx);
    s += `<text x="30" y="${y + 20}" font-size="16" fill="#e2e8f0">${r.city}</text>`;
    s += `<rect x="300" y="${y}" width="${bw}" height="26" rx="13" fill="#fbbf24"/>`;
    s += `<text x="${312 + bw}" y="${y + 20}" font-size="16" font-weight="700" fill="#f8fafc">USD ${r.costUsd.toFixed(0)}</text>`;
  });
  return s + "</svg>\n";
}
