import type { Locale, StageId } from './site'

export type EntryKind = 'work' | 'edu' | 'award' | 'next'
export type Lane = 'work' | 'edu'

export interface TimelineEntry {
  kind: EntryKind
  lane: Lane
  /** Wpis z przyszłości: zaplanowany albo szukany. */
  planned?: boolean
  when: string
  datetime?: string
  title: string
  /** Krótka nazwa do śladu „gdzie używałem”. */
  short?: string
  org?: string
  desc?: string
  tools?: string[]
}

export interface SkillArea {
  stage: StageId
  title: string
  text: string
  tools: string[]
}

/** Teksty testów z hero. Klucze odpowiadają identyfikatorom w lib/selftest.ts. */
export type CheckLabels = Record<string, string>

export interface Content {
  locale: Locale
  htmlLang: string
  meta: {
    title: string
    description: string
    shareTitle: string
    shareDescription: string
    ogImage: string
    ogImageAlt: string
    keywords: string[]
    jobTitle: string[]
  }
  skip: string
  nav: { about: string; skills: string; experience: string; projects: string; contact: string; menu: string; close: string; label: string }
  langSwitch: { label: string; short: string; full: string }
  hero: {
    status: string
    place: string
    role: string
    lead: string
    ctaMail: string
    /** Linia pod nazwiskiem: lista rzeczy, z którymi pracowałem, przewijana w pasku. */
    band: string
  }
  selftest: {
    title: string
    intro: string
    /** Pasek w hero z wynikami testów i link do pełnego logu. */
    strip: string
    stripLink: string
    /** Karta tej strony w projektach: wynik z bieżącego wejścia. */
    liveTitle: string
    liveWaiting: string
    liveCaption: string
    weight: string
    rerun: string
    queued: string
    noscript: string
    logLabel: string
    stagesLabel: string
    /** Szablony z polami {passed}, {total}, {failed}, {ms}. */
    summary: string
    summaryFailed: string
    status: { queued: string; running: string; passed: string; failed: string; skipped: string; info: string }
    stageNames: Record<StageId, string>
    checks: CheckLabels
    details: {
      skippedLocal: string
      skippedUnsupported: string
      cached: string
      noCookies: string
    }
  }
  about: {
    title: string
    paragraphs: string[]
    wantTitle: string
    want: { key: string; value: string }[]
  }
  skills: {
    title: string
    intro: string
    areas: SkillArea[]
    traceIdle: string
    traceNone: string
  }
  experience: {
    title: string
    intro: string
    now: string
    nowDate: string
    entries: TimelineEntry[]
    kinds: Record<EntryKind, string>
    lanes: Record<Lane, string>
    toolsLabel: string
  }
  projects: {
    title: string
    intro: string
    pipelineLabel: string
    stageMissing: string
    code: string
    live: string
    team: string
    othersTitle: string
    filterLabel: string
    filterAll: string
    techLabel: string
    thisSite: string
    stagesTitle: string
  }
  contact: {
    title: string
    text: string
    gateWaiting: string
    gateDone: string
    copy: string
    copied: string
    copyFailed: string
    phone: string
    email: string
  }
  footer: {
    rodo: string
    source: string
    /** Szablon z polami {sha} i {date}. */
    build: string
    buildLocal: string
  }
}

