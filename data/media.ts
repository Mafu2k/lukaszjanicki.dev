import type { StaticImageData } from 'next/image'
import type { L10n } from './site'
import linguaConversation from '@/assets/work/lingua-conversation.webp'
import linguaHome from '@/assets/work/lingua-home.webp'
import linguaText from '@/assets/work/lingua-text.webp'
import shinecar from '@/assets/work/shinecar44.webp'

// Materiał wizualny wyróżnionych projektów. Wszystko pochodzi z uruchomionych
// projektów: zrzuty z działających aplikacji, odpowiedzi API zapisane z curla,
// fragmenty kodu skopiowane z repozytoriów.

export interface Shot {
  image: StaticImageData
  alt: L10n
}

export interface CodeFile {
  name: string
  /** Prosty podział na tokeny do kolorowania. */
  syntax: 'kotlin' | 'rules' | 'http'
  code: string
}

export type Media =
  | { kind: 'live'; caption?: undefined }
  | { kind: 'browser'; url: string; shot: Shot; caption: L10n }
  | { kind: 'phones'; shots: Shot[]; caption: L10n }
  | { kind: 'code'; files: CodeFile[]; caption: L10n }

export const media: Record<string, Media> = {
  'lukaszjanicki-dev': { kind: 'live' },
  lingua: {
    kind: 'phones',
    shots: [
      {
        image: linguaHome,
        alt: { pl: 'Ekran startowy Lingui z wyborem trybu', en: 'Lingua start screen with the mode picker' },
      },
      {
        image: linguaConversation,
        alt: {
          pl: 'Tryb rozmowy: wybór języka mówiącego i przycisk mikrofonu',
          en: 'Conversation mode: speaker language and the microphone button',
        },
      },
      {
        image: linguaText,
        alt: {
          pl: 'Tłumacz tekstu z automatycznym wykrywaniem języka',
          en: 'Text translator with automatic language detection',
        },
      },
    ],
    caption: {
      pl: 'Start, rozmowa i tekst. Zrzuty z uruchomionej aplikacji na ekranie telefonu.',
      en: 'Start, conversation and text. Screenshots of the running app on a phone screen.',
    },
  },
  'sza-helpdesk': {
    kind: 'code',
    files: [
      {
        name: 'curl',
        syntax: 'http',
        code: `PATCH /api/tickets/1/status?status=CLOSED
HTTP/1.1 200
{ "id": 1, "priority": "HIGH", "status": "CLOSED" }

PATCH /api/tickets/1/status?status=IN_PROGRESS
HTTP/1.1 400
{
  "status": 400,
  "error": "Bad Request",
  "message": "Nieprawidlowa zmiana statusu z CLOSED na IN_PROGRESS"
}`,
      },
      {
        name: './mvnw test',
        syntax: 'http',
        code: `Tests run: 11, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS`,
      },
    ],
    caption: {
      pl: 'Odpowiedzi z działającego API: zamkniętego zgłoszenia nie da się otworzyć ponownie.',
      en: 'Responses from the running API: a closed ticket cannot be reopened.',
    },
  },
  fakeolx: {
    kind: 'code',
    files: [
      {
        name: 'firestore.rules',
        syntax: 'rules',
        code: `match /ogloszenia/{ogloszenieId} {
  allow read: if isSignedIn();

  allow update: if isSignedIn()
    && resource.data.autorId == request.auth.uid
    && request.resource.data.autorId == resource.data.autorId
    && isValidOgloszenie(request.resource.data);
}`,
      },
      {
        name: 'OgloszenieFormTest.kt',
        syntax: 'kotlin',
        code: `@Test
fun \`link do zdjecia musi byc https\`() {
    val form = poprawnyFormularz.copy(zdjecieUrl = "http://example.com/rower.jpg")

    assertNotNull(form.validate().zdjecieUrl)
}`,
      },
    ],
    caption: {
      pl: 'Reguła Firestore: ogłoszenie zmienia tylko jego autor. Pod nią jeden z 22 testów walidacji.',
      en: 'A Firestore rule: only the author can change a listing. Below it, one of 22 validation tests.',
    },
  },
  shinecar44: {
    kind: 'browser',
    url: 'shinecar44.pl',
    shot: {
      image: shinecar,
      alt: {
        pl: 'Strona główna Shinecar44: nagłówek „Auto Detailing” na tle studia w Knurowie',
        en: 'Shinecar44 home page: the “Auto Detailing” headline over a photo of the studio in Knurów',
      },
    },
    caption: { pl: 'Strona główna shinecar44.pl.', en: 'The shinecar44.pl home page.' },
  },
}
