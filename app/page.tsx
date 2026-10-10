import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Technologies from "@/components/sections/Technologies";
import Portfolio from "@/components/sections/Portfolio";
import Schedule from "@/components/sections/Schedule";
import ContactForm from "@/components/sections/ContactForm";
import CtaBand from "@/components/sections/CtaBand";
import Footer from "@/components/sections/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Spotlight from "@/components/Spotlight";

export default function Home() {
  return (
    <>
      <Navbar currentPath="/" />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Services />
        <Process />
        <Technologies />
        <Portfolio />
        <CtaBand />
        <Schedule />
        <ContactForm />
      </main>
      <Footer />
      <ScrollReveal />
      <Spotlight />
    </>
  );
}
