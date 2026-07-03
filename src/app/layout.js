// File: src/app/layout.js
import "./globals.css";
import { Playfair_Display, Inter } from "next/font/google";
import AppShell from "@/components/AppShell";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://himalyantrails.com",
  name: "Himalyan Trails",
  url: "https://himalyantrails.com",
  logo: "https://himalyantrails.com/HimalyanTrailsLogo.png",
  image: "https://himalyantrails.com/HimalyanTrailsLogo.png",
  description: "Premium guided Himalayan treks in Uttarakhand with expert local guides, luxury camping, and authentic cultural experiences.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Village Ontar",
    addressLocality: "Uttarkashi",
    addressRegion: "Uttarakhand",
    postalCode: "249182",
    addressCountry: "IN"
  },
  telephone: "+919879647742",
  email: "ssemwal116@gmail.com",
  areaServed: {
    "@type": "Place",
    name: "Uttarakhand, Himalayas, India"
  },
  serviceType: "Trek Guide Service",
  priceRange: "₹2,499-₹4,999 per person per day",
  sameAs: [
    "https://www.facebook.com/himalyantrails",
    "https://www.instagram.com/himalyantrails",
    "https://www.youtube.com/himalyantrails",
    "https://wa.me/919879647742"
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "325",
    bestRating: "5",
    worstRating: "1"
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    telephone: "+919879647742",
    email: "ssemwal116@gmail.com",
    areaServed: "Worldwide"
  }
};

export const metadata = {
  metadataBase: new URL('https://himalyantrails.com'),
  title: "Himalyan Trails | Premium Himalayan Treks in Uttarakhand - Best Guided Adventures",
  description: "Book award-winning Himalayan treks in Uttarakhand. Expert guides, luxury camping, authentic meals & cultural experiences. Ontar, Nag Tibba, Ghorapa & more. 4.9★ rating from 325+ trekkers.",
  keywords: "Himalayan treks, Uttarakhand trekking, hiking in Himalayas, Nag Tibba trek, Ghorapa trek, Gangotri trek, Dehradun treks, luxury camping Himalayas, guided mountain tours, adventure travel",
  authors: [{ name: "Himalyan Trails", url: "https://himalyantrails.com" }],
  creator: "Himalyan Trails",
  publisher: "Himalyan Trails",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://himalyantrails.com",
    siteName: "Himalyan Trails",
    title: "Himalyan Trails | Premium Himalayan Treks in Uttarakhand",
    description: "Book unforgettable Himalayan treks with expert guides. 4.9★ rated with 325+ satisfied trekkers. Premium camping & authentic experiences.",
    images: [
      {
        url: "https://himalyantrails.com/og-image-1200x630.jpg",
        width: 1200,
        height: 630,
        alt: "Himalyan Trails - Premium Himalayan Trekking Adventures",
        type: "image/jpeg"
      },
      {
        url: "https://himalyantrails.com/og-image-1200x1200.jpg",
        width: 1200,
        height: 1200,
        alt: "Himalayan mountain landscape",
        type: "image/jpeg"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    site: "@himalyantrails",
    creator: "@himalyantrails",
    title: "Himalyan Trails | Premium Himalayan Treks",
    description: "Expert-guided Himalayan treks in Uttarakhand. Luxury camping, authentic food & cultural immersion. Book your adventure today!",
    image: "https://himalyantrails.com/og-image-1200x630.jpg",
    imageAlt: "Himalayan trekking adventure with mountain views"
  },
  alternates: {
    canonical: "https://himalyantrails.com",
    languages: {
      'en-US': 'https://himalyantrails.com',
      'en': 'https://himalyantrails.com/en'
    }
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}