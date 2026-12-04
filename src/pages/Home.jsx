import Hero from "../components/Hero";
import TechBanner from "../components/TechBanner";
import FeaturedProjects from "../components/FeaturedProjects";
import AboutPreview from "../components/AboutPreview";
import ContactCTA from "../components/ContactCTA";
import SEO from "../components/SEO";

function Home() {
  return (
    <main>
      <SEO
        title="Kat Mann | Frontend Developer & UI/UX Design | Bristol"
        description="Bristol-based frontend developer combining creativity, technology and human-centred design to build responsive websites, web applications and meaningful digital experiences."
      />

      <Hero />
      <TechBanner />
      <FeaturedProjects />
      <AboutPreview />
      <ContactCTA />
    </main>
  );
}

export default Home;