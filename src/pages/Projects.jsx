import ProjectsHero from "../components/ProjectsHero";
import ProjectsCollection from "../components/ProjectsCollection";
import ContactCTA from "../components/ContactCTA";
import SEO from "../components/SEO";

function Projects() {
  return (
    <main>
      <SEO
        title="Web Development & UI/UX Portfolio | Kat Mann"
        description="Explore Kat Mann's portfolio of responsive websites, full-stack web applications and UI/UX design projects, combining creativity, technology and human-centred design."
      />

      <ProjectsHero />
      <ProjectsCollection />
      <ContactCTA />
    </main>
  );
}

export default Projects;