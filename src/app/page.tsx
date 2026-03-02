import Hero from "@/components/Hero";
import ProductCarousel from "@/components/ProductCarousel";
import CategoryGrid from "@/components/CategoryGrid";
import ScrollVideo from "@/components/ScrollVideo";

import { products } from "@/data/products";

// Use the central data store to populate the carousels
const newArrivals = products.slice(0, 12);
const trending = products.slice(12, 25);

// Slide configurations for dynamic theming
const heroSlidesData = [
  {
    url: "/hero1.png",
    urlMobile: "/hero1-mobile.png",
    bgDark: "#20262e", // Slate blue/navy
    accent: "#a5b9c9", // Icy blue
    accentHover: "#8da4b6",
    title: "AIR FORCE 1",
    subtitle: "The timeless classic reborn in pure white. Clean slate aesthetics."
  },
  {
    url: "/hero2.png",
    urlMobile: "/hero2-mobile.png",
    bgDark: "#1a1614", // Warm dark tone
    accent: "#d65a31", // Vibrant red/orange accent
    accentHover: "#a84523",
    title: "JORDAN RETRO HIGHS",
    subtitle: "Hard-court heritage and streetwear royalty. Step into the legend."
  },
  {
    url: "/hero3.png",
    urlMobile: "/hero3-mobile.png",
    bgDark: "#09090b", // Deep black/olive
    accent: "#5e6b56", // Olive green
    accentHover: "#4a5444",
    title: "TACTICAL RUNNER",
    subtitle: "Form follows function. Stealth mode activated for the urban explorer."
  }
];

export default function Home() {
  return (
    <>
      <Hero heroSlides={heroSlidesData} />
      <ProductCarousel title="New Arrival" products={newArrivals} />
      <CategoryGrid />
      <ScrollVideo
        title="Collab Room"
        subtitle="Exclusive drops and limited edition partnerships. Rotate into the future."
        imageUrl="/hero1.png"
      />
      <ProductCarousel title="Trending" products={trending} />
    </>
  );
}
