import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Products from "./components/Products";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import Clients from "./components/Clients";
import IndustriesWeServe from "./components/IndustriesWeServe";
import CountriesWeExport from "./components/CountriesWeExport";
import CTA from "./components/CTA";
import FloatingContactButtons from "./components/FloatingContactButtons";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Marquee />
      <Products />
      <About />
      <WhyChooseUs />
      <Clients />
      <IndustriesWeServe />
      <CountriesWeExport />
      <CTA />
      <Footer />
      <FloatingContactButtons />
    </div>
  );
}

export default App;