// App.jsx
import Navbar          from "./components/Navbar";
import Footer          from "./components/Footer";
import HeroSection     from "./sections/HeroSection";
import ServicesSection from "./sections/ServicesSection";
import FeaturesSection from "./sections/FeaturesSection";
import AboutSection    from "./sections/AboutSection";
import ContactSection  from "./sections/ContactSection";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection     />   {/* 01 — Hero          */}
        <ServicesSection />   {/* 02 — Services       */}
        <FeaturesSection />   {/* 03 — Features       */}
        <AboutSection    />   {/* 04 — About          */}
        <ContactSection  />   {/* 05 — Contact        */}
      </main>
      <Footer />
    </>
  );
}
