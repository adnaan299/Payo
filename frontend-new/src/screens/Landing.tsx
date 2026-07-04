import { Container } from "../components/Container";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { HeroImage } from "../components/HeroImage";
import { Navbar } from "../components/Navbar";
//min-h-screen bg-black bg-[radial-gradient(circle_at_top,_#1e3a8a_0%,_#0f172a_40%,_#000_100%)]
export const Landing = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-blue-100 via-blue-200 to-blue-100  items-center">
      <Container>
        <div className="bg-linear-to-b from-neutral-100 via-neutral-400 to-neutral-100 w-px absolute left-0 top-0 h-full"></div>
        <Navbar />
        <Hero />
        <div className="bg-linear-to-b from-neutral-100 via-neutral-400 to-neutral-100 w-px absolute right-0 top-0 h-full"></div>
      </Container>
      <div className="bg-linear-to-r from-neutral-100 via-neutral-400 to-neutral-100 w-full absolute h-px"></div>
      <Container>
        <div className="bg-linear-to-b from-neutral-100 via-neutral-300 to-neutral-100 w-px absolute left-0 top-0 h-full"></div>
        <HeroImage />
        <div className="bg-linear-to-b from-neutral-100 via-neutral-400 to-neutral-100 w-px absolute right-0 top-0 h-full"></div>
      </Container>
            <div className="bg-linear-to-r from-neutral-100 via-neutral-400 to-neutral-100 w-full absolute h-px"></div>
      <Container>
          <div className="bg-linear-to-b from-neutral-100 via-neutral-300 to-neutral-100 w-px absolute left-0 top-0 h-full"></div>
        <Footer />
        <div className="bg-linear-to-b from-neutral-100 via-neutral-400 to-neutral-100 w-px absolute right-0 top-0 h-full"></div>
      </Container>
    </div>
  );
};
