import Hero from './components/Hero';
import WorkShowcase from './components/WorkShowcase';
import Testimonials from './components/Testimonials';
import Clients from './components/Clients';
import About from './components/About';
import Contact from './components/Contact';
import './animations.css';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Hero />
      <About />
      <WorkShowcase />
      <Testimonials />
      <Clients />
      <Contact />
    </div>
  );
}

export default App;
