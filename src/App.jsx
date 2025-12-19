import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import About from './components/About';
import Products from './components/Products';
import Opportunities from './components/Opportunities';
import Sustainability from './components/Sustainability';
import Testimonials from './components/Testimonials';
import Subscription from './components/Subscription';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Highlights />
      <About />
      <Products />
      <Opportunities />
      <Sustainability />
      <Testimonials />
      <Subscription />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;