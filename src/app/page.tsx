import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import JourneyIntro from "@/components/JourneyIntro";
import WeddingWalk from "@/components/WeddingWalk";
import SignatureCollection from "@/components/SignatureCollection";
import DestinationExplorer from "@/components/DestinationExplorer";
import Expertise from "@/components/Expertise";
import VisionToReality from "@/components/VisionToReality";
import BehindTheExtraordinary from "@/components/BehindTheExtraordinary";
import Testimonials from "@/components/Testimonials";
import JournalPreview from "@/components/JournalPreview";
import Consultation from "@/components/Consultation";
import Footer from "@/components/Footer";

/* Homepage, in the brief's order. Backgrounds alternate so neighbouring sections
   never blend: ivory → walk (dark) → paper → olive → paper → ivory → olive →
   paper → ivory → ivory (hairline) → olive footer. */
export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <span id="top" />
        <Hero />
        <Philosophy />
        <JourneyIntro />
        <WeddingWalk />
        <span id="after-walk" />
        {/* Stage 4 */}
        <SignatureCollection />
        <DestinationExplorer />
        {/* Stage 5 */}
        <Expertise />
        <VisionToReality />
        <BehindTheExtraordinary />
        <Testimonials />
        <JournalPreview />
        <Consultation />
      </main>
      <Footer />
    </>
  );
}
