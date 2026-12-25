import Header from './components/Header'
import MinimalHome from './components/MinimalHome'
import ContactSection from './components/ContactSection'

export const metadata = {
  alternates: { canonical: '/' },
}

export default function Page() {
  return (
    <div className="poster-home">
      <Header />

      <main id="main-content" tabIndex={-1}>
        <MinimalHome />
      </main>

      <ContactSection />
    </div>
  )
}
