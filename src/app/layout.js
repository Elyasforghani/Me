import '@fontsource-variable/archivo';
import '@fontsource-variable/inter';
import '@fontsource/newsreader/latin-500.css';
import '@fontsource/newsreader/latin-400-italic.css';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/estedad';
import '@fontsource/lalezar';
import '@fontsource-variable/vazirmatn';
import './globals.css';
import './poster.css';
import { LanguageProvider } from './context/LanguageContext';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://elyasforghani.com';

const title = 'Elyas Forghani — Full-stack Developer & AI Specialist';
const description =
  'Hire Elyas Forghani for full-stack development, bilingual websites, online stores and AI integrations.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s — Elyas Forghani' },
  description,
  authors: [{ name: 'Elyas Forghani' }],
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Elyas Forghani',
    title,
    description,
    images: ['/share/elyas.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/share/elyas.jpg'],
  },
};

export const viewport = {
  themeColor: '#f5f4f0',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className="antialiased">
      <head>
        <meta
          name="google-site-verification"
          content="UnzduDZIxVXtkHdLWoKWQmY82j7DClnclXBS0LKZohw"
        />
      </head>
      <body className="bg-[#f5f4f0] text-[#0d0d0d] selection:bg-[#ff5b00] selection:text-white font-sans antialiased">
        <LanguageProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Person',
                name: 'Elyas Forghani',
                alternateName: 'الیاس فرقانی',
                jobTitle: 'Full-stack Developer & AI Specialist',
                url: 'https://elyasforghani.com',
                image: 'https://elyasforghani.com/images/Elyas.webp',
                sameAs: [
                  'https://github.com/Elyasforghani',
                  'https://www.linkedin.com/in/elyasforghanidev',
                  'https://www.instagram.com/elyasforghani.dev/',
                ],
              }),
            }}
          />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
