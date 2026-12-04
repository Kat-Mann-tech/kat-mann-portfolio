import PrivacyHero from "../components/PrivacyHero";
import PrivacyContent from "../components/PrivacyContent";
import SEO from "../components/SEO";

function Privacy() {
  return (
    <main>
      <SEO
        title="Privacy Notice | Kat Mann"
        description="Find out how Kat Mann collects, uses and protects your personal information when you visit this website or get in touch."
      />

      <PrivacyHero />
      <PrivacyContent />
    </main>
  );
}

export default Privacy;