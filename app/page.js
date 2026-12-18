import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import VenueHub from '../components/VenueHub';
import About from '../components/About';
import How from '../components/How';
import Packages from '../components/Packages';
import Venue from '../components/Venue';
import BrownLabel from '../components/BrownLabel';
import EkoSpin from '../components/EkoSpin';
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
        <VenueHub />
        <About />
        <How />
        <Packages />
        <Venue />
        <BrownLabel />
        <EkoSpin />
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
