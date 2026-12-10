import Hero from "@/components/orbaero/Hero";
import Aircraft from "@/components/orbaero/Aircraft";
import FolioSection from "@/components/orbaero/FolioSection";
import VerifyCurator from "@/components/orbaero/VerifyCurator";
import Enquire from "@/components/orbaero/Enquire";
import { Curators, Founder, HowItWorks, Porthole, PromiseSection, Routes, Ticker, Trust } from "@/components/orbaero/Sections";

export default function Home() {
  return (
    <div className="oa">
      <Hero />
      <Ticker />
      <PromiseSection />
      <Porthole />
      <HowItWorks />
      <Aircraft />
      <FolioSection />
      <Routes />
      <Curators />
      <VerifyCurator />
      <Trust />
      <Founder photo={process.env.NEXT_PUBLIC_FOUNDER_PHOTO || undefined} />
      <Enquire />
    </div>
  );
}
