// File: src/app/treks/ontar-to-ghorapa/page.js

import TrekDetailsNagTibba from "@/components/TrekDetailsNagTibba";
import Footer from "@/components/Footer";
import { GiBinoculars, GiPathDistance, GiCampfire, GiTreeBranch, GiMountainRoad } from "react-icons/gi";
import { MdRestaurantMenu } from "react-icons/md";

// --- Page-Specific Data ---
const trekData = {
    title: "Ontar to Ghorapa Trek",
    subtitle: "A focused Ontar-based Himalayan trail with expert local guidance, flexible pickup options, and a limited time offer.",
    videoSrc: "/videos/Sunrise.mp4",
    pickupHeading: "Ghorapa Trek Pickup Locations",
    pricingCards: [
        { label: "Ontar → Ghorapa", original: 6499, offer: 5499, unit: "Per Person" }
    ]
};

const highlights = [
    { icon: <GiBinoculars size={28} />, title: "Open Himalayan Views", description: "Enjoy wide mountain views and quiet ridgelines around the Ontar trail belt." },
    { icon: <GiPathDistance size={28} />, title: "Local Trail Route", description: "Follow a locally guided route built for small groups, families, and private trips." },
    { icon: <GiCampfire size={28} />, title: "Relaxed Outdoor Time", description: "Spend your day close to the mountains with optional camping-style experiences." },
    { icon: <MdRestaurantMenu size={28} />, title: "Fresh Local Food", description: "Add fresh meals and comfortable stays through optional accommodation packages." },
    { icon: <GiMountainRoad size={28} />, title: "Ontar Access", description: "Start from Ontar or add Dehradun pickup support for a smoother journey." },
    { icon: <GiTreeBranch size={28} />, title: "Forest & Village Feel", description: "Experience forest paths, local surroundings, and the calm pace of the Garhwal hills." }
];

const pickupLocations = [
    { title: "Dehradun Pickup", description: "Available for groups beginning their journey from Dehradun with private road transfer support." },
    { title: "Ontar Pickup", description: "Included pickup point for smooth access to the Ghorapa route." }
];

const addOns = [
    { title: "Premium Stay", description: "₹1,499 per night. Food + Comfortable Residence (Guest House / Penthouse Style Stay)." },
    { title: "Open Sky Camping", description: "₹2,499 per night. Open Sky Tent Camping Experience." }
];

const witnessItems = [
    "Open Himalayan views from the Ontar trail region",
    "Quiet village-side landscapes and forest patches",
    "Fresh mountain air and calm outdoor time",
    "Flexible itinerary support for private groups",
    "A simple, scenic route guided by local experts"
];

const includedItems = [
    "Transport from your chosen pickup location",
    "Experienced guides and local support staff",
    "Basic trek coordination and safety support",
    "First aid and emergency assistance",
    "Route planning and group support"
];

// --- SEO Metadata & Structured Data ---
export const metadata = {
  title: "Ontar to Ghorapa Trek | 4.9★ Rated Hidden Gem Trek Uttarakhand | Himalyan Trails",
  description: "Discover the Ontar to Ghorapa Trek - a hidden gem with open Himalayan views, quiet ridgelines, and authentic village experiences. Expert local guides, flexible pickups from Dehradun/Ontar. Limited offer ₹5,499/person. 325+ 5-star reviews.",
  keywords: "Ghorapa trek, Uttarakhand trekking, hidden gem treks, beginner friendly hikes, village trek, Himalayan adventure, small group treks, Ontar trekking",
  authors: [{ name: "Himalyan Trails" }],
  alternates: { canonical: "https://himalyantrails.com/treks/ontar-to-ghorapa" },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  openGraph: {
    title: "Ontar to Ghorapa Trek | 4.9★ Himalyan Trails",
    description: "A scenic trek with open mountain views and authentic village experiences. Expert guides, flexible pickup from Dehradun or Ontar.",
    url: "https://himalyantrails.com/treks/ontar-to-ghorapa",
    type: "website",
    images: [{ url: "https://himalyantrails.com/gallery/13.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghorapa Trek - Hidden Gem of Uttarakhand",
    description: "Open Himalayan views, quiet ridges & village culture. Perfect for small groups & families. Book now! 4.9★ from 325+ trekkers.",
    image: "https://himalyantrails.com/gallery/13.jpg"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "@id": "https://himalyantrails.com/treks/ontar-to-ghorapa",
  name: "Ontar to Ghorapa Trek",
  description: metadata.description,
  image: "https://himalyantrails.com/gallery/13.jpg",
  url: "https://himalyantrails.com/treks/ontar-to-ghorapa",
  potentialAction: { "@type": "BuyAction", target: "https://himalyantrails.com/treks/ontar-to-ghorapa#booking" },
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    price: "5499",
    priceValidFrom: "2026-01-01",
    priceValidUntil: "2026-12-31",
    availability: "https://schema.org/InStock",
    url: "https://himalyantrails.com/treks/ontar-to-ghorapa#booking",
    description: "Per person for Ontar to Ghorapa Trek"
  },
  provider: {
    "@type": "LocalBusiness",
    name: "Himalyan Trails",
    url: "https://himalyantrails.com",
    telephone: "+919879647742",
    email: "ssemwal116@gmail.com",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "325",
      bestRating: "5",
      worstRating: "1"
    }
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "325",
    bestRating: "5",
    worstRating: "1"
  }
};

export default function GhorapaPage() {
    return (
        <div className="flex flex-col min-h-screen relative">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <video
                className="fixed inset-0 w-full h-full object-cover z-0"
                src={trekData.videoSrc}
                autoPlay muted loop playsInline
                aria-label="A scenic video of the Ghorapa trek trail"
            />
            <div className="fixed inset-0 bg-black/70 z-0" />
            
            <main className="flex-grow">
                <TrekDetailsNagTibba 
                    trekData={trekData}
                    highlights={highlights} 
                    pickupLocations={pickupLocations}
                    addOns={addOns}
                    witnessItems={witnessItems}
                    includedItems={includedItems}
                />
            </main>

            <footer className="w-full z-30">
                <Footer />
            </footer>
        </div>
    )
}
