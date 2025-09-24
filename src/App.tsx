import GradientBackdrop from "./components/GradientBackdrop";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ExpertiseSection from "./components/ExpertiseSection";
import ProjectsSection from "./components/ProjectsSection";
import ProcessSection from "./components/ProcessSection";
import ToolboxSection from "./components/ToolboxSection";
import ContactSection from "./components/ContactSection";
import PageFooter from "./components/PageFooter";
import { landingContent } from "./data/landing";

function App() {
  const { site, navLinks, hero, expertise, projects, process, toolbox, contact, footerTagline } = landingContent;
  const year = new Date().getFullYear();

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <GradientBackdrop />

      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-12 sm:px-8 lg:px-12 lg:py-20">
        <Header site={site} navLinks={navLinks} contactHref="#contact" />
        <HeroSection {...hero} contactEmail={site.contactEmail} />
        <ExpertiseSection items={expertise} />
        <ProjectsSection items={projects} />
        <ProcessSection items={process} />
        <ToolboxSection items={toolbox} />
        <ContactSection {...contact} contactEmail={site.contactEmail} />
        <PageFooter
          year={year}
          contactEmail={site.contactEmail}
          tagline={footerTagline}
          siteName={site.name}
        />
      </div>
    </main>
  );
}

export default App;
