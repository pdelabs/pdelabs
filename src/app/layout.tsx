import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import LosDedosFooterContainer from '@/components/LosDedosFooterContainer/LosDedosFooterContainer'
import StyledComponentsRegistry from '@/lib/registry'
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/react"
import { GoogleTagManager } from "@next/third-parties/google"
import { SITE_URL, organizationJsonLd, websiteJsonLd } from '@/seo'
import { I18nProvider } from '@/i18n/I18nProvider'
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // The homepage is the *company* page; /ai and /security own their service
    // keywords. If two pages chase the same terms, Google picks one and buries
    // the other.
    default: 'pdelabs — AI Development & Security Audits, Uruguay',
    template: '%s | pdelabs',
  },
  description: 'pdelabs (Punta del Este Labs) builds AI agents that work inside your systems, and audits the security of AI, applications and cloud. Based in Punta del Este, Uruguay.',
  keywords: ["AI and cybersecurity company Uruguay", "AI agents", "security audit", "AI security audit", "penetration testing", "nearshore AI Latin America", "Punta del Este Labs"],
  applicationName: 'pdelabs',
  authors: [{ name: 'Punta del Este Labs', url: SITE_URL }],
  creator: 'Punta del Este Labs',
  publisher: 'Punta del Este Labs',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'pdelabs — Punta del Este Labs',
    title: 'pdelabs — AI Development & Security Audits, Uruguay',
    description: 'We build AI agents. Then we try to break them. AI development and security audits from Punta del Este, Uruguay.',
    locale: 'en_US',
    images: [{ url: '/assets/logo-full.svg', alt: 'pdelabs — Punta del Este Labs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'pdelabs — AI Development & Security Audits, Uruguay',
    description: 'We build AI agents. Then we try to break them. AI development and security audits from Punta del Este, Uruguay.',
    images: ['/assets/logo-full.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  verification: { google: "-U-TYuy4mItqVNdUz3k7mUsN9ZMJ-po-CTWuz7ji7cA" }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <StyledComponentsRegistry>
        <GoogleTagManager gtmId="AW-16648191500" />
        <body className={inter.className}>
          <I18nProvider>
            {children}
            <LosDedosFooterContainer />
          </I18nProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
          />
          <SpeedInsights />
          <Analytics />
        </body>
      </StyledComponentsRegistry>
    </html>
  )
}
