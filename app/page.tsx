import ClientPage from "./ClientPage"
import type { Metadata } from "next"
import Script from "next/script"

export const metadata: Metadata = {
  title: "Private Yacht Experiences | Meridian Yachts | Elysium",
  description:
    "Experience bespoke private yacht voyages from Southampton with Meridian Yachts. Explore the Solent, Isle of Wight, and The Needles aboard Elysium, our exceptional 68-foot Princess V68 motor yacht.",
  keywords:
    "luxury yacht charter Southampton, Isle of Wight yacht hire, Solent yacht rental, Meridian Yachts, Elysium yacht, private yacht experiences, Southampton marina, luxury sea voyages, corporate yacht events Hampshire",
  openGraph: {
    title: "Private Yacht Experiences | Meridian Yachts",
    description:
      "Experience bespoke private yacht voyages with Meridian Yachts. Explore the Solent, Isle of Wight, and The Needles aboard Elysium.",
    url: "https://meridianyachts.com",
    siteName: "Meridian Yachts",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Luxury yacht Elysium cruising the Solent waters with stunning views of The Needles",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Yacht Experiences | Meridian Yachts",
    description: "Experience bespoke private yacht voyages with Meridian Yachts.",
    images: ["/twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://meridianyachts.com",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Home() {
  return (
    <>
      <Script
        id="schema-org-graph"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristAttraction",
            name: "Meridian Yachts - Private Yacht Experiences",
            description:
              "Experience bespoke private yacht voyages with Meridian Yachts. Explore the Solent, Isle of Wight, and The Needles aboard Elysium, our exceptional 68-foot Princess V68 motor yacht.",
            url: "https://meridianyachts.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Southampton",
              addressRegion: "Hampshire",
              postalCode: "SO14 3QT",
              addressCountry: "GB",
              streetAddress: "Ocean Village Marina",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "50.8970",
              longitude: "-1.4000",
            },
            telephone: "023 8084 7500",
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              opens: "09:00",
              closes: "19:00",
            },
            image: "https://meridianyachts.com/images/elysium-yacht.jpg",
            priceRange: "££££",
            amenityFeature: [
              "68-foot Princess V68 motor yacht",
              "Accommodates up to 12 guests",
              "Full day voyages across the Solent",
              "Expansive sun deck with premium amenities",
              "Award-winning captain and crew",
            ],
            availableLanguage: "English",
          }),
        }}
      />
      <ClientPage />
    </>
  )
}
