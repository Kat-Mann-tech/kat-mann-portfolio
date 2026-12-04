import CVHero from "../components/CVHero";
import ContactCTA from "../components/ContactCTA";
import CVContent from "../components/CVContent";
import SEO from "../components/SEO";

function CV() {
  return (
    <>
      <SEO
        title="CV & Professional Experience | Kat Mann"
        description="View Kat Mann's CV, professional experience, qualifications and technical skills in frontend development, React, JavaScript, full-stack development and UI/UX design."
      />

      <CVHero />
      <CVContent />
      <ContactCTA />
    </>
  );
}

export default CV;