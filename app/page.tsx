import Hero from "@/components/Hero";
import About from "@/components/About";
import Programmes from "@/components/Programmes";
import Gallery from "@/components/Gallery";
import TeamPreview from "@/components/TeamPreview";
import ContactStrip from "@/components/ContactStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Programmes />
      <Gallery />
      <TeamPreview />
      <ContactStrip />
    </>
  );
}
