# Sistemi i Survey për Validim Produktesh

Sistem interaktiv për validimin e produkteve softuerike bazuar në protokollin me 5 faza.

## Instalim

```bash
npm install
```

## Ekzekutim

```bash
npm run dev
```

Aplikacioni do të hapet në `http://localhost:5173`

## Përdorim

1. **Faqja Fillestare**: Plotësoni informacionet bazë të produktit (ID, emër, data, owner, segment, tip)
2. **Faza 1 - Research**: Plotësoni meta fields, pyetjet me score (0-5), dhe shënimet
3. **Faza 2 - Validim**: Plotësoni validimin me klientët
4. **Faza 3 - MVP**: Plotësoni informacionet për zhvillimin e MVP
5. **Faza 4 - Marketing**: Plotësoni KPI-t dhe rezultatet e marketingut
6. **Faza 5 - Shitje**: Plotësoni rezultatet e shitjes dhe merrni vendimin final GO/NO-GO
7. **Post-Mortem** (opsionale): Analizoni pse produkti nuk funksionoi
8. **Raport Final**: Shikoni përmbledhjen e të gjitha fazave

## Ruajtja e të Dhënave

Të dhënat ruhen automatikisht në LocalStorage të browser-it. Në raportin final, mund të eksportoni të dhënat si JSON file.

## Rregullat e Vendimit

- **Faza 1-4**: 15-20 = GO, 10-14 = FIX, 0-9 = STOP
- **Faza 5**: 18-25 = GO, 12-17 = FIX, 0-11 = STOP



