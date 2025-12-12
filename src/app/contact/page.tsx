
import ContactForm from "@/app/components/contact/contactForm/ContactForm";
import ContactMap from "@/app/components/contact/contactMap/ContactMap";
import { HeroSection } from "@/app/components/contact/heroSection/HeroSection";
import { FeatureBanner } from "@/app/components/homepage/featureBanner/FeatureBanner";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact page",
};

const page = () => {

  return (
    <>
      <HeroSection />
      <ContactMap />
      <ContactForm />
      <FeatureBanner />
    </>
  );
};

export default page;
