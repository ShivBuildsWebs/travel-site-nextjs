// File: src/app/treks/ontar-to-nag-tibba/page.js

import TrekDetailsNagTibba from "@/components/TrekDetailsNagTibba";
import Footer from "@/components/Footer";
import { GiBinoculars, GiPathDistance, GiCampfire, GiHorseHead, GiTreeBranch } from "react-icons/gi";
import { MdRestaurantMenu } from "react-icons/md";

// --- Page-Specific Data ---
const trekData = {
    title: "Ontar to Nag Tibba Trek",
    subtitle: "A Himalayan adventure with Dehradun Pickup and Ontar Pickup options, optional experiences, starry campsites, and unforgettable vistas.",
    videoSrc: "/videos/NagTibba.mp4",
    pickupHeading: "Nag Tibba Trek Pickup Locations",
    pricingCards: [
        { label: "Group Size: Less than 10 people", original: 4999, offer: 4499, unit: "Per Person • Per Day" },
        { label: "Group Size: 10 to 20 People", original: 3999, offer: 3499, unit: "Per Person • Per Day" },
        { label: "Group Size: More than 20 People", original: 2999, offer: 2499, unit: "Per Person • Per Day" }
    ]
};

const highlights = [
    { icon: <GiBinoculars size={28} />, title: "Breathtaking Panoramic Views", description: "Catch 180° vistas of Bandarpoonch, Swargarohini, Kedarkantha, and the Yamunotri ranges." },
    { icon: <GiPathDistance size={28} />, title: "Gentle Forest Trails", description: "Walk through oak, rhododendron, and deodar forests filled with Himalayan birds." },
    { icon: <GiCampfire size={28} />, title: "Starry Campsites", description: "Camp at Khatiyan and Nag Tibba base under some of the clearest Himalayan skies." },
    { icon: <MdRestaurantMenu size={28} />, title: "Fresh Local Cuisine", description: "Relish Garhwali meals, hot chai, and healthy snacks prepared daily by local cooks." },
    { icon: <GiHorseHead size={28} />, title: "Optional Horse Rides", description: "Enjoy scenic horse rides, great for kids, elders, or saving energy on climbs." },
    { icon: <GiTreeBranch size={28} />, title: "Wildlife & Flora", description: "Spot langurs, barking deer, Himalayan monals, and colorful wildflowers." }
];

const pickupLocations = [
    { title: "Dehradun Pickup", description: "Available for groups beginning their journey from Dehradun with private road transfer support." },
    { title: "Ontar Pickup", description: "Included pickup point near terraced fields, ideal for authentic Himalayan experiences and smooth trail access." }
];

const addOns = [
    { title: "Premium Stay", description: "₹1,499 per night. Food + Comfortable Residence (Guest House / Penthouse Style Stay)." },
    { title: "Open Sky Camping", description: "₹2,499 per night. Open Sky Tent Camping Experience." },
    { title: "Local Village Tour", description: "Experience Garhwali culture, traditional homes, and apple orchards." },
    { title: "Camping by Streams", description: "Enjoy riverside nights with campfires and Himalayan folk tales." }
];

const witnessItems = [
    "Snow-covered peaks like Bandarpoonch and Swargarohini",
    "Forests of oak, rhododendron, and deodar",
    "Rare wildlife including Himalayan monals and barking deer",
    "Stunning sunrises and sunsets from Nag Tibba top",
    "Star-lit skies and serene campsites"
];

const includedItems = [
    "Transport from your chosen pickup location",
    "All meals and refreshments",
    "Experienced guides and local support staff",
    "Camping gear and safety equipment",
    "First aid and emergency assistance",
    "Permit arrangements and trek documentation"
];

// --- SEO Metadata & Structured Data ---
export const metadata = {
  title: "Nag Tibba Trek from Ontar | 4.9★ Rated Best Himalayan Trek in Uttarakhand | Himalyan Trails",
  description: "Book the award-winning Nag Tibba Trek from Ontar. Panoramic 180° mountain views of Bandarpoonch & Swargarohini, starry campsites, local Garhwali cuisine, and expert guides. From ₹2,499-4,499/day. 325+ 5-star reviews.",
  keywords: "Nag Tibba trek, Himalayan trekking Uttarakhand, Ontar trek, Bandarpoonch trek, beginner friendly treks, camping in Himalayas, Garhwal treks, Dehradun trekking, best treks India",
  authors: [{ name: "Himalyan Trails" }],
  alternates: { canonical: "https://himalyantrails.com/treks/ontar-to-nag-tibba" },
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  openGraph: {
    title: "Nag Tibba Trek from Ontar | 4.9★ Himalayan Trails",
    description: "Award-winning Nag Tibba Trek with panoramic mountain views, luxury camping & authentic Garhwali meals. Book your 3-4 day adventure today!",
    url: "https://himalyantrails.com/treks/ontar-to-nag-tibba",
    type: "website",
    images: [{ url: "https://himalyantrails.com/images/nag-tibba-og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nag Tibba Trek - Best Himalayan Trek in Uttarakhand",
    description: "Panoramic views, starry nights & authentic food. Book your trek with India's highest-rated guides. 4.9★ from 325+ trekkers.",
    image: "https://himalyantrails.com/images/nag-tibba-og.jpg"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  "@id": "https://himalyantrails.com/treks/ontar-to-nag-tibba",
  name: "Ontar to Nag Tibba Trek",
  description: metadata.description,
  image: "https://himalyantrails.com/images/nag-tibba-og.jpg",
  url: "https://himalyantrails.com/treks/ontar-to-nag-tibba",
  duration: "P3D",
  startDate: "2026-09-01",
  endDate: "2026-11-30",
  offers: [
    {
      "@type": "Offer",
      name: "Small Group (< 10 people)",
      priceCurrency: "INR",
      price: "4499",
      priceValidFrom: "2026-01-01",
      priceValidUntil: "2026-12-31",
      availability: "https://schema.org/InStock",
      url: "https://himalyantrails.com/treks/ontar-to-nag-tibba#booking"
    },
    {
      "@type": "Offer",
      name: "Medium Group (10-20 people)",
      priceCurrency: "INR",
      price: "3499",
      priceValidFrom: "2026-01-01",
      priceValidUntil: "2026-12-31",
      availability: "https://schema.org/InStock",
      url: "https://himalyantrails.com/treks/ontar-to-nag-tibba#booking"
    },
    {
      "@type": "Offer",
      name: "Large Group (20+ people)",
      priceCurrency: "INR",
      price: "2499",
      priceValidFrom: "2026-01-01",
      priceValidUntil: "2026-12-31",
      availability: "https://schema.org/InStock",
      url: "https://himalyantrails.com/treks/ontar-to-nag-tibba#booking"
    }
  ],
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
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://himalyantrails.com/treks/ontar-to-nag-tibba#booking"
    }
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    ratingCount: "325",
    bestRating: "5",
    worstRating: "1"
  },
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Verified Trekker" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      reviewBody: "Best trekking experience! Professional guides, excellent food, and stunning views. Highly recommend!"
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Happy Trekker" },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      reviewBody: "Unforgettable adventure with amazing hospitality and perfect logistics. Worth every rupee!"
    }
  ]
};

export default function NagTibbaPage() {
    return (
        <div className="flex flex-col min-h-screen relative">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <video
                className="fixed inset-0 w-full h-full object-cover z-0"
                src={trekData.videoSrc}
                autoPlay muted loop playsInline
                aria-label="A scenic video of the Nag Tibba trek trail"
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
