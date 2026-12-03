import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import UseCases from "./components/UseCases";
import Packages from "./components/Packages";
import PriceEstimator from "./components/PriceEstimator";
import About from "./components/About";
import Contact from "./components/Contact";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <UseCases />
        <Packages />
        <PriceEstimator />
        <About />
        <Contact />
        <CallToAction />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