const pl: Content = {
  locale: 'pl',
  htmlLang: 'pl',
  meta: {
    title: 'Łukasz Janicki – Junior DevOps, Cloud i QA Automation (Java)',
    description:
      'Junior DevOps / Cloud i tester automatyzujący (Java) ze Śląska. Testy API, JUnit, JMeter, CI/CD w Azure DevOps, Docker. Katowice, Gliwice lub zdalnie.',
    shareTitle: 'Łukasz Janicki – Junior DevOps, Cloud i QA Automation',
    shareDescription: 'Testy API w Javie, JMeter, CI/CD, Docker. Strona, która testuje samą siebie.',
    ogImage: '/og.png',
    ogImageAlt: 'Łukasz Janicki, Junior DevOps, Cloud i QA Automation',
    keywords: [
      'Łukasz Janicki',
      'junior DevOps Katowice',
      'junior DevOps Gliwice',
      'junior cloud engineer',
      'DevSecOps junior',
      'QA automation Java',
      'tester automatyzujący Śląsk',
      'tester automatyzujący Katowice',
      'testy API JUnit JMeter',
      'Azure DevOps',
      'CI/CD',
      'Docker',
      'portfolio',
    ],
    jobTitle: ['Junior DevOps Engineer', 'Junior Cloud Engineer', 'Tester automatyzujący (QA Automation)'],
  },
  skip: 'Przejdź do treści',
  nav: {
    about: 'O mnie',
    skills: 'Narzędzia',
    experience: 'Doświadczenie',
    projects: 'Projekty',
    contact: 'Kontakt',
    menu: 'Menu',
    close: 'Zamknij',
    label: 'Sekcje strony',
  },
  langSwitch: { label: 'English version', short: 'EN', full: 'English' },
  hero: {
    status: 'Szukam pierwszego etatu',
    place: 'Katowice, Gliwice lub zdalnie',
    role: 'Junior DevOps, Cloud i QA Automation',
    lead: 'Pół roku automatyzowałem testy w bankowości, w obszarze kart i płatności: testy API w Javie, JMeter, komunikaty ISO 8583, pipeline’y w Azure DevOps. Teraz szukam pierwszego etatu w DevOps, chmurze albo automatyzacji testów.',
    ctaMail: 'Napisz do mnie',
    band: 'Narzędzia, z którymi pracowałem',
  },
  selftest: {
    title: 'Ta strona testuje samą siebie',
    intro: 'Przy każdym wejściu Twoja przeglądarka uruchamia na niej prawdziwe testy: dostępność, SEO, nagłówki bezpieczeństwa i wydajność. Wyniki poniżej pochodzą z tego wejścia.',
    strip: 'Testy tej strony w Twojej przeglądarce',
    stripLink: 'Pokaż log',
    liveTitle: 'Wynik z Twojej przeglądarki',
    liveWaiting: 'Testy jeszcze trwają.',
    liveCaption: 'Zamiast zrzutu ekranu: wynik testów, które przed chwilą przeszły w Twojej przeglądarce.',
    weight: 'waga',
    rerun: 'Uruchom ponownie',
    queued: 'Testy uruchomią się w Twojej przeglądarce.',
    noscript: 'Testy wymagają JavaScriptu. Treść strony działa bez niego.',
    logLabel: 'Log etapu',
    stagesLabel: 'Etapy',
    summary: '{passed} z {total} asercji zaliczonych w {ms}',
    summaryFailed: '{failed} z {total} asercji nie przeszło',
    status: {
      queued: 'w kolejce',
      running: 'w toku',
      passed: 'zaliczony',
      failed: 'nie przeszedł',
      skipped: 'pominięty',
      info: 'informacja',
    },
    stageNames: { build: 'build', test: 'test', scan: 'scan', deploy: 'deploy' },
    checks: {
      html: 'Treść przychodzi jako gotowy HTML z serwera',
      js: 'JavaScript poniżej 200 kB',
      fonts: 'Fonty serwowane z tej domeny',
      commit: 'Wersja z commita',
      h1: 'Dokładnie jeden nagłówek h1',
      headings: 'Nagłówki bez przeskoków poziomów',
      lang: 'Atrybut lang zgodny z wersją językową',
      title: 'Tytuł strony ma 30–65 znaków',
      description: 'Opis strony ma 70–170 znaków',
      canonical: 'Adres kanoniczny i wersje językowe (hreflang)',
      jsonld: 'Dane strukturalne JSON-LD dla Google',
      names: 'Linki i przyciski mają nazwy dostępne',
      alt: 'Grafiki mają opis albo są ukryte przed czytnikami',
      ids: 'Identyfikatory elementów są unikalne',
      zoom: 'Powiększanie strony nie jest zablokowane',
      nosniff: 'X-Content-Type-Options: nosniff',
      frame: 'Strony nie da się osadzić w cudzej ramce',
      referrer: 'Referrer-Policy ustawione',
      permissions: 'Permissions-Policy ustawione',
      csp: 'Content-Security-Policy ustawione',
      hsts: 'HSTS wymusza HTTPS',
      noopener: 'Linki w nowej karcie mają rel=noopener',
      mixed: 'Wszystkie zasoby przez HTTPS',
      inline: 'Brak atrybutów on* w HTML-u',
      cookies: 'Brak ciasteczek',
      ttfb: 'Pierwszy bajt poniżej 800 ms',
      lcp: 'LCP poniżej 2,5 s',
      cls: 'CLS poniżej 0,1',
      weight: 'Cała strona poniżej 500 kB',
      protocol: 'HTTP/2 albo HTTP/3',
      compression: 'Kompresja odpowiedzi',
      cdn: 'Serwowane z CDN',
    },
    details: {
      skippedLocal: 'pominięty lokalnie',
      skippedUnsupported: 'przeglądarka tego nie mierzy',
      cached: 'z pamięci podręcznej',
      noCookies: 'baner cookies niepotrzebny',
    },
  },
  about: {
    title: 'O mnie',
    paragraphs: [
      'Testuję, automatyzuję i wdrażam. Na stażu w ING Banku Śląskim testowałem aplikacje i API systemów kart i płatności: pisałem do nich testy automatyczne w Javie. Testy uruchamiały się w pipeline’ach Azure DevOps przed każdym wdrożeniem, a gdy któryś nie przechodził, ustalałem z developerami, czy błąd jest w kodzie, czy w teście.',
      'Wcześniej przez rok pracowałem jako projektant w Fluor Corporation. W Navisworks wyszukiwałem kolizje między branżami, zanim dokumentacja trafiła na budowę. To również było testowanie, tylko zamiast kodu sprawdzałem instalacje przemysłowe.',
      'Poza pracą rozwijam własne projekty: backend w Spring Boot, aplikacje na Androida w Kotlinie, kontenery w Dockerze i pipeline’y CI. W lutym 2027 bronię pracy inżynierskiej z informatyki na Akademii Śląskiej w Katowicach, a od marca zaczynam tam studia magisterskie.',
    ],
    wantTitle: 'Czego szukam',
    want: [
      { key: 'stanowisko', value: 'Junior DevOps / Cloud Engineer, Junior DevSecOps, QA Automation (Java)' },
      { key: 'branża', value: 'najchętniej bankowość i płatności' },
      { key: 'miejsce', value: 'Katowice, Gliwice i okolice albo zdalnie' },
      { key: 'mieszkam', value: 'Knurów' },
      { key: 'języki', value: 'polski, angielski B2+' },
      { key: 'kierunek', value: 'bezpieczeństwo aplikacji (AppSec)' },
    ],
  },
  skills: {
    title: 'Narzędzia',
    intro: 'Cztery obszary ułożone jak etapy pipeline’u. Kliknij albo najedź na narzędzie, żeby zobaczyć, gdzie go używałem.',
    areas: [
      {
        stage: 'build',
        title: 'Kod',
        text: 'Piszę backend w Javie i Kotlinie, frontend w TypeScripcie. Dzięki temu rozumiem kod, który testuję i wdrażam.',
        tools: ['Java', 'Spring Boot', 'Kotlin', 'TypeScript', 'REST API', 'SQL', 'Next.js'],
      },
      {
        stage: 'test',
        title: 'Testy i jakość',
        text: 'Testy API i jednostkowe, testy wydajnościowe, testy komunikatów kartowych. Test ma znaleźć błąd przed użytkownikiem.',
        tools: ['JUnit', 'JMeter', 'jPOS', 'ISO 8583', 'Vitest', 'Playwright', 'axe-core', 'Postman', 'Bruno'],
      },
      {
        stage: 'scan',
        title: 'Bezpieczeństwo',
        text: 'Analiza statyczna kodu, zależności i nagłówków HTTP, uwierzytelnianie w Springu. W tę stronę chcę rozwijać się długoterminowo.',
        tools: ['Semgrep', 'npm audit', 'OWASP Top 10', 'Spring Security', 'JWT'],
      },
      {
        stage: 'deploy',
        title: 'CI/CD i chmura',
        text: 'Pipeline’y, kontenery i wdrożenia. Każdą zmianę wolę zobaczyć w pipelinie niż na produkcji.',
        tools: ['Azure DevOps', 'GitHub Actions', 'Docker', 'Kubernetes', 'Linux', 'Windows Server', 'Google Cloud', 'AWS', 'Azure', 'Vercel'],
      },
    ],
    traceIdle: 'wybierz narzędzie',
    traceNone: 'używałem, ale nie mam tego w publicznym repozytorium',
  },
  experience: {
    title: 'Doświadczenie',
    intro: 'Od najnowszych. Na górze to, co dopiero przede mną.',
    now: 'dziś',
    nowDate: 'grudzień 2026',
    kinds: { work: 'Praca', edu: 'Studia', award: 'Nagroda', next: 'Szukam' },
    lanes: { work: 'praca', edu: 'studia' },
    toolsLabel: 'Narzędzia',
    entries: [
      {
        kind: 'next',
        lane: 'work',
        planned: true,
        when: 'teraz',
        title: 'Pierwszy etat',
        desc: 'Junior DevOps, Cloud, DevSecOps albo QA Automation w Javie. Katowice, Gliwice lub zdalnie.',
      },
      {
        kind: 'edu',
        lane: 'edu',
        planned: true,
        when: 'od marca 2027',
        datetime: '2027-03',
        title: 'Studia magisterskie',
        org: 'Akademia Śląska, Katowice',
      },
      {
        kind: 'edu',
        lane: 'edu',
        planned: true,
        when: 'luty 2027',
        datetime: '2027-02',
        title: 'Obrona pracy inżynierskiej',
        org: 'Informatyka, Akademia Śląska',
      },
      {
        kind: 'work',
        lane: 'work',
        when: 'czerwiec – grudzień 2026',
        datetime: '2026-06',
        title: 'Młodszy tester automatyzujący (staż)',
        short: 'staż w ING',
        org: 'ING Bank Śląski, Tribe Karty, Płatności i Obsługa Gotówki, Katowice',
        desc: 'Testowałem aplikacje i API: pisałem i utrzymywałem testy automatyczne w Javie (JUnit). Przygotowywałem testy wydajnościowe w JMeterze i testy komunikatów ISO 8583 w jPOS. Testy uruchamiałem w pipeline’ach CI/CD w Azure DevOps, analizowałem wyniki i zgłaszałem defekty zespołom developerskim.',
        tools: ['Java', 'JUnit', 'JMeter', 'jPOS', 'ISO 8583', 'Azure DevOps'],
      },
      {
        kind: 'award',
        lane: 'edu',
        when: '2026',
        datetime: '2026',
        title: '3. miejsce, Google Cloud European University Challenge',
        short: 'Google Cloud University Challenge',
        org: 'EMEA Google Cloud Student Programme',
        desc: 'Konkurs dla studentów z Europy, Bliskiego Wschodu i Afryki.',
        tools: ['Google Cloud'],
      },
      {
        kind: 'work',
        lane: 'work',
        when: 'kwiecień 2025 – marzec 2026',
        datetime: '2025-04',
        title: 'Associate Design Engineer I',
        org: 'Fluor Corporation',
        desc: 'Modelowałem instalacje przemysłowe w SmartPlant 3D na podstawie schematów P&ID. W Navisworks koordynowałem modele i wyszukiwałem kolizje między branżami, zanim dokumentacja trafiła do wydania.',
        tools: ['SmartPlant 3D', 'Navisworks'],
      },
      {
        kind: 'work',
        lane: 'work',
        when: 'lipiec – sierpień 2024',
        datetime: '2024-07',
        title: 'Młodszy serwisant (praktyki)',
        short: 'praktyki w Exorigo-Upos',
        org: 'Exorigo-Upos',
        desc: 'Instalowałem i konfigurowałem serwery Windows Server i Linux w laboratorium serwisowym. Diagnozowałem i naprawiałem sprzęt, w tym skanery Honeywell.',
        tools: ['Windows Server', 'Linux'],
      },
      {
        kind: 'edu',
        lane: 'edu',
        when: 'od października 2023',
        datetime: '2023-10',
        title: 'Informatyka, studia inżynierskie',
        org: 'Akademia Śląska, Katowice',
        desc: 'Specjalizacja: aplikacje webowe i mobilne.',
      },
    ],
  },
  projects: {
    title: 'Projekty',
    intro: 'Zrzuty ekranu i odpowiedzi API pochodzą z uruchomionych projektów. Przy każdym widać, które etapy pipeline’u naprawdę ma, a brak etapu jest zaznaczony wprost.',
    pipelineLabel: 'Etapy pipeline’u w projekcie',
    stageMissing: 'brak',
    code: 'Kod',
    live: 'Na żywo',
    team: 'projekt zespołowy',
    othersTitle: 'Pozostałe projekty',
    filterLabel: 'Filtruj po języku',
    filterAll: 'Wszystkie',
    techLabel: 'Technologie',
    thisSite: 'ta strona',
    stagesTitle: 'Pipeline projektu',
  },
  contact: {
    title: 'Kontakt',
    text: 'Najszybciej odpowiadam na maile. Mogę przyjechać na rozmowę do Katowic albo Gliwic, chętnie porozmawiam też zdalnie.',
    gateWaiting: 'czeka na Twoją wiadomość',
    gateDone: 'zatwierdzone, odpiszę najszybciej, jak się da',
    copy: 'Kopiuj adres',
    copied: 'Skopiowano',
    copyFailed: 'Nie udało się skopiować',
    phone: 'Telefon',
    email: 'E-mail',
  },
  footer: {
    rodo: 'Wyrażam zgodę na przetwarzanie moich danych osobowych dla potrzeb niezbędnych do realizacji procesu rekrutacji (zgodnie z ustawą z dnia 10 maja 2018 roku o ochronie danych osobowych (Dz. Ustaw z 2018, poz. 1000) oraz zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem danych osobowych i w sprawie swobodnego przepływu takich danych oraz uchylenia dyrektywy 95/46/WE (RODO)).',
    source: 'Kod strony',
    build: 'Wersja {sha}, zbudowana {date}',
    buildLocal: 'Wersja lokalna',
  },
}

