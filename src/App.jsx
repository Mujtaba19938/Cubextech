import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';
import ContactSection from './components/ContactSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      {/* The Unicorn background is now handled by the div in index.html */}
      
      {/* Hero Section */}
      <div className="relative min-h-screen">
        {/* Overlay to ensure content is readable */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        
        {/* Content */}
        <div className="relative z-10">
          <Navbar />
          <HeroSection />
        </div>
      </div>

      {/* Features Section with Gradient Background */}
      <div className="relative bg-gradient-to-b from-gray-900 to-black">
        <div className="relative z-10">
          <FeaturesSection />
        </div>
      </div>

      {/* Pricing Section */}
      <div className="relative bg-gradient-to-b from-gray-900 to-black">
        <div className="relative z-10">
          <PricingSection />
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="relative bg-gradient-to-b from-gray-900 to-black">
        <div className="relative z-10">
          <TestimonialsSection />
        </div>
      </div>

      {/* Contact Section */}
      <div className="relative bg-gradient-to-b from-gray-900 to-black">
        <div className="relative z-10">
          <ContactSection />
        </div>
      </div>

      {/* Footer */}
      <div className="relative bg-gradient-to-b from-gray-900 to-black pb-16">
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;

