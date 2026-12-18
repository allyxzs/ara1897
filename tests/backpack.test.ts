import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analisar, altitudeFlag, executarDemo, ErroPlano } from "../src/core.ts";
import { paginaHtml } from "../src/pagina.ts";
import { criarServidor } from "../src/servidor.ts";

test("demo totals: 22 days, USD 1170, within budget", () => {
  const d = executarDemo();
  assert.equal(d.count, 6);
  assert.equal(d.totalDays, 22);
  assert.equal(d.totalCostUsd, 1170);
  assert.equal(d.remainingUsd, 1330);
  assert.equal(d.withinBudget, true);
  assert.equal(d.countries, 6);
});
test("season and altitude warnings", () => {
  const d = executarDemo(); // month 5: Montevideo off season, Cusco+La Paz high
  assert.equal(d.inSeason, 5);
  assert.ok(d.warnings.includes("off_season:Montevideo"));
  assert.ok(d.warnings.includes("altitude:Cusco"));
  assert.equal(altitudeFlag(3400), "high");
  assert.equal(altitudeFlag(2400), "moderate");
  assert.equal(altitudeFlag(25), "low");
});
test("over budget and validation", () => {
  const d = analisar({ budgetUsd: 100, month: 5, stops: executarDemo().reports });
  assert.equal(d.withinBudget, false);
  assert.ok(d.warnings.includes("over_budget"));
  assert.throws(() => analisar({ stops: [] }), ErroPlano);
  assert.throws(() => analisar({ month: 13, stops: executarDemo().reports }), ErroPlano);
});
test("page is trilingual with equal i18n keys", () => {
  const html = paginaHtml();
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara1897-lang",
                        "South America Backpack Planner", "Mochilão", "Mochilero"])
    assert.ok(html.includes(needle), needle);
  const m = html.match(/const I18N=(\{.*?\});\nlet lang/s);
  assert.ok(m, "i18n dict found");
  const dict = JSON.parse(m[1]);
  const keys = Object.keys(dict.en).sort();
  assert.deepEqual(Object.keys(dict.pt).sort(), keys);
  assert.deepEqual(Object.keys(dict.es).sort(), keys);
});
test("readmes exist and link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL(`../${f}`, import.meta.url), "utf-8");
    assert.ok(text.includes("README.pt-BR.md") && text.includes("README.es.md"), f);
  }
});
test("server health and demo", async () => {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  try {
    const health = await (await fetch(`http://127.0.0.1:${addr.port}/api/health`)).json() as any;
    assert.equal(health.porta, 18970);
    const demo = await (await fetch(`http://127.0.0.1:${addr.port}/api/demo`)).json() as any;
    assert.equal(demo.count, 6);
  } finally { server.close(); }
});
