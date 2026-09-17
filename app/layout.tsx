import type { Metadata } from "next";
import "./globals.css";

// TODO: replace with your real production domain before deploying
const siteUrl = "https://sosanyafurnitures.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sosanya Ulphosteries and Furniture | Abeokuta",
  description:
    "Sosanya Ulphosteries and Furniture makes custom beds, sofas, chairs and dining sets in Abeokuta, and revives furniture through skilled reupholstery and transformations.",
  keywords: [
    "upholstery Abeokuta",
    "furniture Abeokuta",
    "custom sofa Ogun State",
    "reupholstery Abeokuta",
    "custom bedframe Nigeria",
    "Sosanya Ulphosteries",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title:
      "Sosanya Ulphosteries and Furniture | Custom Furniture & Transformations",
    description:
      "Custom furniture, tailored rooms and furniture transformations from Abeokuta.",
    url: "/",
    images: [
      {
        url: "/media/teal-sectional-interior.jpg",
        alt: "Sosanya teal sectional in an interior setting",
      },
    ],
  },
  icons: { icon: "/media/sosanya-logo-purple.jpg" },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: "Sosanya Ulphosteries and Furniture",
  description:
    "Abeokuta-based custom furniture, upholstery and furniture transformation workshop.",
  url: siteUrl,
  image: `${siteUrl}/media/teal-sectional-interior.jpg`,
  telephone: "+2349066123925",
  email: "faruqsosanya@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 22, Progressive Street",
    addressLocality: "Abeokuta",
    addressRegion: "Ogun State",
    addressCountry: "NG",
  },
  areaServed: [
    "Abeokuta",
    "Sagamu",
    "Ijebu Ode",
    "Ibadan",
    "Odeda",
    "Osun State",
  ],
  sameAs: [
    "https://www.facebook.com/sosanyaulphostries/",
    "https://www.instagram.com/sosanya_ulphosteries/",
    "https://www.linkedin.com/company/sosanya-ulphosteries-and-furnitures",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
