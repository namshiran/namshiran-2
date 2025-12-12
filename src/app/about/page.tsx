
import { HeroSection } from "@/app/components/aboutpage/herosection/HeroSection";
import { Metrics } from "@/app/components/aboutpage/metrics/Metrics";
import { Process } from "@/app/components/aboutpage/process/Process";
import { FeatureBanner } from "@/app/components/homepage/featureBanner/FeatureBanner";
import { InfoStrip } from "@/app/components/homepage/infoStrip/InfoStrip";
import { Leadership } from "@/app/components/homepage/leadership/Leadership";
import { Licenseuse } from "@/app/components/homepage/licenseuse/Licenseuse";
import { Testimonials } from "@/app/components/homepage/testimonials/Testimonials";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AboutUs Page",
};

const page = () => {

  return (
    <>
      <HeroSection />
      <Process />
      <Metrics />
      <Leadership />
      <InfoStrip />
      <Testimonials />
      <Licenseuse />
      <FeatureBanner />
    </>
  );
};

export default page;
