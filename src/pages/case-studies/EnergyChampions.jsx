import CaseStudyHero from "../../components/CaseStudyHero";
import EnergyChampionsChallenge from "../../components/EnergyChampionsChallenge";
import EnergyChampionsDiscovery from "../../components/EnergyChampionsDiscovery";
import EnergyChampionsSolution from "../../components/EnergyChampionsSolution";
import EnergyChampionsTechnical from "../../components/EnergyChampionsTechnical";
import EnergyChampionsFeedback from "../../components/EnergyChampionsFeedback";
import EnergyChampionsOutcomes from "../../components/EnergyChampionsOutcomes";
import SEO from "../../components/SEO";

import dashboardDesktop from "../../assets/projects/energy-champions/dashboard-desktop.webp";
import dashboardMobile from "../../assets/projects/energy-champions/dashboard-mobile.webp";

function EnergyChampions() {
  return (
    <main>
      <SEO
        title="Energy Champions - Web Application Case Study | Kat Mann"
        description="Explore the design and development of Energy Champions, a mobile-first web application built with React and Supabase to support community energy volunteers and simplify data collection."
      />

      <CaseStudyHero
        label="// 01 — FULL-STACK WEB APPLICATION"
        title="Energy Champions"
        description="A mobile-first application designed to support community energy volunteers, simplify data collection and improve the volunteer experience."
        technologies={[
          "React",
          "JavaScript",
          "Supabase",
          "PWA",
        ]}
        desktopImage={dashboardDesktop}
        mobileImage={dashboardMobile}
        role="Designer & Developer"
        projectType="Professional project"
        organisation="Bath & West Community Energy"
      />
      <EnergyChampionsChallenge />
      <EnergyChampionsDiscovery />
      <EnergyChampionsSolution />
      <EnergyChampionsTechnical />
      <EnergyChampionsFeedback />
      <EnergyChampionsOutcomes />
    </main>
  );
}

export default EnergyChampions;