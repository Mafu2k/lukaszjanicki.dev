# lukaszjanicki.dev

Moje portfolio: [lukaszjanicki.dev](https://lukaszjanicki.dev). Jestem testerem automatyzującym,
więc strona otwiera się przebiegiem testów. Każda linia na górze to asercja, która przechodzi na
zielono, a pod nimi wypełnia się pasek jak w runnerze JUnita. Ten sam pasek zostaje potem u góry
ekranu i pokazuje, ile strony zostało do przewinięcia.

Czasy przy testach nie są zmyślone. Strona mierzy, ile naprawdę trwała każda linia animacji.

## Uruchomienie

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # wersja produkcyjna w dist/
npm run preview  # podgląd buildu
```

## Jak to jest zbudowane

Vue 3 i Vite, bez frameworka CSS i bez biblioteki do animacji. Fonty (Bricolage Grotesque
i JetBrains Mono) są dołączone do buildu, więc strona nie odpytuje Google Fonts.

- `src/data/profile.js` zawiera wszystkie treści: linie hero, opis, doświadczenie i projekty.
  Żeby coś zmienić na stronie, zwykle wystarczy ten plik.
- `src/components/TestRunHero.vue` to przebieg testów na górze strony.
- `src/App.vue` to reszta strony: nawigacja, sekcje i filtr projektów.

### SEO

`npm run build` robi dwa buildy. Drugi renderuje aplikację po stronie serwera, a
`scripts/prerender.mjs` wkleja gotowy HTML do `dist/index.html`. Dzięki temu Google, LinkedIn
i każdy podgląd linku widzą pełną treść bez uruchamiania JavaScriptu, a Vue w przeglądarce tylko
ją przejmuje (hydracja).

W `index.html` są meta tagi Open Graph i Twitter, dane strukturalne schema.org (`ProfilePage`
z `Person`) i adres kanoniczny. W `public/` leżą `robots.txt`, `sitemap.xml`, manifest, ikony
i obrazek `og.png` do podglądu linku.

### Dostępność

Strona działa z klawiatury, ma link „Przejdź do treści” i widoczny fokus. Gdy system ma
włączone ograniczenie animacji, hero od razu pokazuje wynik zamiast odtwarzać przebieg.

## Deploy

Po każdym pushu na `main` workflow `.github/workflows/deploy.yml` buduje stronę i publikuje ją
na gałęzi `gh-pages`, z której serwuje ją GitHub Pages pod domeną z `public/CNAME`.

## Licencja

MIT
