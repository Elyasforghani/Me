const title = 'About'
const description =
  'About Elyas Forghani — Full-stack Next.js & AI engineer building custom e-commerce stores, booking platforms, and bilingual web applications.'

export const metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: {
    title: `${title} — Elyas Forghani`,
    description,
    url: '/about',
    type: 'website',
    images: ['/share/elyas.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} — Elyas Forghani`,
    description,
    images: ['/share/elyas.jpg'],
  },
}

export default function AboutLayout({ children }) {
  return children
}
