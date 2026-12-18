import type { L10n, Locale, StageId } from './site'

export interface Project {
  slug: string
  /** Nazwa własna albo opis, który trzeba przetłumaczyć. */
  title: string | L10n
  featured?: boolean
  /** Główny język, po nim działa filtr. */
  lang: string
  tech: string[]
  link: string
  live?: string
  team?: boolean
  summary: L10n
  desc?: L10n
  /**
   * Co w projekcie odpowiada każdemu etapowi pipeline’u. Brak etapu oznacza,
   * że projekt go nie ma, i strona pokazuje to wprost.
   */
  stages?: Partial<Record<StageId, L10n>>
}

export const projects: Project[] = [
  {
    slug: 'bramka-platnosci',
    title: { pl: 'Bramka płatności', en: 'Payment gateway' },
    featured: true,
    lang: 'Java',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'REST API', 'jPOS', 'ISO 8583', 'SQL', 'Oracle', 'JUnit', 'Docker', 'Prometheus', 'Grafana'],
    link: 'https://github.com/Mafu2k/rozproszona-bramka-platnosci',
    team: true,
    summary: {
      pl: 'Autoryzacja płatności kartowych w rozproszonej bazie danych: każda sieć kartowa ma osobny węzeł Oracle.',
      en: 'Card payment authorisation on a distributed database: each card network has its own Oracle node.',
    },
    desc: {
      pl: 'Bramka rozpoznaje sieć po numerze BIN i autoryzuje płatność w węźle tej sieci, przez REST API albo komunikatem ISO 8583 w jPOS. Dane wspólne replikują się między węzłami, a blokada klienta we wszystkich sieciach przechodzi w transakcji rozproszonej (2PC). Baza przechowuje tylko token HMAC i maskę numeru karty. Testy integracyjne zatrzymują węzły i sprawdzają, że pozostałe sieci dalej autoryzują płatności.',
      en: 'The gateway recognises the card network by its BIN and authorises the payment on that network’s node, over a REST API or as an ISO 8583 message in jPOS. Shared data is replicated between nodes, and blocking a customer across all networks runs as a distributed transaction (2PC). The database stores only an HMAC token and a masked card number. Integration tests stop nodes and check that the other networks keep authorising payments.',
    },
    stages: {
      build: { pl: 'Maven, obraz Dockera', en: 'Maven, Docker image' },
      test: { pl: '139 jednostkowych, 26 integracyjnych', en: '139 unit, 26 integration' },
      deploy: { pl: 'Docker Compose, Prometheus i Grafana', en: 'Docker Compose, Prometheus and Grafana' },
    },
  },
  {
    slug: 'lukaszjanicki-dev',
    title: 'lukaszjanicki.dev',
    featured: true,
    lang: 'TypeScript',
    tech: ['Next.js', 'React', 'TypeScript', 'Playwright', 'axe-core', 'Semgrep', 'npm audit', 'GitHub Actions', 'Vercel'],
    link: 'https://github.com/Mafu2k/portofliO',
    live: 'https://lukaszjanicki.dev',
    summary: {
      pl: 'Ta strona. Statyczny Next.js z pipeline’em, który pilnuje jakości i bezpieczeństwa przed każdym wdrożeniem.',
      en: 'This site. A static Next.js build with a pipeline that checks quality and security before every deploy.',
    },
    desc: {
      pl: 'Każdy push przechodzi przez GitHub Actions: lint, typecheck, testy jednostkowe, build, testy end-to-end w Playwright z audytem dostępności axe, skan Semgrep i npm audit. Dopiero zielony main trafia na Vercel. Te same testy, które widać w hero, działają na żywo w przeglądarce odwiedzającego.',
      en: 'Every push goes through GitHub Actions: lint, typecheck, unit tests, build, end-to-end tests in Playwright with an axe accessibility audit, a Semgrep scan and npm audit. Only a green main reaches Vercel. The checks shown in the hero run live in the visitor’s browser.',
    },
    stages: {
      build: { pl: 'lint, typecheck, build', en: 'lint, typecheck, build' },
      test: { pl: 'unit, e2e w Playwright, axe', en: 'unit, Playwright e2e, axe' },
      scan: { pl: 'Semgrep, npm audit', en: 'Semgrep, npm audit' },
      deploy: { pl: 'Vercel', en: 'Vercel' },
    },
  },
  {
    slug: 'lingua',
    title: 'Lingua',
    featured: true,
    lang: 'TypeScript',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Web Speech API', 'Tesseract.js', 'Vitest', 'GitHub Actions', 'Docker', 'Vercel'],
    link: 'https://github.com/Mafu2k/lingua',
    live: 'https://lingua-sandy.vercel.app',
    summary: {
      pl: 'Tłumacz na telefon dla dwóch osób, które nie mają wspólnego języka.',
      en: 'A phone translator for two people who share no common language.',
    },
    desc: {
      pl: 'Każda osoba ma swoją połowę ekranu. Aplikacja słucha, tłumaczy i odczytuje tłumaczenie na głos. Tryb tekstowy wykrywa język, a OCR czyta zdjęcie menu albo tabliczki. Dostawcę tłumaczeń (DeepL, Google albo darmowy fallback) wybiera fabryka za jednym interfejsem, więc jego wymiana nie dotyka reszty kodu.',
      en: 'Each person gets half of the screen. The app listens, translates and reads the translation aloud. Text mode detects the language, and OCR reads a photo of a menu or a sign. A factory behind one interface picks the translation provider (DeepL, Google or a free fallback), so swapping it does not touch the rest of the code.',
    },
    stages: {
      build: { pl: 'CI: lint, typecheck, build', en: 'CI: lint, typecheck, build' },
      test: { pl: '25 testów w Vitest', en: '25 tests in Vitest' },
      deploy: { pl: 'Vercel, obraz Dockera', en: 'Vercel, Docker image' },
    },
  },
  {
    slug: 'sza-helpdesk',
    title: 'SZA Helpdesk',
    featured: true,
    lang: 'Java',
    tech: ['Java', 'Spring Boot', 'REST API', 'JPA', 'H2', 'JUnit'],
    link: 'https://github.com/Mafu2k/SZA---helpdesk--v.0.0.1',
    summary: {
      pl: 'REST API systemu zgłoszeń serwisowych ze statusami, priorytetami i walidacją przejść.',
      en: 'A REST API for service tickets with statuses, priorities and validated transitions.',
    },
    desc: {
      pl: 'Backend w Spring Boot. Zgłoszenie przechodzi przez statusy od NEW do CLOSED, a zamkniętego nie da się ponownie otworzyć. Błędne dane wracają jako 400 we wspólnym formacie, a encje nie wychodzą poza warstwę serwisu, bo API operuje na DTO.',
      en: 'A Spring Boot backend. A ticket moves through statuses from NEW to CLOSED, and a closed ticket cannot be reopened. Invalid input returns 400 in one shared format, and entities never leave the service layer because the API works on DTOs.',
    },
    stages: {
      build: { pl: 'Maven', en: 'Maven' },
      test: { pl: '11 testów JUnit: serwis, kontroler, kontekst', en: '11 JUnit tests: service, controller, context' },
    },
  },
  {
    slug: 'fakeolx',
    title: 'fakeOLX',
    featured: true,
    lang: 'Kotlin',
    tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase', 'JUnit', 'Semgrep'],
    link: 'https://github.com/Mafu2k/fakeOLX',
    summary: {
      pl: 'Serwis ogłoszeniowy na Androida z kontami, ulubionymi i własnymi ogłoszeniami.',
      en: 'An Android classifieds app with accounts, favourites and user listings.',
    },
    desc: {
      pl: 'Dziewięć ekranów w Jetpack Compose w architekturze MVVM. Dane są w Cloud Firestore, a reguły bezpieczeństwa pozwalają edytować ogłoszenie tylko jego autorowi. Kod przeskanowałem Semgrepem (SAST).',
      en: 'Nine Jetpack Compose screens in an MVVM architecture. Data lives in Cloud Firestore, and security rules let only the author edit a listing. I scanned the code with Semgrep (SAST).',
    },
    stages: {
      build: { pl: 'Gradle', en: 'Gradle' },
      test: { pl: '22 testy JUnit: walidacja i formatowanie', en: '22 JUnit tests: validation and formatting' },
      scan: { pl: 'Semgrep, reguły Firestore', en: 'Semgrep, Firestore rules' },
    },
  },
  {
    slug: 'shinecar44',
    title: 'Shinecar44',
    featured: true,
    lang: 'JavaScript',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'schema.org'],
    link: 'https://github.com/Mafu2k/Shinecar44',
    live: 'https://shinecar44.pl',
    summary: {
      pl: 'Strona studia detailingu z Knurowa, działa produkcyjnie pod shinecar44.pl.',
      en: 'A website for a car detailing studio in Knurów, live at shinecar44.pl.',
    },
    desc: {
      pl: 'Pierwszy projekt oddany prawdziwemu klientowi: oferta, kalkulator cen, galeria realizacji, voucher podarunkowy i kontakt. Do tego lokalne SEO (dane strukturalne schema.org, sitemap) i zgody na cookies zgodne z Consent Mode v2.',
      en: 'My first project delivered to a real client: services, a price calculator, a gallery, gift vouchers and contact. Plus local SEO (schema.org structured data, a sitemap) and cookie consent compliant with Consent Mode v2.',
    },
    stages: {
      deploy: { pl: 'produkcja, shinecar44.pl', en: 'production, shinecar44.pl' },
    },
  },
  {
    slug: 'aac-app-web',
    title: 'AAC App',
    lang: 'Java',
    team: true,
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Thymeleaf'],
    link: 'https://github.com/Mafu2k/aac-app-web',
    summary: {
      pl: 'Aplikacja do komunikacji dla osób, którym trudno mówić: tablice symboli z syntezą mowy, przycisk SOS i panel terapeuty.',
      en: 'A communication app for people who find speaking difficult: symbol boards with speech synthesis, an SOS button and a therapist panel.',
    },
  },
  {
    slug: 'opsw11',
    title: 'OPSW11',
    lang: 'C#',
    tech: ['C#', '.NET 10', 'WPF'],
    link: 'https://github.com/Mafu2k/OPSW11',
    summary: {
      pl: 'Naprawa Windowsa 10 i 11 w jednym oknie: SFC, DISM, reset sieci i Windows Update, czyszczenie dysku. Interfejs w sześciu językach.',
      en: 'Windows 10 and 11 repair in one window: SFC, DISM, network and Windows Update reset, disk cleanup. The interface comes in six languages.',
    },
  },
  {
    slug: 'pdf-kompresor',
    title: 'PDF Kompresor',
    lang: 'Python',
    tech: ['Python', 'PyMuPDF', 'Tkinter'],
    link: 'https://github.com/Mafu2k/pdf-kompresor',
    summary: {
      pl: 'Zmniejsza ciężkie PDF-y, zmieniając tylko obrazy. Plakat B1 schodzi ze 105 do 39 MB, a tekst pozostaje wektorowy.',
      en: 'Shrinks heavy PDFs by touching only the images. A B1 poster goes from 105 to 39 MB and the text stays vector.',
    },
  },
  {
    slug: 'finanse-domowe',
    title: 'Finanse Domowe',
    lang: 'Kotlin',
    tech: ['Kotlin', 'Jetpack Compose', 'Room', 'WorkManager', 'Retrofit'],
    link: 'https://github.com/Mafu2k/Finanse-Domowe-Android',
    summary: {
      pl: 'Budżet domowy na Androida: konta, cele, płatności cykliczne księgowane w tle, wykresy i kursy walut z API NBP.',
      en: 'A household budget for Android: accounts, goals, recurring payments booked in the background, charts and exchange rates from the NBP API.',
    },
  },
  {
    slug: 'dziennik-podrozy',
    title: 'Dziennik podróży',
    lang: 'PHP',
    tech: ['PHP', 'Yii 2', 'SQLite', 'REST API'],
    link: 'https://github.com/Mafu2k/php---dziennik-podrozy',
    summary: {
      pl: 'Aplikacja w Yii 2 do zapisywania podróży: CRUD, własny walidator dat, logowanie, migracje i REST API w JSON i XML.',
      en: 'A Yii 2 app for logging trips: CRUD, a custom date validator, login, migrations and a REST API in JSON and XML.',
    },
  },
  {
    slug: 'kon-spaw',
    title: 'KON-SPAW',
    lang: 'JavaScript',
    tech: ['React', 'Vite', 'Tailwind', 'GSAP', 'GitHub Actions'],
    link: 'https://github.com/Mafu2k/kon-spaw',
    live: 'https://mafu2k.github.io/kon-spaw/',
    summary: {
      pl: 'Strona firmy od konstrukcji stalowych i cięcia laserem. GitHub Actions wdraża ją na GitHub Pages przy każdym pushu.',
      en: 'A website for a steel structures and laser cutting company. GitHub Actions deploys it to GitHub Pages on every push.',
    },
  },
  {
    slug: 'wolopipe',
    title: 'Wolowsky',
    lang: 'HTML',
    tech: ['HTML', 'Tailwind', 'GSAP'],
    link: 'https://github.com/Mafu2k/WoloPIPE',
    summary: {
      pl: 'Dwujęzyczna strona biura projektowego, które projektuje rurociągi przemysłowe.',
      en: 'A bilingual website for an engineering office that designs industrial piping.',
    },
  },
  {
    slug: 'foodpanda',
    title: 'FoodPanda Analytics',
    lang: 'Python',
    tech: ['Python', 'Flask', 'React', 'MySQL', 'SQL'],
    link: 'https://github.com/Mafu2k/foodpanda-analytics-system',
    summary: {
      pl: 'Dashboard zamówień: kilkanaście zestawień SQL udostępnionych przez API we Flasku i pokazanych w Reakcie.',
      en: 'An orders dashboard: over a dozen SQL reports served by a Flask API and shown in React.',
    },
  },
  {
    slug: 'contact-manager',
    title: 'Contact Manager',
    lang: 'JavaScript',
    tech: ['JavaScript', 'Webpack'],
    link: 'https://github.com/Mafu2k/Contact-Manager',
    summary: {
      pl: 'Książka adresowa w czystym JavaScripcie: ulubione, szkic formularza i kopia listy w localStorage na wypadek awarii API.',
      en: 'An address book in plain JavaScript: favourites, form drafts and a localStorage copy of the list in case the API fails.',
    },
  },
  {
    slug: 'portfolio-ios',
    title: 'Portfolio Mobile',
    lang: 'TypeScript',
    tech: ['React Native', 'Expo', 'TypeScript'],
    link: 'https://github.com/Mafu2k/portfolio-IOS',
    summary: {
      pl: 'Aplikacja mobilna z profilem i listą projektów, z edycją w aplikacji i zapisem w AsyncStorage.',
      en: 'A mobile app with a profile and a project list, editable in the app and saved to AsyncStorage.',
    },
  },
  {
    slug: 'task-app',
    title: 'Task App',
    lang: 'Java',
    team: true,
    tech: ['Java', 'Spring Boot', 'H2', 'JavaScript'],
    link: 'https://github.com/Mafu2k/task-app',
    summary: {
      pl: 'Lista zadań budowana w dwie osoby: osobne gałęzie, pull requesty i code review.',
      en: 'A task list built by two people: separate branches, pull requests and code review.',
    },
  },
  {
    slug: 'todolist',
    title: 'TodoList',
    lang: 'Java',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'Thymeleaf'],
    link: 'https://github.com/Mafu2k/todolist',
    summary: {
      pl: 'Lista zadań z kontami użytkowników, jedna z moich pierwszych aplikacji w Spring Boot.',
      en: 'A task list with user accounts, one of my first Spring Boot applications.',
    },
  },
  {
    slug: 'atelier-lorem',
    title: 'Atelier Lorem',
    lang: 'TypeScript',
    tech: ['React', 'TypeScript', 'GSAP', 'Lenis', 'GitHub Actions'],
    link: 'https://github.com/Mafu2k/portfolio-v1.0.0.1',
    live: 'https://mafu2k.github.io/portfolio-v1.0.0.1/',
    summary: {
      pl: 'Strona fikcyjnego studia architektury. Ćwiczenie z animacji, przejść między podstronami i obsługi prefers-reduced-motion.',
      en: 'A site for a fictional architecture studio. An exercise in animation, page transitions and prefers-reduced-motion.',
    },
  },
  {
    slug: 'streakify',
    title: 'Streakify',
    lang: 'Figma',
    tech: ['Figma'],
    link: 'https://github.com/Mafu2k/Streakify---IOS',
    summary: {
      pl: 'Projekt interfejsu aplikacji na iOS do budowania nawyków: serie, statystyki i ranking ze znajomymi.',
      en: 'A UI design for an iOS habit tracker: streaks, statistics and a leaderboard with friends.',
    },
  },
]

export function titleOf(p: Project, locale: Locale): string {
  return typeof p.title === 'string' ? p.title : p.title[locale]
}
