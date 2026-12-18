// Wszystkie treści strony. Komponenty tylko je wyświetlają, więc żeby coś
// zmienić na stronie, zwykle wystarczy edytować ten plik.

export type EntryType = 'work' | 'award' | 'edu'

export interface TimelineEntry {
  type: EntryType
  title: string
  org: string
  period: string
  start: string
  desc: string
  tools?: string[]
}

export interface Project {
  slug: string
  title: string
  featured?: boolean
  lang: string
  summary: string
  desc?: string
  tech: string[]
  /** Co jest pokryte testami. Brak pola oznacza brak testów automatycznych. */
  tests?: string
  link: string
  live?: string
  note?: string
}

export const site = {
  url: 'https://lukaszjanicki.dev/',
  name: 'Łukasz Janicki',
  role: 'Tester automatyzujący',
  email: 'lukijanicki11@gmail.com',
  phone: '+48 609 533 901',
  phoneHref: 'tel:+48609533901',
  github: 'https://github.com/Mafu2k',
  githubHandle: 'Mafu2k',
  linkedin: 'https://www.linkedin.com/in/%C5%82ukasz-janicki-b8647b318',
  linkedinHandle: 'łukasz-janicki-b8647b318',
  location: 'Knurów, woj. śląskie',
} as const

// Hero to przebieg testów: każda linia to jedna asercja, która po kolei
// przechodzi na zielono. Pierwsza linia jest nagłówkiem h1 strony.
export const heroChecks: { id: string; text: string }[] = [
  { id: 'name', text: 'Łukasz Janicki' },
  { id: 'role', text: 'Tester automatyzujący w ING' },
  { id: 'stack', text: 'Java, JUnit, JMeter, CI/CD' },
  { id: 'award', text: '3. miejsce w Google Cloud European University Challenge' },
]

export const about = [
  'Od czerwca 2026 piszę testy automatyczne w ING. Testuję aplikacje i API, testy chodzą w pipeline’ach CI/CD przed każdym wdrożeniem na produkcję. Kiedy coś się wywala, siadam z developerami i ustalamy, czy błąd jest w kodzie, czy w teście, a potem sprawdzam poprawkę.',
  'Wcześniej przez rok projektowałem instalacje przemysłowe we Fluor Corporation. W Navisworks szukałem kolizji między branżami, zanim dokumentacja poszła na budowę. To też było testowanie, tylko zamiast kodu sprawdzałem rury.',
  'Po godzinach piszę własne aplikacje: backend w Spring Boocie, Androida w Kotlinie, trochę frontendu. Studiuję informatykę na Akademii Śląskiej w Katowicach, specjalizacja aplikacje webowe i mobilne.',
]

export const facts = [
  { label: 'Teraz', value: 'ING, testy automatyczne' },
  { label: 'Mieszkam', value: 'Knurów, Śląsk' },
  { label: 'Studia', value: 'Informatyka, Akademia Śląska' },
  { label: 'Angielski', value: 'B2+' },
]

export const skills = [
  { name: 'Na co dzień', items: ['Java', 'JUnit', 'JMeter', 'jPOS', 'testy API', 'CI/CD', 'Git'] },
  { name: 'Backend', items: ['Spring Boot', 'Spring Security', 'Kotlin', 'REST API', 'SQL', 'PostgreSQL', 'JPA'] },
  { name: 'Narzędzia', items: ['Postman', 'Bruno', 'Docker', 'Kubernetes', 'Linux', 'Windows Server'] },
  { name: 'Frontend i mobile', items: ['Vue', 'React', 'TypeScript', 'Jetpack Compose', 'Flutter'] },
  { name: 'Bezpieczeństwo', items: ['OWASP', 'SAST (Semgrep)'] },
  { name: 'Chmura', items: ['AWS', 'Azure'] },
]

// Prawdziwa sekwencja w czasie, od najnowszego.
export const timeline: TimelineEntry[] = [
  {
    type: 'work',
    title: 'Tester automatyzujący',
    org: 'ING',
    period: 'od czerwca 2026',
    start: '2026-06',
    desc: 'Projektuję, piszę i utrzymuję testy automatyczne aplikacji i API. Podpinam je do pipeline’ów CI/CD i analizuję wyniki przed wdrożeniem. Defekty raportuję i omawiam z zespołami developerskimi, potem weryfikuję poprawki.',
    tools: ['JUnit', 'jPOS', 'JMeter'],
  },
  {
    type: 'award',
    title: '3. miejsce, European University Challenge',
    org: 'Google Cloud, EMEA Google Cloud Student Programme',
    period: '2026',
    start: '2026',
    desc: 'Konkurs dla studentów z Europy, Bliskiego Wschodu i Afryki.',
  },
  {
    type: 'work',
    title: 'Associate Design Engineer I',
    org: 'Fluor Corporation',
    period: 'kwiecień 2025 – marzec 2026',
    start: '2025-04',
    desc: 'Modelowałem instalacje przemysłowe w SmartPlant 3D na podstawie schematów P&ID. W Navisworks koordynowałem modele i wyłapywałem kolizje między branżami, zanim dokumentacja trafiła do wydania.',
    tools: ['SmartPlant 3D', 'Navisworks'],
  },
  {
    type: 'work',
    title: 'Młodszy serwisant, praktyki',
    org: 'Exorigo-Upos',
    period: 'lipiec – sierpień 2024',
    start: '2024-07',
    desc: 'Instalowałem i konfigurowałem serwery Windows Server i Linux w laboratorium serwisowym. Diagnozowałem i naprawiałem sprzęt, testowałem i serwisowałem m.in. skanery Honeywell.',
    tools: ['Windows Server', 'Linux'],
  },
  {
    type: 'edu',
    title: 'Informatyka, studia inżynierskie',
    org: 'Akademia Śląska, Katowice',
    period: 'od października 2023',
    start: '2023-10',
    desc: 'Specjalizacja: aplikacje webowe i mobilne.',
  },
]

