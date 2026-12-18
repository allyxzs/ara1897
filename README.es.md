<p align="center"><img src="assets/demo.gif" alt="ARA 1897 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1897 logo" width="120"></p>

# ARA 1897 — Planificador Mochilero por Sudamérica

**Alfileres en el continente — ruta, temporadas, altitud y presupuesto, solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1897/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1897 planifica una ruta mochilera por Sudamérica desde paradas que describes (ciudad, país, días, costo diario, altitud, mejores meses): suma días y costo contra tu presupuesto, marca paradas fuera de temporada en el mes del viaje, alerta altitud alta (≥3000 m) y cuenta países.

- Héroe alfileres de ruta en el continente con paradas numeradas
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1897](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1897 demo
./bin/ara1897 plan exemplo/stops.json
./bin/ara1897 grafico assets/grafico.svg
./bin/ara1897 serve   # http://127.0.0.1:18970
make check
```

## Demo determinista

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

## Entrada de ejemplo

Mira [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | verificación de salud |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/plan` | planificar paradas contra presupuesto/mes |

## Pruebas

```bash
make check
```

Las pruebas Node cubren matemática de presupuesto/temporada/altitud, validación, el servidor HTTP, la página trilingüe (claves i18n iguales) y los tres README.

## Privacidad

Funciona solo en `127.0.0.1:18970`. Sin red externa, sin CDN, sin telemetría, sin cuentas. Tus datos nunca salen de tu máquina.

## Límites honestos

Costos y mejores meses son tus estimaciones — sin precios en vivo, horarios, reglas de frontera o visa. Las alertas de altitud no son consejo médico; revisa requisitos oficiales de entrada por país.

## Licencia

MIT — mira [LICENSE](LICENSE).
