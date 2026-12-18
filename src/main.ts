// main.ts — CLI of ARA 1897 South America Backpack Planner.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroPlano, executarDemo, relatorio } from "./core.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const langIdx = rest.indexOf("--lang");
  const lang = langIdx >= 0 ? rest[langIdx + 1] : "en";
  try {
    if (cmd === "--version" || cmd === "version") {
      console.log(`ara1897 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "demo") {
      const d = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(d, null, 2) : relatorio(d, lang));
    } else if (cmd === "plan") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new ErroPlano("usage: ara1897 plan exemplo/stops.json");
      const d = analisar(JSON.parse(readFileSync(file, "utf-8")));
      console.log(rest.includes("--json") ? JSON.stringify(d, null, 2) : relatorio(d, lang));
    } else if (cmd === "grafico") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, gerarGrafico()); console.log(`wrote ${file}`); }
      else process.stdout.write(gerarGrafico());
    } else if (cmd === "serve") {
      servir(PORTA_PADRAO);
    } else {
      console.error("commands: demo | plan <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
