import Hero from "../components/Hero";
import Courses from "../components/Courses";
import About from "../components/About";
import CtaBanner from "../components/CtaBanner";
import Students from "../components/Students";
import Testimonials from "../components/Testimonials";
import Faq from "../components/Faq";
import Companies from "../components/Companies";

export default function Home() {
  return (
    <>
      <Hero />
      <Courses />
      <About />
      <CtaBanner />
      <Students />
      <Testimonials />
      <Faq />
      <Companies />
    </>
  );
}