import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import How from '../components/How';
import Packages from '../components/Packages';
import Venue from '../components/Venue';
import BrownLabel from '../components/BrownLabel';
import Soon from '../components/Soon';
import Gallery from '../components/Gallery';
import Private from '../components/Private';
import Faq from '../components/Faq';
import Book from '../components/Book';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <How />
        <Packages />
        <Venue />
        <BrownLabel />
        <Soon />
        <Gallery />
        <Private />
        <Faq />
        <Book />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
