import Hero from "@/components/sections/Hero";
import Validation from "@/components/sections/Validation";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Offer from "@/components/sections/Offer";
import Specialists from "@/components/sections/Specialists";
import Testimonials from "@/components/sections/Testimonials";
import Consequences from "@/components/sections/Consequences";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Validation />
      <Problem />
      <Solution />
      <BeforeAfter />
      <Offer />
      <Specialists />
      <Testimonials />
      <Consequences />
      <FAQ />
      <FinalCTA />
    </>
  );
}
