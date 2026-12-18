# lukaszjanicki.dev

Moje portfolio: [lukaszjanicki.dev](https://lukaszjanicki.dev). Jestem testerem automatyzującym,
więc strona otwiera się przebiegiem testów. Każda linia na górze to asercja, która przechodzi na
zielono, a pod nimi wypełnia się pasek jak w runnerze JUnita. Ten sam pasek zostaje potem u góry
ekranu i pokazuje, ile strony zostało do przewinięcia.

Czasy przy testach nie są zmyślone. Strona mierzy, ile naprawdę trwała każda linia animacji.

## Uruchomienie

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # wersja produkcyjna
npm run lint
npm run typecheck
```

## Jak to jest zbudowane

Next.js 16 (App Router), React 19 i TypeScript, bez frameworka CSS i bez biblioteki do animacji.
Fonty (Bricolage Grotesque i JetBrains Mono) ładuje `next/font`, więc są serwowane z tej samej
domeny i z preloadem.

- `data/profile.ts` zawiera wszystkie treści: linie hero, opis, doświadczenie i projekty.
  Żeby coś zmienić na stronie, zwykle wystarczy ten plik.
- `app/page.tsx` to cała strona jako komponent serwerowy. Trafia do statycznego HTML-a przy
  buildzie, a statyczne sekcje nie dokładają ani bajtu JavaScriptu.
- `components/` to cztery małe komponenty klienckie, jedyne, które potrzebują JS: przebieg
  testów w hero (`TestRunHero`), górny pasek z postępem przewijania (`TopBar`), filtr projektów
  (`OtherProjects`) i kopiowanie maila (`CopyEmail`).

### SEO

Strona jest w całości generowana statycznie (`○ Static` w wyniku `next build`), więc Google,
LinkedIn i każdy podgląd linku dostają pełną treść bez uruchamiania JavaScriptu.

Metadane są w `app/layout.tsx`: tytuł, opis, adres kanoniczny, Open Graph, Twitter i dane
strukturalne schema.org (`ProfilePage` z `Person`). `app/robots.ts`, `app/sitemap.ts`
i `app/manifest.ts` generują odpowiednie pliki. Obrazek do podglądu linku to `public/og.png`.

### Dostępność

Strona działa z klawiatury, ma link „Przejdź do treści” i widoczny fokus. Gdy system ma
włączone ograniczenie animacji, hero od razu pokazuje wynik zamiast odtwarzać przebieg.

## Deploy

Strona stoi na Vercelu. Każdy push na `main` to nowa wersja produkcyjna, a każda inna gałąź
dostaje własny podgląd pod osobnym adresem.

## Licencja

MIT
