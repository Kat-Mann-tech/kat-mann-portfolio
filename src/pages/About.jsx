import AboutHero from "../components/AboutHero";
import AboutJourney from "../components/AboutJourney";
import AboutWomensAid from "../components/AboutWomensAid";
import ContactCTA from "../components/ContactCTA";
import AboutMedia from "../components/AboutMedia";
import AboutInterests from "../components/AboutInterests";
import AboutCareer from "../components/AboutCareer";
import AboutValues from "../components/AboutValues";
import SEO from "../components/SEO";

function About() {
  return (
    <>
      <SEO
        title="About Me | Kat Mann"
        description="Meet Kat, a Bristol-based frontend developer with a background in the charity sector, combining creativity, technology and human-centred design to make a positive difference."
      />

      <AboutHero />
      <AboutJourney />
      <AboutWomensAid />
      <AboutMedia />
      <AboutCareer />
      <AboutInterests />
      <AboutValues />
      <ContactCTA />
    </>
  );
}

export default About;