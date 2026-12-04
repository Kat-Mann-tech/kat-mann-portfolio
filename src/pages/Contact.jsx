import ContactHero from "../components/ContactHero";
import ContactForm from "../components/ContactForm";
import SEO from "../components/SEO";

function Contact() {
  return (
    <main>
      <SEO
        title="Contact & Project Enquiries | Kat Mann"
        description="Get in touch with Kat Mann, a Bristol-based frontend developer, for freelance website design, web application development and creative collaborations."
      />

      <ContactHero />
      <ContactForm />
    </main>
  );
}

export default Contact;