import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [prefill, setPrefill] = useState(null);
  const enquire = (text) => {
    setPrefill({ text, t: Date.now() });
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <a className="skip" href="#services">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services onEnquire={enquire} />
        <Pricing onEnquire={enquire} />
        <Portfolio />
        <Process />
        <FAQ />
        <Contact prefill={prefill} />
      </main>
      <Footer />
    </>
  );
}
