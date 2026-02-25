import Hero from "../components/Hero";
import TrustedBy from "../components/TrustedBy";
import Services from "../components/Services";
import Projects from "../components/Projects";
import GlobeSection from "../components/Globe";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <div className="glow-line mx-auto max-w-5xl" />
      <Services />
      <div className="glow-line mx-auto max-w-5xl" />
      <Projects />
      <div className="glow-line mx-auto max-w-5xl" />
      <GlobeSection />
      <Contact />
    </>
  );
}
