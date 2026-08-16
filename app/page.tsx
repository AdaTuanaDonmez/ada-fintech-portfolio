import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Focus from "../components/Focus";
import Work from "../components/Work";
import About from "../components/About";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <span id="top" />
      <Nav />
      <main>
        <Hero />
        <Focus />
        <Work />
        <About />
      </main>
      <Footer />
    </>
  );
}
