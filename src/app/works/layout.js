const title = 'Selected Work'
const description =
  'Selected full-stack projects, custom Next.js e-commerce storefronts, multilingual websites, and interactive web applications by Elyas Forghani.'

export const metadata = {
  title,
  description,
  alternates: { canonical: '/works' },
  openGraph: {
    title: `${title} — Elyas Forghani`,
    description,
    url: '/works',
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

export default function WorksLayout({ children }) {
  return children
}
