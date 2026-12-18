import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="notfound">
      <p className="notfound-code">404</p>
      <h1>Test nie przeszedł: tej strony nie ma.</h1>
      <p>Adres mógł się zmienić albo zawierać literówkę.</p>
      <Link href="/" className="btn btn--primary">
        Wróć na stronę główną
      </Link>
    </main>
  )
}
