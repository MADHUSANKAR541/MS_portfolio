import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Credentials from "@/components/Credentials";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import ScrollScene from "@/components/ScrollScene";

export default function Home() {
  return (
    <main>
      <Hero />
      <ScrollScene><About /></ScrollScene>
      <ScrollScene><Projects /></ScrollScene>
      <ScrollScene><Experience /></ScrollScene>
      <ScrollScene><Skills /></ScrollScene>
      <ScrollScene><Credentials /></ScrollScene>
      <Contact />
      </main>
  );
}
