import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://thegen7.com"),
  title: {
    default: "TheGen7 — AI Integration & Workflow Automation Agency",
    template: "%s | TheGen7",
  },
  description:
    "We integrate AI into businesses to automate workflows, boost productivity, and drive growth. Full-service AI agency specializing in AI automation, custom AI solutions, chatbots, and intelligent workflow design for ambitious companies.",
  keywords: [
    "AI agency",
    "AI integration",
    "AI workflow automation",
    "AI chatbots",
    "AI consulting",
    "business automation",
    "machine learning",
    "AI solutions",
    "workflow optimization",
    "TheGen7",
    "artificial intelligence",
    "AI for business",
  ],
  authors: [{ name: "TheGen7" }],
  creator: "TheGen7",
  publisher: "TheGen7",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thegen7.com",
    siteName: "TheGen7",
    title: "TheGen7 — AI Integration & Workflow Automation Agency",
    description:
      "We integrate AI into businesses to automate workflows, boost productivity, and drive growth. Full-service AI agency for ambitious companies.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TheGen7 — AI Integration & Workflow Automation Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TheGen7 — AI Integration & Workflow Automation Agency",
    description:
      "We integrate AI into businesses to automate workflows, boost productivity, and drive growth.",
    images: ["/og-image.png"],
    creator: "@thegen7",
  },
  alternates: {
    canonical: "https://thegen7.com",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#e8522e" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  )
}
