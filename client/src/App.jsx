import Navbar from './components/Navbar';
import FullscreenBanner from './components/FullscreenBanner';
import Hero from './components/Hero';
import IntroBand from './components/IntroBand';
import ProblemSection from './components/ProblemSection';
import Services from './components/Services';
import ProcessSteps from './components/ProcessSteps';
import VideoCardsSection from './components/VideoCardsSection';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import LogoStrip from './components/LogoStrip';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import SavingsPanel from './components/SavingsPanel';
import FAQSection from './components/FAQSection';
import CTABand from './components/CTABand';
import Journal from './components/Journal';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <FullscreenBanner />
      <Hero />
      <IntroBand />
      <ProblemSection />
      <Services />
      <ProcessSteps />
      <VideoCardsSection />
      <Projects />
      <Gallery />
      <LogoStrip />
      <TestimonialsCarousel />
      <SavingsPanel />
      <FAQSection />
      <CTABand />
      <Journal />
      <Contact />
      <Footer />
    </div>
  );
}