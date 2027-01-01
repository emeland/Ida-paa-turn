<p align="center"><img src="grafikk/logo.png" alt="Ida skal på turn" width="560"></p>

Et norsk barnespill i 3D med 23 minispill. Alt sies høyt, så ingen trenger å kunne lese.

**Spill: https://emeland.github.io/Ida-paa-turn/**

## Installer

- **Android (Chrome):** Åpne lenken og trykk på app-ikonet nede til høyre på startskjermen, eller velg «Installer app» i menyen.
- **iPhone og iPad (Safari):** Åpne lenken, trykk Del, og velg «Legg til på Hjem-skjerm».

Spillet virker uten nett når det er lastet ned én gang (ca. 10 MB). Stjernene lagres på enheten.

## Oppdateringer

Appen ser etter en ny versjon når den åpnes. Bare filene som er endret, lastes ned. Den nye versjonen tas i bruk når barnet er på kartet, aldri midt i et spill.

## Utvikling

```
npm install
npm run bygg
```

Koden ligger i `src/`. Byggingen legger det ferdige spillet i `docs/`, som GitHub Pages viser fram. Ikke rediger `docs/game.js`, `docs/index.html` eller `docs/sw.js` for hånd.

| Mappe | Innhold |
|---|---|
| `src/` | Spillet |
| `docs/` | Ferdig bygget spill, lyd og ikoner |
| `lyd/` | Skript som lager musikk og lydeffekter |
| `grafikk/` | Kildene til logo og ikon |

## Takk til

- [three.js](https://threejs.org) (MIT)
- Instrumentlyder: FluidR3 GM (MIT)
- Stemmer: Piper-modellen «talesyntese», trent på data fra Språkbanken (CC0)
