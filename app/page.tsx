// Sección "IA" oculta por ahora: descomentar aquí, abajo y en Navbar.
// import AiLab from "@/src/components/AiLab";
import Faq from "@/src/components/Faq";
import Footer from "@/src/components/Footer";
import ContactForm from "@/src/components/ContactForm";
import Hero from "@/src/components/Hero";
import JsonLd from "@/src/components/JsonLd";
import Navbar from "@/src/components/Navbar";
import Process from "@/src/components/Process";
import Pricing from "@/src/components/Pricing";
import Projects from "@/src/components/Projects";
import QuoteProvider from "@/src/components/QuoteProvider";
import Services from "@/src/components/Services";
// Testimonios ocultos hasta tener testimonios para publicar: descomentar aquí, abajo y en Navbar.
// import Testimonials from "@/src/components/Testimonials";
import { homeSchema } from "@/src/data/schema";
import { getProjects } from "@/src/libs/wp";

export default async function Home() {
  const projects = await getProjects();

  const example =
    projects.find((p) => p.camposProyecto.nombreCliente === "Comfisa") ??
    projects[0];

  return (
    <div className="bg-brand-white text-brand-navy font-display selection:bg-brand-orange/20">
      <JsonLd data={homeSchema} />
      <QuoteProvider>
        <Navbar />
        <main id="contenido">
          <Hero projects={projects} />
          <Services example={example} />
          <Projects />
          <Process />
          <Pricing />
          {/* <Testimonials /> */}
          {/* <AiLab /> */}
          <Faq />
          <ContactForm />
        </main>
      </QuoteProvider>
      <Footer />
    </div>
  );
}
