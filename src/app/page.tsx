"use client";

import { DemosSection } from "@/app/components/homepage/demosSection/DemosSection";
import { FAQ } from "@/app/components/homepage/faq/FAQ";
import { FeatureBanner } from "@/app/components/homepage/featureBanner/FeatureBanner";
import { Features } from "@/app/components/homepage/features/Features";
import { HeroSection } from "@/app/components/homepage/herosection/HeroSection";
import { InfoStrip } from "@/app/components/homepage/infoStrip/InfoStrip";
import { Leadership } from "@/app/components/homepage/leadership/Leadership";
import { Licenseuse } from "@/app/components/homepage/licenseuse/Licenseuse";
import { PowerfulTemplates } from "@/app/components/homepage/powerfulTemplates/PowerfulTemplates";
import { TeamWorks } from "@/app/components/homepage/teamWorks/TeamWorks";
import { Testimonials } from "@/app/components/homepage/testimonials/Testimonials";
import { CustomFooter } from "@/app/components/layout/CustomFooter";
import { AnnouncementBar } from "@/app/components/layout/header/AnnouncementBar";
import Header from "@/app/components/layout/header/Header";

const HomePage = () => {
  return (
    <div className="frontend-page">
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <DemosSection />
        {/* <TeamWorks /> */}
        <Leadership />
        <InfoStrip />
        {/* <PowerfulTemplates /> */}
        <Testimonials />
        {/*  <Features />
       <Licenseuse />
        <FAQ /> 
        <FeatureBanner />*/}
      </main>
      <CustomFooter />
    </div>
  );
};

export default HomePage;
