# lukaszjanicki.dev

Kod mojej strony z portfolio: [lukaszjanicki.dev](https://lukaszjanicki.dev), wersja angielska
pod [/en](https://lukaszjanicki.dev/en).

Pracuję przy automatyzacji testów i CI/CD, więc strona sprawdza samą siebie. Przy każdym wejściu
przeglądarka odwiedzającego uruchamia prawie trzydzieści asercji w czterech etapach (build, test,
scan, deploy): czy jest jeden nagłówek `h1`, czy obrazy mają opisy, czy odpowiedź ma CSP i HSTS,
ile trwało LCP, ile waży strona i JavaScript. Wynik widać w hero, przy projekcie strony i w pełnym
logu niżej. Nic nie jest wpisane na sztywno: jeśli któryś warunek przestanie być spełniony,
strona pokaże czerwony etap.

## Uruchomienie

Wymagany Node.js 22 lub nowszy.

```bash
npm ci
npm run dev
```

Strona działa wtedy pod `http://localhost:3000`. Pozostałe skrypty:

| Skrypt | Co robi |
| --- | --- |
| `npm run build` | build produkcyjny, wszystkie strony generowane statycznie |
| `npm run lint` | ESLint z konfiguracją Next.js |
| `npm run typecheck` | generuje typy Next.js i sprawdza TypeScript |
| `npm test` | testy jednostkowe funkcji oceniających (`node:test`) |
| `npm run test:e2e` | Playwright na buildzie produkcyjnym, desktop i telefon |
| `npm run check` | wszystko powyżej po kolei |

Testy e2e uruchamiają `next start`, więc przed nimi trzeba zrobić `npm run build`. Własną
przeglądarkę można wskazać zmienną `PW_CHROMIUM`.

## Co sprawdzają testy

- **Jednostkowe** (`tests/unit`): czyste funkcje z `lib/selftest.ts`, które oceniają zebrane
  dane, na przykład próg LCP, długość tytułu albo siłę nagłówka HSTS.
- **End-to-end** (`tests/e2e`): obie wersje językowe renderują się z poprawnym `lang`
  i `hreflang`, testy w przeglądarce kończą się na zielono, konsola jest pusta, axe nie
  zgłasza poważnych problemów z dostępnością, filtr projektów i menu mobilne działają, zły adres
  zwraca 404, a odpowiedź ma nagłówki bezpieczeństwa.

## CI

GitHub Actions (`.github/workflows/ci.yml`) przy każdym pushu i pull requeście:

1. lint, typecheck, testy jednostkowe, build i testy e2e z axe,
2. `npm audit` z progiem `high`,
3. skan Semgrep z regułami dla JavaScriptu, TypeScriptu, Reacta i wycieków sekretów.

Dependabot raz w miesiącu proponuje aktualizacje zależności i akcji.

## Struktura

```
app/(pl), app/(en)     dwie wersje językowe, każda z własnym layoutem i <html lang>
components/            sekcje strony; komponenty klienckie mają 'use client'
components/selftest/   testy w przeglądarce: provider, pasek w hero, log, wynik przy projekcie
data/content.ts        wszystkie teksty po polsku i po angielsku
data/projects.ts       projekty, ich etapy pipeline’u i linki
data/media.ts          zrzuty ekranu i fragmenty kodu przy projektach
lib/selftest.ts        asercje: zbieranie danych z DOM-u i Performance API oraz ich ocena
lib/seo.ts             metadane, Open Graph i dane strukturalne schema.org
```

Zrzuty ekranu w `assets/work` pochodzą z uruchomionych projektów, a odpowiedzi API przy SZA
Helpdesk zostały nagrane z działającej aplikacji.

## Wygląd

Archivo w zmiennej szerokości, a do kodu i logów IBM Plex Mono. Nazwisko w hero rozkłada się
z wąskiego i cienkiego w szerokie i grube. Kolory to niebieski i złoty. Animacje przy przewijaniu korzystają
z `animation-timeline` w CSS, bez biblioteki JavaScript. Przy włączonym w systemie ograniczeniu
ruchu strona od razu pokazuje stan końcowy.

## SEO i bezpieczeństwo

- Strony są statyczne, więc wyszukiwarki i podglądy linków dostają pełną treść bez JavaScriptu.
- Każda wersja językowa ma własny tytuł, opis, adres kanoniczny, `hreflang`, obrazek Open Graph
  oraz dane `ProfilePage` i `Person`. `app/sitemap.ts` i `app/robots.ts` generują mapę strony
  i plik robots.
- `next.config.ts` ustawia Content-Security-Policy, HSTS, `X-Frame-Options`, `Referrer-Policy`
  i `Permissions-Policy` oraz wyłącza nagłówek `X-Powered-By`.

## Deploy

Vercel. Push na `main` daje nową wersję produkcyjną, każda inna gałąź dostaje własny podgląd.

## Licencja

MIT
