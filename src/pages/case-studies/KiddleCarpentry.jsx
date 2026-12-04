import CaseStudyHero from "../../components/CaseStudyHero";
import KiddleCarpentryBrief from "../../components/KiddleCarpentryBrief";
import KiddleCarpentryBrand from "../../components/KiddleCarpentryBrand";
import KiddleCarpentryDesign from "../../components/KiddleCarpentryDesign";
import KiddleCarpentryOutcomes from "../../components/KiddleCarpentryOutcomes";
import SEO from "../../components/SEO";

import desktopImage from "../../assets/projects/kiddle-carpentry/home-desktop.webp";
import mobileImage from "../../assets/projects/kiddle-carpentry/home-mobile.webp";

function KiddleCarpentry() {
  return (
    <main>
      <SEO
        title="Kiddle Carpentry & Roofing - Website Case Study | Kat Mann"
        description="Discover how Kat Mann designed and developed a responsive small business website for Kiddle Carpentry & Roofing, combining visual branding, React development and intuitive user experience."
      />

      <CaseStudyHero
        label="// 02 - RESPONSIVE BUSINESS WEBSITE"
        title="Kiddle Carpentry & Roofing"
        description="A responsive business website designed to showcase craftsmanship, establish a cohesive digital brand and make customer enquiries simple."
        technologies={["React", "CSS", "Web3Forms", "Cloudflare"]}
        desktopImage={desktopImage}
        mobileImage={mobileImage}
        role="Design & Development"
        projectType="Small Business Website"
        organisation="Kiddle Carpentry & Roofing"
        organisationLabel="CLIENT"
        liveUrl="https://kiddle-carpentry.pages.dev"
      />
      <KiddleCarpentryBrief />
      <KiddleCarpentryBrand />
      <KiddleCarpentryDesign />
      <KiddleCarpentryOutcomes />
    </main>
  );
}

export default KiddleCarpentry;