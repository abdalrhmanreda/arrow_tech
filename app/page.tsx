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
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar currentPath="/" />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Process />
      <Technologies />
      <Portfolio />
      <Schedule />
      <ContactForm />
      <Footer />
    </main>
  );
}
