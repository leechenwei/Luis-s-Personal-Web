import Header from "@/components/Header";
import Overview from "@/components/Overview";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import AskAI from "@/components/AskAI";
import NotesTeaser from "@/components/NotesTeaser";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="overview">
          <Overview />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="awards">
          <Awards />
        </section>
        <section id="notes">
          <NotesTeaser />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <AskAI />
    </>
  );
}
