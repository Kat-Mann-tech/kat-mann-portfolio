import MYSBeautyHero from "../../components/MYSBeautyHero";
import MYSBeautyOverview from "../../components/MYSBeautyOverview";
import MYSBeautyMethodology from "../../components/MYSBeautyMethodology";
import MYSBeautyProgress from "../../components/MYSBeautyProgress";
import SEO from "../../components/SEO";

function MYSBeauty() {
  return (
    <main>
      <SEO
        title="MYS Beauty - UI/UX Design Case Study | Kat Mann"
        description="Follow the ongoing MYS Beauty website project, exploring UX research, design thinking and human-centred design for an independent beauty and training business."
      />

      <MYSBeautyHero />
      <MYSBeautyOverview />
      <MYSBeautyMethodology />
      <MYSBeautyProgress />
    </main>
  );
}

export default MYSBeauty;