const en: Content = {
  locale: 'en',
  htmlLang: 'en',
  meta: {
    title: 'Łukasz Janicki – Junior DevOps, Cloud & QA Automation Engineer',
    description:
      'Junior DevOps and cloud engineer with QA automation experience in Java: API tests, JUnit, JMeter, CI/CD in Azure DevOps, Docker. Silesia, Poland, or remote.',
    shareTitle: 'Łukasz Janicki – Junior DevOps, Cloud & QA Automation',
    shareDescription: 'API tests in Java, JMeter, CI/CD, Docker. A portfolio that tests itself.',
    ogImage: '/og-en.png',
    ogImageAlt: 'Łukasz Janicki, Junior DevOps, Cloud and QA Automation Engineer',
    keywords: [
      'Łukasz Janicki',
      'junior DevOps engineer Poland',
      'junior cloud engineer',
      'junior DevSecOps',
      'QA automation engineer Java',
      'API testing JUnit JMeter',
      'Azure DevOps',
      'Katowice',
      'remote',
    ],
    jobTitle: ['Junior DevOps Engineer', 'Junior Cloud Engineer', 'QA Automation Engineer'],
  },
  skip: 'Skip to content',
  nav: {
    about: 'About',
    skills: 'Tools',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    label: 'Page sections',
  },
  langSwitch: { label: 'Wersja polska', short: 'PL', full: 'Polski' },
  hero: {
    status: 'Looking for my first full-time role',
    place: 'Katowice, Gliwice or remote',
    role: 'Junior DevOps, Cloud & QA Automation',
    lead: 'I spent six months automating tests in banking, in cards and payments: API tests in Java, JMeter, ISO 8583 messages, pipelines in Azure DevOps. Now I am looking for my first full-time role in DevOps, cloud or test automation.',
    ctaMail: 'Email me',
    band: 'Tools I have worked with',
  },
  selftest: {
    title: 'This site tests itself',
    intro: 'On every visit your browser runs real checks against this page: accessibility, SEO, security headers and performance. The results below come from this visit.',
    strip: 'Checks of this page in your browser',
    stripLink: 'Show the log',
    liveTitle: 'Result from your browser',
    liveWaiting: 'The checks are still running.',
    liveCaption: 'Instead of a screenshot: the result of the checks that just ran in your browser.',
    weight: 'weight',
    rerun: 'Run again',
    queued: 'The checks will run in your browser.',
    noscript: 'The checks need JavaScript. The rest of the page works without it.',
    logLabel: 'Stage log',
    stagesLabel: 'Stages',
    summary: '{passed} of {total} assertions passed in {ms}',
    summaryFailed: '{failed} of {total} assertions failed',
    status: {
      queued: 'queued',
      running: 'running',
      passed: 'passed',
      failed: 'failed',
      skipped: 'skipped',
      info: 'info',
    },
    stageNames: { build: 'build', test: 'test', scan: 'scan', deploy: 'deploy' },
    checks: {
      html: 'Content arrives as ready-made server HTML',
      js: 'JavaScript under 200 kB',
      fonts: 'Fonts served from this domain',
      commit: 'Built from commit',
      h1: 'Exactly one h1 heading',
      headings: 'No skipped heading levels',
      lang: 'lang attribute matches the language version',
      title: 'Page title is 30–65 characters',
      description: 'Meta description is 70–170 characters',
      canonical: 'Canonical URL and language versions (hreflang)',
      jsonld: 'JSON-LD structured data for Google',
      names: 'Links and buttons have accessible names',
      alt: 'Graphics have a description or are hidden from screen readers',
      ids: 'Element IDs are unique',
      zoom: 'Zooming is not blocked',
      nosniff: 'X-Content-Type-Options: nosniff',
      frame: 'The page cannot be framed by other sites',
      referrer: 'Referrer-Policy is set',
      permissions: 'Permissions-Policy is set',
      csp: 'Content-Security-Policy is set',
      hsts: 'HSTS enforces HTTPS',
      noopener: 'Links opening a new tab use rel=noopener',
      mixed: 'All resources load over HTTPS',
      inline: 'No on* attributes in the HTML',
      cookies: 'No cookies',
      ttfb: 'First byte under 800 ms',
      lcp: 'LCP under 2.5 s',
      cls: 'CLS under 0.1',
      weight: 'Whole page under 500 kB',
      protocol: 'HTTP/2 or HTTP/3',
      compression: 'Compressed response',
      cdn: 'Served from a CDN',
    },
    details: {
      skippedLocal: 'skipped locally',
      skippedUnsupported: 'not measured by this browser',
      cached: 'from browser cache',
      noCookies: 'no cookie banner needed',
    },
  },
  about: {
    title: 'About',
    paragraphs: [
      'I test, automate and deploy. During my internship at ING Bank Śląski I tested applications and APIs in card and payment systems, writing automated tests for them in Java. The tests ran in Azure DevOps pipelines before every release, and when one failed, I worked out with the developers whether the bug was in the code or in the test.',
      'Before that I spent a year as a design engineer at Fluor Corporation. In Navisworks I looked for clashes between disciplines before the documentation went to the construction site. That was testing too, only I checked industrial installations instead of code.',
      'Outside work I build my own projects: Spring Boot backends, Android apps in Kotlin, Docker containers and CI pipelines. I defend my engineering thesis in computer science at Akademia Śląska in Katowice in February 2027 and start my master’s degree there in March.',
    ],
    wantTitle: 'What I am looking for',
    want: [
      { key: 'role', value: 'Junior DevOps / Cloud Engineer, Junior DevSecOps, QA Automation (Java)' },
      { key: 'industry', value: 'banking and payments preferred' },
      { key: 'location', value: 'Katowice, Gliwice area or remote' },
      { key: 'based in', value: 'Knurów, Silesia, Poland' },
      { key: 'languages', value: 'Polish (native), English (B2+)' },
      { key: 'direction', value: 'application security (AppSec)' },
    ],
  },
  skills: {
    title: 'Tools',
    intro: 'Four areas, ordered like pipeline stages. Click or hover a tool to see where I have used it.',
    areas: [
      {
        stage: 'build',
        title: 'Code',
        text: 'I write backends in Java and Kotlin and frontends in TypeScript, so I understand the code I test and deploy.',
        tools: ['Java', 'Spring Boot', 'Kotlin', 'TypeScript', 'REST API', 'SQL', 'Next.js'],
      },
      {
        stage: 'test',
        title: 'Testing and quality',
        text: 'API and unit tests, performance tests, card message tests. A test should find the bug before a user does.',
        tools: ['JUnit', 'JMeter', 'jPOS', 'ISO 8583', 'Vitest', 'Playwright', 'axe-core', 'Postman', 'Bruno'],
      },
      {
        stage: 'scan',
        title: 'Security',
        text: 'Static analysis of code, dependencies and HTTP headers, authentication in Spring. This is where I want to grow long term.',
        tools: ['Semgrep', 'npm audit', 'OWASP Top 10', 'Spring Security', 'JWT'],
      },
      {
        stage: 'deploy',
        title: 'CI/CD and cloud',
        text: 'Pipelines, containers and deployments. I would rather see a change fail in the pipeline than in production.',
        tools: ['Azure DevOps', 'GitHub Actions', 'Docker', 'Kubernetes', 'Linux', 'Windows Server', 'Google Cloud', 'AWS', 'Azure', 'Vercel'],
      },
    ],
    traceIdle: 'pick a tool',
    traceNone: 'used it, but not in a public repository',
  },
  experience: {
    title: 'Experience',
    intro: 'Newest first. The top shows what is still ahead.',
    now: 'today',
    nowDate: 'December 2026',
    kinds: { work: 'Work', edu: 'Education', award: 'Award', next: 'Looking for' },
    lanes: { work: 'work', edu: 'studies' },
    toolsLabel: 'Tools',
    entries: [
      {
        kind: 'next',
        lane: 'work',
        planned: true,
        when: 'now',
        title: 'First full-time role',
        desc: 'Junior DevOps, Cloud, DevSecOps or QA Automation in Java. Katowice, Gliwice or remote.',
      },
      {
        kind: 'edu',
        lane: 'edu',
        planned: true,
        when: 'from March 2027',
        datetime: '2027-03',
        title: 'Master’s degree',
        org: 'Akademia Śląska, Katowice',
      },
      {
        kind: 'edu',
        lane: 'edu',
        planned: true,
        when: 'February 2027',
        datetime: '2027-02',
        title: 'Engineering thesis defence',
        org: 'Computer Science, Akademia Śląska',
      },
      {
        kind: 'work',
        lane: 'work',
        when: 'June – December 2026',
        datetime: '2026-06',
        title: 'Junior QA Automation Engineer (internship)',
        short: 'ING internship',
        org: 'ING Bank Śląski, Cards, Payments and Cash Handling tribe, Katowice',
        desc: 'Tested applications and APIs: wrote and maintained automated tests in Java (JUnit). Built performance tests in JMeter and ISO 8583 message tests in jPOS. Ran the tests in CI/CD pipelines in Azure DevOps, analysed the results and reported defects to development teams.',
        tools: ['Java', 'JUnit', 'JMeter', 'jPOS', 'ISO 8583', 'Azure DevOps'],
      },
      {
        kind: 'award',
        lane: 'edu',
        when: '2026',
        datetime: '2026',
        title: '3rd place, Google Cloud European University Challenge',
        short: 'Google Cloud University Challenge',
        org: 'EMEA Google Cloud Student Programme',
        desc: 'A competition for students from Europe, the Middle East and Africa.',
        tools: ['Google Cloud'],
      },
      {
        kind: 'work',
        lane: 'work',
        when: 'April 2025 – March 2026',
        datetime: '2025-04',
        title: 'Associate Design Engineer I',
        org: 'Fluor Corporation',
        desc: 'Modelled industrial installations in SmartPlant 3D from P&ID diagrams. Coordinated models in Navisworks and found clashes between disciplines before the documentation was issued.',
        tools: ['SmartPlant 3D', 'Navisworks'],
      },
      {
        kind: 'work',
        lane: 'work',
        when: 'July – August 2024',
        datetime: '2024-07',
        title: 'Junior Service Technician (internship)',
        short: 'Exorigo-Upos internship',
        org: 'Exorigo-Upos',
        desc: 'Installed and configured Windows Server and Linux servers in a service lab. Diagnosed and repaired hardware, including Honeywell scanners.',
        tools: ['Windows Server', 'Linux'],
      },
      {
        kind: 'edu',
        lane: 'edu',
        when: 'since October 2023',
        datetime: '2023-10',
        title: 'Computer Science, engineering degree',
        org: 'Akademia Śląska, Katowice',
        desc: 'Specialisation: web and mobile applications.',
      },
    ],
  },
  projects: {
    title: 'Projects',
    intro: 'Screenshots and API responses come from the running projects. Each one shows which pipeline stages it really has, and a missing stage is marked as missing.',
    pipelineLabel: 'Pipeline stages in this project',
    stageMissing: 'none',
    code: 'Code',
    live: 'Live',
    team: 'team project',
    othersTitle: 'Other projects',
    filterLabel: 'Filter by language',
    filterAll: 'All',
    techLabel: 'Technologies',
    thisSite: 'this site',
    stagesTitle: 'Project pipeline',
  },
  contact: {
    title: 'Contact',
    text: 'Email is the fastest way to reach me. I can come to an interview in Katowice or Gliwice, and I am happy to talk remotely.',
    gateWaiting: 'waiting for your message',
    gateDone: 'approved, I will reply as soon as I can',
    copy: 'Copy address',
    copied: 'Copied',
    copyFailed: 'Could not copy',
    phone: 'Phone',
    email: 'Email',
  },
  footer: {
    rodo: 'I consent to the processing of my personal data for the purposes of the recruitment process, in accordance with Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (GDPR).',
    source: 'Source code',
    build: 'Build {sha}, {date}',
    buildLocal: 'Local build',
  },
}

export const content: Record<Locale, Content> = { pl, en }
