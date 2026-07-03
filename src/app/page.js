export const metadata = {
  title: "Himalyan Trails | Premium Himalayan Treks Uttarakhand - Expert Guides & Luxury Camping",
  description: "Book premium Himalayan treks in Uttarakhand with award-winning guides. Nag Tibba, Ghorapa, Gangotri treks. Luxury camping, gourmet meals & 4.9★ ratings from 325+ happy trekkers.",
  keywords: "Himalayan treks Uttarakhand, best hiking Himalayas, Nag Tibba trek Uttarakhand, adventure tours India, mountain camping Himalayas, trekking packages India, Dehradun treks, Garhwal treks",
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://himalyantrails.com",
  },
  openGraph: {
    title: "Himalyan Trails | Premium Himalayan Trekking Adventures in Uttarakhand",
    description: "Discover award-winning Himalayan treks with luxury camping and authentic experiences. Book your adventure with India's top-rated trek operator.",
    url: "https://himalyantrails.com",
    type: "website",
    images: [
      {
        url: "https://himalyantrails.com/og-homepage.jpg",
        width: 1200,
        height: 630,
        alt: "Himalayan Trails homepage - Premium trekking in Uttarakhand"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Himalyan Trails | Premium Himalayan Treks",
    description: "Award-winning treks in Uttarakhand with expert guides, luxury camping & authentic meals. Book now!",
    image: "https://himalyantrails.com/og-homepage.jpg"
  }
};

import Hero from "@/components/Hero";
import WhatWeOffer from "@/components/WhatWeOffer";
import SignatureTreks from "@/components/SignatureTreks";
import Testimonial from "@/components/Testimonial";
import HowItWorks from "@/components/HowItWorks";
import WhyTrekWithUs from "@/components/WhyTrekWithUs";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best time to trek in Uttarakhand?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "September-October and March-May are ideal for Himalayan trekking with clear skies, perfect temperatures, and stunning mountain views."
      }
    },
    {
      "@type": "Question",
      name: "What experience level is required for Himalyan Trails treks?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our treks cater to all levels - from beginners on gentle slopes to experienced climbers on challenging peaks. Expert guides tailor support to your fitness."
      }
    },
    {
      "@type": "Question",
      name: "Are meals and camping gear included in trek prices?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! All meals, professional camping gear, experienced guides, and safety equipment are included. Add-on services like premium stays are optional."
      }
    },
    {
      "@type": "Question",
      name: "How many people typically trek together?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Groups range from 4-50+ people. We offer group discounts: under 10 people at ₹4,499/day, 10-20 at ₹3,499/day, 20+ at ₹2,499/day."
      }
    }
  ]
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://himalyantrails.com"
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Treks",
      item: "https://himalyantrails.com/#treks"
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Gallery",
      item: "https://himalyantrails.com/gallery"
    }
  ]
};

export default function HomePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Hero />
      <div className="bg-black/45 backdrop-blur-sm">
        <WhatWeOffer />
        <SignatureTreks />
        <Testimonial />
        <HowItWorks />
        <WhyTrekWithUs />
        <BookingForm />
        <Footer />
      </div>
    </main>
  );
}