export const typeLabels: Record<EntryType, string> = { work: 'Praca', award: 'Nagroda', edu: 'Studia' }

// `tests` opisuje, co w projekcie jest przetestowane. Brak pola oznacza brak
// testów automatycznych i strona pokazuje to wprost.
export const projects: Project[] = [
  {
    slug: 'lingua',
    title: 'Lingua',
    featured: true,
    lang: 'TypeScript',
    summary: 'Tłumacz na telefon dla dwóch osób, które nie mają wspólnego języka.',
    desc: 'Każda osoba ma swoją połowę ekranu. Aplikacja słucha, tłumaczy i czyta tłumaczenie na głos. Do tego tryb tekstowy z wykrywaniem języka i OCR ze zdjęcia menu albo tabliczki. Pięć języków: polski, angielski, niemiecki, włoski i francuski. Dostawcę tłumaczeń (DeepL, Google albo darmowy fallback) wybiera fabryka za jednym interfejsem, więc podmiana nie dotyka reszty kodu.',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Web Speech API', 'Tesseract.js', 'Docker'],
    tests: '25 testów w Vitest, CI z lintem, typecheckiem i buildem',
    link: 'https://github.com/Mafu2k/lingua',
    live: 'https://lingua-sandy.vercel.app',
  },
  {
    slug: 'shinecar44',
    title: 'Shinecar44',
    featured: true,
    lang: 'JavaScript',
    summary: 'Strona studia detailingu z Knurowa, działa na produkcji pod shinecar44.pl.',
    desc: 'Pierwszy projekt, który oddałem prawdziwemu klientowi. Oferta, kalkulator cen, galeria realizacji, voucher podarunkowy i kontakt. Do tego SEO lokalne (dane strukturalne schema.org, sitemap) i zgody na cookies zgodne z Consent Mode v2.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'schema.org'],
    link: 'https://github.com/Mafu2k/Shinecar44',
    live: 'https://shinecar44.pl',
  },
  {
    slug: 'fakeolx',
    title: 'fakeOLX',
    featured: true,
    lang: 'Kotlin',
    summary: 'Serwis ogłoszeniowy na Androida z kontami, ulubionymi i własnymi ogłoszeniami.',
    desc: 'Dziewięć ekranów w Jetpack Compose na architekturze MVVM. Dane w Cloud Firestore, a reguły bezpieczeństwa pilnują, żeby ogłoszenie edytował tylko jego autor. Kod przeskanowałem Semgrepem (SAST).',
    tech: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase', 'Semgrep'],
    tests: '22 testy jednostkowe walidacji i formatowania',
    link: 'https://github.com/Mafu2k/fakeOLX',
  },
  {
    slug: 'sza-helpdesk',
    title: 'SZA Helpdesk',
    featured: true,
    lang: 'Java',
    summary: 'REST API systemu zgłoszeń serwisowych: statusy, priorytety, walidacja przejść.',
    desc: 'Backend w Spring Boocie. Zgłoszenie przechodzi przez statusy od NEW do CLOSED, zamkniętego nie da się otworzyć ponownie, a błędne dane wracają jako 400 we wspólnym formacie. Encja nie wychodzi poza serwis, API operuje na DTO.',
    tech: ['Java', 'Spring Boot', 'JPA', 'H2'],
    tests: '10 testów JUnit dla serwisu i kontrolera',
    link: 'https://github.com/Mafu2k/SZA---helpdesk--v.0.0.1',
  },
  {
    slug: 'aac-app-web',
    title: 'AAC App',
    lang: 'Java',
    summary: 'Aplikacja do komunikacji dla osób, którym trudno mówić. Tablice symboli z syntezą mowy, przycisk SOS, panel terapeuty.',
    tech: ['Spring Boot', 'Spring Security', 'JWT', 'Thymeleaf'],
    link: 'https://github.com/Mafu2k/aac-app-web',
    note: 'projekt zespołowy',
  },
  {
    slug: 'opsw11',
    title: 'OPSW11',
    lang: 'C#',
    summary: 'Narzędzie do naprawy Windowsa 10/11 w jednym oknie: SFC, DISM, reset sieci i Windows Update, czyszczenie. Sześć języków interfejsu.',
    tech: ['C#', '.NET 10', 'WPF'],
    link: 'https://github.com/Mafu2k/OPSW11',
  },
  {
    slug: 'pdf-kompresor',
    title: 'PDF Kompresor',
    lang: 'Python',
    summary: 'Zmniejsza ciężkie PDF-y, ruszając tylko obrazy. Plakat B1 schodzi ze 105 do 39 MB, a tekst zostaje ostry.',
    tech: ['Python', 'PyMuPDF', 'Tkinter'],
    link: 'https://github.com/Mafu2k/pdf-kompresor',
  },
  {
    slug: 'finanse-domowe',
    title: 'Finanse Domowe',
    lang: 'Kotlin',
    summary: 'Budżet domowy na Androida: konta, cele, płatności cykliczne księgowane w tle, wykresy i kursy walut z API NBP.',
    tech: ['Kotlin', 'Compose', 'Room', 'WorkManager', 'Retrofit'],
    link: 'https://github.com/Mafu2k/Finanse-Domowe-Android',
  },
  {
    slug: 'dziennik-podrozy',
    title: 'Dziennik podróży',
    lang: 'PHP',
    summary: 'Aplikacja w Yii 2 do zapisywania podróży: CRUD, własny walidator dat, logowanie, migracje i REST API z JSON i XML.',
    tech: ['PHP', 'Yii 2', 'SQLite'],
    link: 'https://github.com/Mafu2k/php---dziennik-podrozy',
  },
  {
    slug: 'kon-spaw',
    title: 'KON-SPAW',
    lang: 'JavaScript',
    summary: 'Strona firmy od konstrukcji stalowych i cięcia laserem. Deploy na GitHub Pages przy każdym pushu.',
    tech: ['React', 'Vite', 'Tailwind', 'GSAP'],
    link: 'https://github.com/Mafu2k/kon-spaw',
    live: 'https://mafu2k.github.io/kon-spaw/',
  },
  {
    slug: 'wolopipe',
    title: 'Wolowsky',
    lang: 'HTML',
    summary: 'Dwujęzyczna strona biura projektowego od rurociągów przemysłowych.',
    tech: ['HTML', 'Tailwind', 'GSAP'],
    link: 'https://github.com/Mafu2k/WoloPIPE',
  },
  {
    slug: 'foodpanda',
    title: 'FoodPanda Analytics',
    lang: 'Python',
    summary: 'Dashboard zamówień: kilkanaście zestawień SQL wystawionych przez Flaska i pokazanych w Reakcie.',
    tech: ['Flask', 'React', 'MySQL'],
    link: 'https://github.com/Mafu2k/foodpanda-analytics-system',
  },
  {
    slug: 'contact-manager',
    title: 'Contact Manager',
    lang: 'JavaScript',
    summary: 'Książka adresowa w czystym JS. Ulubione, szkic formularza i kopia listy na wypadek awarii API w localStorage.',
    tech: ['JavaScript', 'Webpack'],
    link: 'https://github.com/Mafu2k/Contact-Manager',
  },
  {
    slug: 'portfolio-ios',
    title: 'Portfolio na telefon',
    lang: 'TypeScript',
    summary: 'Aplikacja mobilna z profilem i listą projektów, edycja w aplikacji i zapis w AsyncStorage.',
    tech: ['React Native', 'Expo', 'TypeScript'],
    link: 'https://github.com/Mafu2k/portfolio-IOS',
  },
  {
    slug: 'task-app',
    title: 'task-app',
    lang: 'Java',
    summary: 'Lista zadań robiona we dwóch: osobne gałęzie, pull requesty i code review.',
    tech: ['Spring Boot', 'H2', 'JavaScript'],
    link: 'https://github.com/Mafu2k/task-app',
    note: 'projekt zespołowy',
  },
  {
    slug: 'todolist',
    title: 'TodoList',
    lang: 'Java',
    summary: 'Lista zadań z kontami użytkowników. Jedna z pierwszych aplikacji w Spring Boocie.',
    tech: ['Spring Boot', 'Spring Security', 'Thymeleaf'],
    link: 'https://github.com/Mafu2k/todolist',
  },
  {
    slug: 'atelier-lorem',
    title: 'Atelier Lorem',
    lang: 'TypeScript',
    summary: 'Strona wymyślonego studia architektury. Ćwiczenie z animacji, przejść między podstronami i prefers-reduced-motion.',
    tech: ['React', 'TypeScript', 'GSAP', 'Lenis'],
    link: 'https://github.com/Mafu2k/portfolio-v1.0.0.1',
    live: 'https://mafu2k.github.io/portfolio-v1.0.0.1/',
  },
  {
    slug: 'streakify',
    title: 'Streakify',
    lang: 'Figma',
    summary: 'Projekt UI aplikacji na iOS do budowania nawyków: serie, statystyki i ranking ze znajomymi.',
    tech: ['Figma'],
    link: 'https://github.com/Mafu2k/Streakify---IOS',
  },
]
