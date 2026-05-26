import HeroSection from "@/components/home/HeroSection";
import KeyHighlights from "@/components/home/KeyHighlights";
import AboutPreview from "@/components/home/AboutPreview";
import ProductsPreview from "@/components/home/ProductsPreview";
import HowWeWork from "@/components/home/HowWeWork";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <KeyHighlights />
      <AboutPreview />
      <ProductsPreview />
      <HowWeWork />
    </>
  );
}
