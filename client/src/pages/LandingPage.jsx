import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import Stats from '../components/landing/Stats';
import About from '../components/landing/About';
import Services from '../components/landing/Services';
import StudentSuccess from '../components/landing/StudentSuccess';
import Gallery from '../components/landing/Gallery';
import Contact from '../components/landing/Contact';
import Footer from '../components/landing/Footer';

const LandingPage = () => (
  <div className="min-h-screen bg-[#F8FAFC]">
    <Navbar />
    <Hero />
    <Stats />
    <About />
    <Services />
    <StudentSuccess />
    <Gallery />
    <Contact />
    <Footer />
  </div>
);

export default LandingPage;
