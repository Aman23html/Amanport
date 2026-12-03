import AskAboutMe from "./AskAboutMe";
import HeroSection from "./HeroSection";

function HomePage({ apiBaseUrl, resume, loading, error, onOpenAbout }) {
  return (
    <div className="space-y-6">
      <HeroSection
        resume={resume}
        loading={loading}
        error={error}
        onOpenAbout={onOpenAbout}
      />

      <AskAboutMe apiBaseUrl={apiBaseUrl} resume={resume} />
    </div>
  );
}

export default HomePage;
