/**
 * AboutView.jsx
 * Vista principal de la página "Quiénes Somos"
 * Ensambla todas las secciones institucionales
 */

import AboutBanner from "./AboutBanner";
import MissionVision from "./MissionVision";
import ValuesSection from "./ValuesSection";
import LocationMap from "./LocationMap";

function AboutView() {
  return (
    <>
      <AboutBanner />
      <MissionVision />
      <ValuesSection />
      <LocationMap />
    </>
  );
}

export default AboutView;
