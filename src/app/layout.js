import '@fontsource-variable/syne';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/vazirmatn';
import '@fontsource/anton/latin-400.css';
import './globals.css';
import './poster.css';
import { LanguageProvider } from './context/LanguageContext';

const title = 'Elyas Forghani — Full-stack Developer & AI Specialist';
const description =
  'Hire Elyas Forghani for full-stack development, bilingual websites, online stores and AI integrations.';

export const metadata = {
  metadataBase: new URL('https://elyasforghani.com'),
  title: { default: title, template: '%s — Elyas Forghani' },
  description,
  authors: [{ name: 'Elyas Forghani' }],
  openGraph: {
    type: 'website',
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
  themeColor: '#ff5b00',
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
      <body className="bg-[#fafafa] text-[#111111] selection:bg-[#ff5b00] selection:text-white font-sans antialiased">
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
                  'https://www.linkedin.com/in/elyas-forghani-b4746b263/',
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
