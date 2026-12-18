<p align="center"><img src="assets/demo.gif" alt="ARA 1897 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1897 logo" width="120"></p>

# ARA 1897 — Planejador de Mochilão pela América do Sul

**Alfinetes no continente — rota, estações, altitude e orçamento, só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1897/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1897 planeja um mochilão pela América do Sul a partir de paradas que você descreve (cidade, país, dias, custo diário, altitude, melhores meses): soma dias e custo contra seu orçamento, marca paradas fora de estação no mês da viagem, alerta altitude alta (≥3000 m) e conta países.

- Herói alfinetes de rota no continente com paradas numeradas
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1897](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1897 demo
./bin/ara1897 plan exemplo/stops.json
./bin/ara1897 grafico assets/grafico.svg
./bin/ara1897 serve   # http://127.0.0.1:18970
make check
```

## Demo determinística

```text
ARA 1897 — South America Backpack Planner (demo, 2026-12-18)
- 1. Cusco                  Peru       5 d  USD   225  in_season  altitude 3400 m (high)
- 2. La Paz                 Bolivia    3 d  USD   105  in_season  altitude 3640 m (high)
- 3. San Pedro de Atacama   Chile      4 d  USD   280  in_season  altitude 2400 m (moderate)
- 4. Buenos Aires           Argentina  4 d  USD   220  in_season  altitude 25 m (low)
- 5. Montevideo             Uruguay    2 d  USD   100  off_season  altitude 40 m (low)
- 6. Rio de Janeiro         Brazil     4 d  USD   240  in_season  altitude 10 m (low)
6 stops · 6 countries · 22 days · USD 1170 of 2500 (left 1330) · 5/6 in season · warnings: altitude:Cusco, altitude:La Paz, off_season:Montevideo
```

## Entrada de exemplo

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | verificação de saúde |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/plan` | planejar paradas contra orçamento/mês |

## Testes

```bash
make check
```

Testes Node cobrem matemática de orçamento/estação/altitude, validação, o servidor HTTP, a página trilíngue (chaves i18n iguais) e os três READMEs.

## Privacidade

Roda só em `127.0.0.1:18970`. Sem rede externa, sem CDN, sem telemetria, sem contas. Seus dados nunca saem da sua máquina.

## Limites honestos

Custos e melhores meses são suas estimativas — sem preços ao vivo, horários, regras de fronteira ou visto. Alertas de altitude não são conselho médico; confira requisitos oficiais de entrada por país.

## Licença

MIT — veja [LICENSE](LICENSE).
